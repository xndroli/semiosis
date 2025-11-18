/**
 * Type Generation Script
 *
 * Generates TypeScript interfaces and Python Pydantic models from JSON schemas.
 * Run this script before building kernel or wallet apps.
 *
 * Usage: npm run generate:types
 */

const { compileFromFile } = require('json-schema-to-typescript');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const SCHEMAS_DIR = path.join(__dirname, '..', 'packages', 'shared', 'schemas');
const TS_OUTPUT_DIR = path.join(__dirname, '..', 'packages', 'shared', 'types');
const PY_OUTPUT_FILE = path.join(__dirname, '..', 'apps', 'kernel', 'shared', 'models.py');

// Ensure output directories exist
if (!fs.existsSync(TS_OUTPUT_DIR)) {
  fs.mkdirSync(TS_OUTPUT_DIR, { recursive: true });
}

async function generateTypeScriptTypes() {
  console.log('🔷 Generating TypeScript types...');

  const schemaFiles = fs.readdirSync(SCHEMAS_DIR).filter(f => f.endsWith('.schema.json'));
  const interfaces = [];

  for (const schemaFile of schemaFiles) {
    const schemaPath = path.join(SCHEMAS_DIR, schemaFile);
    const ts = await compileFromFile(schemaPath, {
      bannerComment: '',
      style: {
        semi: true,
        singleQuote: true,
      },
    });
    interfaces.push(ts);
  }

  const indexContent = `/**
 * Auto-generated TypeScript types from JSON schemas.
 *
 * DO NOT EDIT MANUALLY - Changes will be overwritten.
 * Run \`npm run generate:types\` to regenerate.
 */

${interfaces.join('\n')}
`;

  fs.writeFileSync(path.join(TS_OUTPUT_DIR, 'index.ts'), indexContent);
  console.log(`✅ Generated TypeScript types at ${TS_OUTPUT_DIR}/index.ts`);
}

function generatePythonModels() {
  console.log('🐍 Generating Python Pydantic models...');

  try {
    // Check if datamodel-code-generator is installed
    execSync('pip show datamodel-code-generator', { stdio: 'ignore' });
  } catch (error) {
    console.log('⚠️  datamodel-code-generator not found. Installing...');
    execSync('pip install datamodel-code-generator', { stdio: 'inherit' });
  }

  const schemaFiles = fs.readdirSync(SCHEMAS_DIR).filter(f => f.endsWith('.schema.json'));
  const inputPaths = schemaFiles.map(f => path.join(SCHEMAS_DIR, f)).join(' ');

  const header = `"""
Auto-generated Pydantic models from JSON schemas.

DO NOT EDIT MANUALLY - Changes will be overwritten.
Run \`npm run generate:types\` to regenerate.
"""
from __future__ import annotations

from typing import List, Optional
from pydantic import BaseModel, Field
from datetime import datetime

`;

  // Generate models using datamodel-code-generator
  try {
    const models = execSync(
      `datamodel-codegen --input ${inputPaths} --output-model-type pydantic_v2.BaseModel --use-standard-collections --use-schema-description --field-constraints`,
      { encoding: 'utf-8' }
    );

    fs.writeFileSync(PY_OUTPUT_FILE, header + models);
    console.log(`✅ Generated Python models at ${PY_OUTPUT_FILE}`);
  } catch (error) {
    console.error('❌ Failed to generate Python models:', error.message);
    console.log('⚠️  Creating placeholder Python models file...');

    const placeholder = header + `
# Placeholder models - run type generation with datamodel-code-generator installed

class ContractRequest(BaseModel):
    """Placeholder for ContractRequest model."""
    pass

class ConsensusState(BaseModel):
    """Placeholder for ConsensusState model."""
    pass

class VerdictReceipt(BaseModel):
    """Placeholder for VerdictReceipt model."""
    pass
`;
    fs.writeFileSync(PY_OUTPUT_FILE, placeholder);
    console.log('⚠️  Placeholder file created. Install datamodel-code-generator for full generation.');
  }
}

async function main() {
  console.log('🚀 Starting type generation from JSON schemas...\n');

  try {
    await generateTypeScriptTypes();
    generatePythonModels();

    console.log('\n✅ Type generation complete!');
    console.log('   TypeScript: packages/shared/types/index.ts');
    console.log('   Python:     apps/kernel/shared/models.py');
  } catch (error) {
    console.error('❌ Type generation failed:', error);
    process.exit(1);
  }
}

main();
