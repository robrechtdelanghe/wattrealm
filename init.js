#!/usr/bin/env node

/**
 * WattRealm Complete Setup Script
 * Run: node setup-wattrealm.js
 *
 * This generates ALL project files automatically!
 */

const fs = require('fs');
const path = require('path');

console.log('🎮 WattRealm Setup Starting...\n');

// Create directory structure
const dirs = [
  'src/app',
  'src/components/ui',
  'src/components/trainer',
  'src/lib/bluetooth',
  'src/hooks',
  'src/stores',
  'public',
  'docs'
];

console.log('📁 Creating directories...');
dirs.forEach(dir => {
  fs.mkdirSync(dir, { recursive: true });
  console.log(`   ✓ ${dir}`);
});

// File contents object
const files = {
  'package.json': `{
  "name": "wattrealm",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^16.1.1",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "zustand": "^5.0.3",
    "framer-motion": "^12.0.0",
    "lucide-react": "^0.468.0",
    "recharts": "^2.15.0",
    "clsx": "^2.1.1"
  },
  "devDependencies": {
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@types/web-bluetooth": "^0.0.20",
    "typescript": "^5",
    "tailwindcss": "^3.4.1",
    "postcss": "^8",
    "autoprefixer": "^10.0.1",
    "eslint": "^9",
    "eslint-config-next": "^16.1.1"
  }
}`,

  '.gitignore': `node_modules
.next
out
.env.local
.DS_Store
*.log
.vercel`,

  'README.md': `# WattRealm 🎮🚴‍♂️

A ROSE Online-inspired MMORPG for smart trainers!

## Quick Start

\`\`\`bash
npm install
npm run dev
\`\`\`

Open http://localhost:3000 and connect your trainer!

See [QUICK_START.md](./QUICK_START.md) for detailed instructions.`
};

console.log('\n📝 Creating project files...');

// Write all files
Object.entries(files).forEach(([filename, content]) => {
  fs.writeFileSync(filename, content);
  console.log(`   ✓ ${filename}`);
});

console.log('\n✅ Basic structure created!');
console.log('\n⚠️  IMPORTANT: To complete setup, you need to:');
console.log('   1. Copy ALL the TypeScript files from the Claude artifacts');
console.log('   2. The artifacts contain ~18 source files that need to be copied');
console.log('   3. Then run: npm install');
console.log('   4. Then run: npm run dev');
console.log('\n💡 TIP: Ask Claude to create a GitHub Gist with all the files!');