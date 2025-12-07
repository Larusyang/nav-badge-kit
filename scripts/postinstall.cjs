#!/usr/bin/env node

/**
 * Postinstall hook to ensure the consumer project has a default badges config.
 * Uses INIT_CWD so files are created in the project that ran `npm install`.
 */
const fs = require('fs');
const path = require('path');

const consumerRoot = process.env.INIT_CWD || process.cwd();
const configDir = path.join(consumerRoot, 'src', 'config', 'featuredLinks');
const configFile = path.join(configDir, 'badgesConfig.json');

const templatePath = path.join(__dirname, '..', 'src', 'config', 'featuredLinks', 'badgesConfig.json');

function ensureDirectory(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function writeDefaultConfig() {
  const template = fs.readFileSync(templatePath, 'utf-8');
  fs.writeFileSync(configFile, template);
}

function run() {
  try {
    ensureDirectory(configDir);
    if (!fs.existsSync(configFile)) {
      writeDefaultConfig();
      console.log('[nav-badge-kit] Created default badges config at', path.relative(consumerRoot, configFile));
    } else {
      console.log('[nav-badge-kit] badgesConfig.json already exists, leaving it untouched.');
    }
  } catch (error) {
    console.warn('[nav-badge-kit] Failed to create default badges config:', error.message);
  }
}

run();
