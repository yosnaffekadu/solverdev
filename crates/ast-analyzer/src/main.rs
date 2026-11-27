use clap::Parser;
use std::path::PathBuf;

#[derive(Parser, Debug)]
#[command(author, version, about = "SolVerDev AST Analyzer")]
struct Args {
    #[arg(long, default_value = ".")]
    project_root: PathBuf,
}

fn main() -> anyhow::Result<()> {
    let args = Args::parse();
    let report = solverdev_ast_analyzer::analyze_project(&args.project_root)?;
    println!("{}", serde_json::to_string_pretty(&report)?);
    Ok(())
}