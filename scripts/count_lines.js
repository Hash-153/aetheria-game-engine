/**
 * Lines of Code (LOC) counter script for the Aetheria Game Development Project.
 * Recursively scans TypeScript and JavaScript source files in src/ and tests/.
 */
const fs = require('fs');
const path = require('path');

function getFiles(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== 'dist' && file !== '.git') {
        getFiles(fullPath, fileList);
      }
    } else {
      if (/\.(ts|js|json|html|css|md)$/.test(file)) {
        fileList.push(fullPath);
      }
    }
  }
  return fileList;
}

function countLines() {
  const root = path.resolve(__dirname, '..');
  const srcFiles = getFiles(path.join(root, 'src'));
  const testFiles = getFiles(path.join(root, 'tests'));
  const allFiles = getFiles(root);

  let totalLines = 0;
  let codeLines = 0;
  let commentLines = 0;
  let blankLines = 0;
  const breakdown = {};

  for (const file of allFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const lines = content.split('\n');
    const relPath = path.relative(root, file);
    const topFolder = relPath.split(path.sep)[0] || 'root';

    if (!breakdown[topFolder]) {
      breakdown[topFolder] = { files: 0, lines: 0 };
    }
    breakdown[topFolder].files++;
    breakdown[topFolder].lines += lines.length;

    totalLines += lines.length;
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        blankLines++;
      } else if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
        commentLines++;
      } else {
        codeLines++;
      }
    }
  }

  console.log('====================================================');
  console.log('       AETHERIA GAME ENGINE — LOC AUDIT REPORT      ');
  console.log('====================================================');
  console.log(`Total Files Counted:  ${allFiles.length}`);
  console.log(`Total Lines:          ${totalLines.toLocaleString()}`);
  console.log(`Source Code Lines:    ${codeLines.toLocaleString()}`);
  console.log(`Comment Lines:       ${commentLines.toLocaleString()}`);
  console.log(`Blank Lines:          ${blankLines.toLocaleString()}`);
  console.log('----------------------------------------------------');
  console.log('Folder Breakdown:');
  for (const [folder, data] of Object.entries(breakdown)) {
    console.log(`  📂 ${folder.padEnd(15)} : ${data.files.toString().padStart(4)} files | ${data.lines.toLocaleString().padStart(8)} lines`);
  }
  console.log('====================================================');
}

countLines();
