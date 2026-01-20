import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read logo.png and convert to base64
const logoPath = path.join(__dirname, 'public', 'logo.png');
const logoBuffer = fs.readFileSync(logoPath);
const logoBase64 = logoBuffer.toString('base64');
const logoDataUrl = `data:image/png;base64,${logoBase64}`;

// Create a JS file with the base64 data
const outputContent = `// Auto-generated logo base64
export const LOGO_BASE64 = '${logoDataUrl}';
`;

const outputPath = path.join(__dirname, 'src', 'assets', 'logo-base64.js');
fs.writeFileSync(outputPath, outputContent);

// Update index.html favicon
const indexPath = path.join(__dirname, 'index.html');
let indexContent = fs.readFileSync(indexPath, 'utf8');

// Replace favicon link
indexContent = indexContent.replace(
    /<link rel="icon"[^>]*>/,
    `<link rel="icon" type="image/png" href="${logoDataUrl}" />`
);

fs.writeFileSync(indexPath, indexContent);

console.log('✅ Logo converted to base64 successfully!');
console.log(`📁 JS Output: ${outputPath}`);
console.log(`📄 HTML Updated: ${indexPath}`);
