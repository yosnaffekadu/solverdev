use anchor_lang::prelude::*;

declare_id!("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS");

#[derive(Accounts)]
pub struct UpdateLimit<'info> {
    pub authority: Signer<'info>,
    /// CHECK: Intentionally vulnerable
    pub config: UncheckedAccount<'info>,
}