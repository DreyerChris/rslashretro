#!/usr/bin/env node

import { readFileSync } from 'fs';
import { execSync } from 'child_process';

// Patterns to detect various types of secrets
const SECRET_PATTERNS = [
  {
    name: 'Generic API Key',
    pattern: /(?:api[_-]?key|apikey|api[_-]?secret)["\s:=]+([A-Za-z0-9_\-]{20,})/gi,
  },
  {
    name: 'AWS Access Key',
    pattern: /(AKIA[0-9A-Z]{16})/g,
  },
  {
    name: 'AWS Secret Key',
    pattern: /aws[_-]?secret[_-]?access[_-]?key["\s:=]+([A-Za-z0-9/+=]{40})/gi,
  },
  {
    name: 'GitHub Token',
    pattern: /gh[pousr]_[A-Za-z0-9_]{36,}/g,
  },
  {
    name: 'Generic Secret',
    pattern: /(?:secret|token|password|passwd|pwd)["\s:=]+['""]([^'""\s]{8,})['"]/gi,
  },
  {
    name: 'Private Key',
    pattern: /-----BEGIN (?:RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----/g,
  },
  {
    name: 'Bearer Token',
    pattern: /bearer\s+[A-Za-z0-9_\-\.=]{20,}/gi,
  },
  {
    name: 'Basic Auth',
    pattern: /basic\s+[A-Za-z0-9_\-:.=]{20,}/gi,
  },
  {
    name: 'Slack Token',
    pattern: /xox[baprs]-[0-9]{10,13}-[0-9]{10,13}-[A-Za-z0-9]{24,}/g,
  },
  {
    name: 'Stripe Key',
    pattern: /(?:sk|pk)_(test|live)_[0-9a-zA-Z]{24,}/g,
  },
];

// Files to ignore (commonly safe files with false positives)
const IGNORE_PATTERNS = [
  'package-lock.json',
  'yarn.lock',
  'pnpm-lock.yaml',
  '.env.example',
  '.env.local.example',
  'check-secrets.js',
];

function shouldIgnoreFile(filename) {
  return IGNORE_PATTERNS.some(pattern => filename.includes(pattern));
}

function checkFile(filename) {
  if (shouldIgnoreFile(filename)) {
    return { hasSecrets: false, findings: [] };
  }

  try {
    const content = readFileSync(filename, 'utf8');
    const findings = [];

    for (const { name, pattern } of SECRET_PATTERNS) {
      const matches = content.matchAll(pattern);
      for (const match of matches) {
        // Get line number
        const lines = content.substring(0, match.index).split('\n');
        const lineNumber = lines.length;
        const lineContent = lines[lines.length - 1] + content.substring(match.index).split('\n')[0];
        
        findings.push({
          name,
          line: lineNumber,
          content: lineContent.trim().substring(0, 100),
        });
      }
    }

    return {
      hasSecrets: findings.length > 0,
      findings,
    };
  } catch (error) {
    // File doesn't exist or can't be read
    return { hasSecrets: false, findings: [] };
  }
}

function main() {
  try {
    // Get staged files
    const stagedFiles = execSync('git diff --cached --name-only --diff-filter=ACM', { 
      encoding: 'utf8' 
    })
      .trim()
      .split('\n')
      .filter(Boolean);

    if (stagedFiles.length === 0) {
      console.log('✅ No staged files to check');
      return;
    }

    console.log(`🔍 Checking ${stagedFiles.length} staged file(s) for secrets...\n`);

    let foundSecrets = false;

    for (const file of stagedFiles) {
      const result = checkFile(file);
      
      if (result.hasSecrets) {
        foundSecrets = true;
        console.log(`\n❌ Potential secrets found in: ${file}`);
        
        for (const finding of result.findings) {
          console.log(`   Line ${finding.line}: ${finding.name}`);
          console.log(`   ${finding.content}`);
        }
      }
    }

    if (foundSecrets) {
      console.log('\n⚠️  COMMIT BLOCKED: Potential secrets detected!');
      console.log('\nIf these are false positives:');
      console.log('  1. Review the flagged content carefully');
      console.log('  2. Move secrets to .env files (already gitignored)');
      console.log('  3. Add the file to IGNORE_PATTERNS in scripts/check-secrets.js');
      console.log('  4. Use --no-verify to bypass (NOT recommended)');
      process.exit(1);
    }

    console.log('\n✅ No secrets detected. Safe to commit!');
  } catch (error) {
    console.error('Error running secret check:', error.message);
    process.exit(1);
  }
}

main();

