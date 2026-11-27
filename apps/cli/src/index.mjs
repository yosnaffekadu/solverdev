import { spawnSync } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';

const root = process.cwd();

function runCargo(args) {
  const result = spawnSync('cargo', args, { cwd: root, encoding: 'utf8' });
  if (result.status !== 0) {
    console.error(result.stderr);
    throw new Error(`Cargo failed with status ${result.status}`);
  }
  return result.stdout;
}

const command = process.argv[2];

if (command === 'scan') {
  console.log("🔍 Running AST Analyzer...");
  const out = runCargo(['run', '--quiet', '-p', 'solverdev-ast-analyzer', '--', '--project-root', './examples/vulnerable-vault']);
  const report = JSON.parse(out);
  
  console.log(`\nFound ${report.findings.length} candidates.`);
  report.findings.forEach(f => console.log(`- [${f.severity}] ${f.ruleId}: ${f.description}`));
  fs.mkdirSync('.solverdev/runs', { recursive: true });
  fs.writeFileSync('.solverdev/runs/scan.json', out);
  console.log("\nSaved to .solverdev/runs/scan.json");
} 
else if (command === 'verify') {
  console.log("🚀 Running A/B Verification...\n");
  
  console.log("Step 1: Static Scan");
  const scanOut = runCargo(['run', '--quiet', '-p', 'solverdev-ast-analyzer', '--', '--project-root', './examples/vulnerable-vault']);
  
  console.log("Step 2: Reproduce Exploit (Vulnerable)");
  const vulnOut = runCargo(['run', '--quiet', '-p', 'solverdev-proof-runner', '--', '--variant', 'vulnerable']);
  
  console.log("Step 3: Verify Patch (Patched)");
  const patchOut = runCargo(['run', '--quiet', '-p', 'solverdev-proof-runner', '--', '--variant', 'patched']);

  const vuln = JSON.parse(vulnOut);
  const patch = JSON.parse(patchOut);

  console.log(`\nResults:`);
  console.log(`Vulnerable Exploit Succeeded: ${vuln.exploitSucceeded ? '✅ YES' : '❌ NO'}`);
  console.log(`Patched Exploit Blocked:      ${!patch.exploitSucceeded ? '✅ YES' : '❌ NO'}`);
  
  fs.mkdirSync('.solverdev/runs', { recursive: true });
  fs.writeFileSync('.solverdev/runs/vulnerable-proof.json', vulnOut);
  fs.writeFileSync('.solverdev/runs/patched-proof.json', patchOut);
  
  if (vuln.exploitSucceeded && !patch.exploitSucceeded) {
    console.log("\n🏆 CLOSED-LOOP VERIFICATION PASSED!");
  } else {
    console.log("\n❌ Verification failed.");
  }
}