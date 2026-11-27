use clap::Parser;
use solverdev_proof_runner::run_owner_spoof_demo;

#[derive(Parser, Debug)]
#[command(author, version, about = "SolVerDev Proof Runner")]
struct Args {
    #[arg(long, default_value = "vulnerable")]
    variant: String,
}

fn main() -> anyhow::Result<()> {
    let args = Args::parse();
    let result = run_owner_spoof_demo(&args.variant)?;
    println!("{}", serde_json::to_string_pretty(&result)?);
    Ok(())
}