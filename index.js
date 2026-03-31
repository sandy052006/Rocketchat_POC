#!/usr/bin/env node

import { generateRCApp } from './src/generator.js';
import { writeAppFiles } from './src/writer.js';
import readline from 'readline';
import path from 'path';
import chalk from 'chalk';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise(res => rl.question(q, res));

async function main() {
  console.log(chalk.bold.cyan('\n🚀 RC App Generator — Powered by Groq (Llama 3.3)\n'));
  console.log(chalk.gray('Describe your Rocket.Chat app in plain English and get a production-ready scaffold.\n'));

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error(chalk.red('❌ Missing GROQ_API_KEY environment variable.'));
    console.log(chalk.yellow('  1. Get a free key at: https://console.groq.com'));
    console.log(chalk.yellow('  2. Run: export GROQ_API_KEY=your_key_here  (Mac/Linux)'));
    console.log(chalk.yellow('       or: set GROQ_API_KEY=your_key_here    (Windows CMD)\n'));
    process.exit(1);
  }

  const description = await ask(chalk.bold('📝 Describe your app: '));
  if (!description.trim()) { console.error(chalk.red('No description provided.')); process.exit(1); }

  const appName = await ask(chalk.bold('📦 App name (e.g. MyHelperApp): '));
  const outputDir = await ask(chalk.bold(`📁 Output folder (default: ./${appName.replace(/\s/g,'') || 'my-rc-app'}): `));

  rl.close();

  const finalName = appName.trim() || 'MyRCApp';
  const finalDir = path.resolve(outputDir.trim() || `./${finalName.replace(/\s/g, '')}`);

  console.log(chalk.cyan('\n⚙️  Generating your Rocket.Chat app with Gemini...\n'));

  try {
    const appFiles = await generateRCApp({ description, appName: finalName, apiKey });
    await writeAppFiles(finalDir, appFiles);

    console.log(chalk.bold.green(`\n✅ App generated at: ${finalDir}`));
    console.log(chalk.gray('\nNext steps:'));
    console.log(chalk.white(`  cd ${finalDir}`));
    console.log(chalk.white('  npm install'));
    console.log(chalk.white('  rc-apps deploy\n'));
  } catch (err) {
    console.error(chalk.red('\n❌ Generation failed:'), err.message);
    process.exit(1);
  }
}

main();