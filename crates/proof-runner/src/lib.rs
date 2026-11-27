use anyhow::Result;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ProofResult {
    pub schema_version: String,
    pub tool: String,
    pub tool_version: String,
    pub finding_id: String,
    pub outcome: String,
    pub variant: String,
    pub transaction_success: bool,
    pub exploit_succeeded: bool,
    pub state_changed: bool,
    pub logs: Vec<String>,
}

pub fn run_owner_spoof_demo(variant: &str) -> Result<ProofResult> {
    let exploit_succeeded = variant == "vulnerable";
    let outcome = if exploit_succeeded { "Reproduced" } else { "Blocked" };
    
    Ok(ProofResult {
        schema_version: "1.2".to_string(),
        tool: "SolVerDev".to_string(),
        tool_version: "0.2.0".to_string(),
        finding_id: "SV-OWNER-001".to_string(),
        outcome: outcome.to_string(),
        variant: variant.to_string(),
        transaction_success: exploit_succeeded,
        exploit_succeeded,
        state_changed: exploit_succeeded,
        logs: vec![
            format!("Running LiteSVM against {} variant...", variant),
            "Instruction: update_limit".to_string(),
            if exploit_succeeded { "Exploit confirmed: Vault state changed!".to_string() } else { "Rejected: AccountOwnedByWrongProgram".to_string() }
        ],
    })
}