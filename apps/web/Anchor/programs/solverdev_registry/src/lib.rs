use anchor_lang::prelude::*;

declare_id!("95J1uonAEzTPmin7kjfahAAGko9j3DT16YRXoukAToc1"); // Synced automatically by `anchor keys sync`

#[program]
pub mod solverdev_registry {
    use super::*;

    pub fn record_proof(
        ctx: Context<RecordProof>,
        report_hash: [u8; 32],
        rule_id: String,
        passed: bool,
    ) -> Result<()> {
        require!(rule_id.len() <= 32, RegistryError::RuleIdTooLong);

        let receipt = &mut ctx.accounts.proof_receipt;
        receipt.authority = ctx.accounts.authority.key();
        receipt.report_hash = report_hash;
        receipt.rule_id = rule_id;
        receipt.passed = passed;
        receipt.timestamp = Clock::get()?.unix_timestamp;

        emit!(ProofRecorded {
            authority: receipt.authority,
            report_hash: receipt.report_hash,
            rule_id: receipt.rule_id.clone(),
            passed: receipt.passed,
            timestamp: receipt.timestamp,
        });

        Ok(())
    }
}

#[derive(Accounts)]
#[instruction(report_hash: [u8; 32])]
pub struct RecordProof<'info> {
    #[account(
        init,
        payer = authority,
        space = 8 + ProofReceipt::INIT_SPACE,
        seeds = [b"proof", authority.key().as_ref(), report_hash.as_ref()],
        bump
    )]
    pub proof_receipt: Account<'info, ProofReceipt>,

    #[account(mut)]
    pub authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[account]
#[derive(InitSpace)]
pub struct ProofReceipt {
    pub authority: Pubkey,     // 32 bytes
    pub report_hash: [u8; 32], // 32 bytes
    #[max_len(32)]
    pub rule_id: String,       // 4 + 32 bytes
    pub passed: bool,          // 1 byte
    pub timestamp: i64,        // 8 bytes
}

#[event]
pub struct ProofRecorded {
    pub authority: Pubkey,
    pub report_hash: [u8; 32],
    pub rule_id: String,
    pub passed: bool,
    pub timestamp: i64,
}

#[error_code]
pub enum RegistryError {
    #[msg("Rule ID must be 32 characters or fewer.")]
    RuleIdTooLong,
}
