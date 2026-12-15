#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

#[cfg(test)]
mod tests {
    #[test]
    fn provider_urls_are_not_supplied_by_webview() {
        assert!(super::endpoint("arbitrary").is_err());
        assert!(super::endpoint("deepseek")
            .unwrap()
            .starts_with("https://api.deepseek.com/"));
        assert!(super::endpoint("ark")
            .unwrap()
            .starts_with("https://ark.cn-beijing.volces.com/"));
    }
}

fn endpoint(provider: &str) -> Result<&'static str, &'static str> {
    match provider {
        "deepseek" => Ok("https://api.deepseek.com/chat/completions"),
        "ark" => Ok("https://ark.cn-beijing.volces.com/api/v3/chat/completions"),
        _ => Err("Unknown provider"),
    }
}

#[tauri::command]
async fn review(
    provider: String,
    model: String,
    key: String,
    prompt: String,
) -> Result<String, &'static str> {
    let url = endpoint(&provider)?;
    if key.trim().is_empty() || model.trim().is_empty() || prompt.len() > 180_000 {
        return Err("Missing configuration or text too long");
    }
    let client = reqwest::Client::builder()
        .redirect(reqwest::redirect::Policy::none())
        .timeout(std::time::Duration::from_secs(90))
        .build()
        .map_err(|_| "Service unavailable")?;
    let response=client.post(url).bearer_auth(key)
        .json(&serde_json::json!({"model":model,"messages":[{"role":"user","content":prompt}],"stream":false}))
        .send().await.map_err(|_|"Network error")?;
    if !response.status().is_success() {
        return Err("Provider rejected request");
    }
    let reply: serde_json::Value = response.json().await.map_err(|_| "Invalid response")?;
    reply["choices"][0]["message"]["content"]
        .as_str()
        .map(String::from)
        .ok_or("Empty response")
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![review])
        .run(tauri::generate_context!())
        .expect("Could not open SpeakMind");
}
