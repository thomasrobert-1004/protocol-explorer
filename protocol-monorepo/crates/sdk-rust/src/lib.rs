use reqwest::Client;
use serde_json::Value;

pub struct Sdk {
    client: Client,
    url: String,
}

impl Sdk {
    pub fn new(url: &str) -> Self {
        Self { client: Client::new(), url: url.to_string() }
    }

    pub async fn send_request(&self, method: &str, params: &[Value]) -> Result<Value, reqwest::Error> {
        let request = serde_json::json!({
            "jsonrpc": "2.0",
            "method": method,
            "params": params,
            "id": 1,
        });

        let response = self.client.post(&self.url).json(&request).send().await?;
        let json: Value = response.json().await?;

        Ok(json["result"].clone())
    }
}
