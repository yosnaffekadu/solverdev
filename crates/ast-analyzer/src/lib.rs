use serde::Serialize;
use std::path::Path;
use syn::visit::Visit;
use syn::{Attribute, Fields, ItemStruct, Type};
use walkdir::WalkDir;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Finding {
    pub id: String,
    pub rule_id: String,
    pub title: String,
    pub description: String,
    pub severity: String,
    pub confidence: String,
    pub status: String,
    pub file: String,
    pub struct_name: String,
    pub field_name: String,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ScanReport {
    pub schema_version: String,
    pub tool: String,
    pub tool_version: String,
    pub analyzed_files: usize,
    pub analyzed_account_structs: usize,
    pub findings: Vec<Finding>,
}

// Removed the lifetime <'a> and changed `file` to an owned String
struct AccountVisitor {
    file: String,
    findings: Vec<Finding>,
    account_structs: usize,
}

impl AccountVisitor {
    fn new() -> Self {
        Self { file: String::new(), findings: Vec::new(), account_structs: 0 }
    }
}

impl<'ast> Visit<'ast> for AccountVisitor {
    fn visit_item_struct(&mut self, item: &'ast ItemStruct) {
        // ONLY analyze structs with #[derive(Accounts)]
        if !has_accounts_derive(&item.attrs) {
            return;
        }

        self.account_structs += 1;
        let Fields::Named(fields) = &item.fields else { return; };

        for field in &fields.named {
            let Some(ident) = &field.ident else { continue; };
            let type_name = last_type_ident(&field.ty).unwrap_or_default();

            if type_name == "UncheckedAccount" {
                self.findings.push(Finding {
                    id: format!("SV-OWNER-001-{ident}"),
                    rule_id: "SV-OWNER-001".to_string(),
                    title: "Unchecked account has no visible owner constraint".to_string(),
                    description: format!("Field '{ident}' uses 'UncheckedAccount'. Review for manual owner validation."),
                    severity: "medium".to_string(),
                    confidence: "low".to_string(),
                    status: "candidate".to_string(),
                    file: self.file.clone(), 
                    struct_name: item.ident.to_string(),
                    field_name: ident.to_string(),
                });
            }
        }
    }
}

fn has_accounts_derive(attrs: &[Attribute]) -> bool {
    attrs.iter().any(|attr| {
        if !attr.path().is_ident("derive") { return false; }
        let tokens = quote::quote!(#attr).to_string();
        tokens.contains("Accounts")
    })
}

fn last_type_ident(ty: &Type) -> Option<String> {
    match ty {
        Type::Path(path) => path.path.segments.last().map(|segment| segment.ident.to_string()),
        _ => None,
    }
}

pub fn analyze_project(project_root: &Path) -> anyhow::Result<ScanReport> {
    let source_root = if project_root.join("programs").is_dir() {
        project_root.join("programs")
    } else {
        project_root.to_path_buf()
    };

    let mut visitor = AccountVisitor::new();
    let mut analyzed_files = 0;

    for entry in WalkDir::new(&source_root).into_iter().filter_map(|e| e.ok()) {
        // FIXED: Replaced map_or with is_some_and to remove the Clippy warning
        if entry.path().extension().is_some_and(|ext| ext == "rs") {
            let source = std::fs::read_to_string(entry.path())?;
            if let Ok(file) = syn::parse_file(&source) {
                visitor.file = entry.path().to_string_lossy().to_string();
                visitor.visit_file(&file);
                analyzed_files += 1;
            }
        }
    }

    Ok(ScanReport {
        schema_version: "1.2".to_string(),
        tool: "SolVerDev".to_string(),
        tool_version: "0.2.0".to_string(),
        analyzed_files,
        analyzed_account_structs: visitor.account_structs,
        findings: visitor.findings,
    })
}