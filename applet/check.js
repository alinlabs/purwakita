const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public/sql');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.sql'));

let nonMatching = [];

for (const file of files) {
  const filePath = path.join(dir, file);
  const content = fs.readFileSync(filePath, 'utf-8');
  
  // Find strings that might be kontak.
  // Actually, let's just parse the lines.
  const lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Very simple check: lines that seem to be insert data.
    if (line.trim().startsWith('(') && line.includes('),') || line.trim().startsWith('(') && line.includes(');')) {
       // Just print the whole line to see if it doesn't have the target
       const targetPart = `[{"kontak": {"website": [""], "social_media": {"instagram": [""], "facebook": [""]}, "pesan": {"whatsapp": [""]}, "email": [""], "phone": [""]}}]`;
       if (!line.includes(targetPart)) {
           console.log(`File ${file} DOES NOT contain target format on line ${i + 1}`);
       }
    }
  }
}
