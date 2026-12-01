import * as fs from 'node:fs';
import * as path from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

try {
  fs.mkdirSync(outputDir, { recursive: true, mode: 0o755 });
} catch {
  // Directory creation fallback
}

const filePath = path.join(outputDir, 'entry.txt');
const word = 'undertow'; // the drag of Monday, the underwater current you don't fight

fs.writeFileSync(filePath, word, { encoding: 'utf8', mode: 0o644 });

try {
  fs.chmodSync(outputDir, 0o755);
  fs.chmodSync(filePath, 0o644);
} catch {
  // chmod fallback for platform compatibility
}
