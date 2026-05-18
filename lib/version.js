import fs from 'fs';
import path from 'path';

try {
  const versionPath = path.join(process.cwd(), 'version.txt');
  if (fs.existsSync(versionPath)) {
    global.version = fs.readFileSync(versionPath, 'utf8').trim();
  } else {
    global.version = '0.0.1'; // Default fallback
  }
} catch (error) {
  console.error('Failed to read version.txt:', error.message);
  global.version = '0.0.1';
}
