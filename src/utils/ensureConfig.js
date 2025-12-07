import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Ensures a badgesConfig.json exists under the given project root.
 * Useful for programmatic setup or tests.
 */
export function ensureBadgesConfig(targetRoot = process.cwd()) {
  const configDir = path.join(targetRoot, 'src', 'config', 'featuredLinks');
  const configFile = path.join(configDir, 'badgesConfig.json');
  const templatePath = path.join(__dirname, '..', 'config', 'featuredLinks', 'badgesConfig.json');

  if (!fs.existsSync(configDir)) {
    fs.mkdirSync(configDir, { recursive: true });
  }

  if (!fs.existsSync(configFile)) {
    const template = fs.readFileSync(templatePath, 'utf-8');
    fs.writeFileSync(configFile, template);
    return { created: true, path: configFile };
  }

  return { created: false, path: configFile };
}
