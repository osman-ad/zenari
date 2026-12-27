use serde::{Deserialize, Serialize};
use url::Url;

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ByokMessage {
  pub role: String,
  pub content: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ByokChatRequest {
  pub protocol: String, // "openai" | "gemini"
  pub base_url: String,
  pub api_key: String,
  pub model: String,
  pub system_prompt: Option<String>,
  pub messages: Vec<ByokMessage>,
  pub temperature: Option<f64>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ByokChatResponse {
  pub content: String,
  pub model: String,
  pub usage_text: Option<String>,
}

fn validate_endpoint(raw: &str) -> Result<Url, String> {
  let trimmed = raw.trim();
  let parsed = Url::parse(trimmed).map_err(|_| "Invalid API Base URL".to_string())?;
  let scheme = parsed.scheme();
  let host = parsed.host_str().unwrap_or_default().to_ascii_lowercase();
  let is_local = host == "localhost" || host == "127.0.0.1" || host == "::1";
  if scheme == "https" || (scheme == "http" && is_local) {
    Ok(parsed)
  } else {
    Err("API Base URL must use https:// (or http://localhost for local models)".to_string())
  }
}

pub async fn run_byok_chat_completion(req: ByokChatRequest) -> Result<ByokChatResponse, String> {
  let model = req.model.trim();
  if model.is_empty() {
    return Err("Model name is required".to_string());
  }
  if req.messages.is_empty() {
    return Err("Message list cannot be empty".to_string());
  }

  let base_url = validate_endpoint(&req.base_url)?;
  let api_key = req.api_key.trim();
  let is_local = matches!(
    base_url.host_str().map(|h| h.to_ascii_lowercase()).as_deref(),
    Some("localhost" | "127.0.0.1" | "::1")
  );
  if api_key.is_empty() && !is_local {
    return Err("Please enter your API key first".to_string());
  }

  let client = crate::platform::new_reqwest_client_builder()
    .user_agent("Zenari/0.9.14")
    .connect_timeout(std::time::Duration::from_secs(20))
    .timeout(std::time::Duration::from_secs(120))
    .build()
    .map_err(|e| format!("Failed to initialize HTTP client: {e}"))?;

  let protocol = req.protocol.trim().to_ascii_lowercase();
  if protocol == "gemini" {
    let base = base_url.as_str().trim_end_matches('/');
    let endpoint = format!("{base}/v1beta/models/{model}:generateContent");
    let contents: Vec<serde_json::Value> = req
      .messages
      .iter()
      .map(|m| {
        let role = if m.role == "assistant" || m.role == "model" {
          "model"
        } else {
          "user"
        };
        serde_json::json!({
          "role": role,
          "parts": [{ "text": m.content }]
        })
      })
      .collect();

    let mut payload = serde_json::json!({
      "contents": contents,
      "generationConfig": {
        "temperature": req.temperature.unwrap_or(0.7)
      }
    });
    if let Some(sys) = req.system_prompt.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
      payload["systemInstruction"] = serde_json::json!({
        "parts": [{ "text": sys }]
      });
    }

    let resp = client
      .post(&endpoint)
      .query(&[("key", api_key)])
      .header("Content-Type", "application/json")
      .json(&payload)
      .send()
      .await
      .map_err(|e| format!("Network error contacting Gemini API: {e}"))?;

    let status = resp.status();
    let body_text = resp.text().await.unwrap_or_default();
    if !status.is_success() {
      let detail = serde_json::from_str::<serde_json::Value>(&body_text)
        .ok()
        .and_then(|v| v["error"]["message"].as_str().map(String::from))
        .unwrap_or_else(|| body_text.chars().take(220).collect());
      return Err(format!("Gemini API HTTP {}: {}", status.as_u16(), detail));
    }

    let json: serde_json::Value =
      serde_json::from_str(&body_text).map_err(|e| format!("Invalid Gemini JSON: {e}"))?;
    let mut parts_text = Vec::new();
    if let Some(parts) = json["candidates"][0]["content"]["parts"].as_array() {
      for p in parts {
        if let Some(t) = p["text"].as_str() {
          parts_text.push(t);
        }
      }
    }
    let content = parts_text.join("");
    if content.trim().is_empty() {
      return Err("Gemini returned an empty response (check safety settings or model name)".to_string());
    }
    let usage_text = json["usageMetadata"]["totalTokenCount"]
      .as_u64()
      .map(|t| format!("{t} tokens"));
    Ok(ByokChatResponse {
      content,
      model: model.to_string(),
      usage_text,
    })
  } else {
    let base = base_url.as_str().trim_end_matches('/');
    let endpoint = if base.ends_with("/chat/completions") {
      base.to_string()
    } else if base.ends_with("/v1") || base.ends_with("/v1beta/openai") {
      format!("{base}/chat/completions")
    } else {
      format!("{base}/v1/chat/completions")
    };

    let mut msgs = Vec::with_capacity(req.messages.len() + 1);
    if let Some(sys) = req.system_prompt.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
      msgs.push(serde_json::json!({ "role": "system", "content": sys }));
    }
    for m in &req.messages {
      let role = match m.role.as_str() {
        "system" | "assistant" | "user" => m.role.as_str(),
        _ => "user",
      };
      msgs.push(serde_json::json!({ "role": role, "content": m.content }));
    }

    let payload = serde_json::json!({
      "model": model,
      "messages": msgs,
      "temperature": req.temperature.unwrap_or(0.7),
      "stream": false
    });

    let mut builder = client
      .post(&endpoint)
      .header("Content-Type", "application/json")
      .header("HTTP-Referer", "https://github.com/shihabx01/museprime")
      .header("X-Title", "Zenari");
    if !api_key.is_empty() {
      builder = builder.bearer_auth(api_key);
    }

    let resp = builder
      .json(&payload)
      .send()
      .await
      .map_err(|e| format!("Network error contacting API: {e}"))?;

    let status = resp.status();
    let body_text = resp.text().await.unwrap_or_default();
    if !status.is_success() {
      let detail = serde_json::from_str::<serde_json::Value>(&body_text)
        .ok()
        .and_then(|v| {
          v["error"]["message"]
            .as_str()
            .or_else(|| v["message"].as_str())
            .map(String::from)
        })
        .unwrap_or_else(|| body_text.chars().take(220).collect());
      return Err(format!("API HTTP {}: {}", status.as_u16(), detail));
    }

    let json: serde_json::Value =
      serde_json::from_str(&body_text).map_err(|e| format!("Invalid API JSON: {e}"))?;
    let content = json["choices"][0]["message"]["content"]
      .as_str()
      .map(String::from)
      .or_else(|| {
        json["choices"][0]["message"]["reasoning_content"]
          .as_str()
          .map(String::from)
      })
      .unwrap_or_default();
    if content.trim().is_empty() {
      return Err("API returned an empty response".to_string());
    }
    let resolved_model = json["model"].as_str().unwrap_or(model).to_string();
    let usage_text = json["usage"]["total_tokens"]
      .as_u64()
      .map(|t| format!("{t} tokens"));

    Ok(ByokChatResponse {
      content,
      model: resolved_model,
      usage_text,
    })
  }
}
