import fs from 'fs/promises';
import path from 'path';
import chalk from 'chalk';

export async function writeAppFiles(outputDir, appData) {
  const { files, summary } = appData;

  // Create output directory
  await fs.mkdir(outputDir, { recursive: true });

  // Write each generated file
  for (const file of files) {
    const fullPath = path.join(outputDir, file.path);
    const dir = path.dirname(fullPath);

    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(fullPath, file.content, 'utf-8');
    console.log(chalk.green('  ✔ ') + chalk.white(file.path));
  }

  // Write summary to README if not already generated
  const readmePath = path.join(outputDir, 'README.md');
  const hasReadme = files.some(f => f.path.toLowerCase() === 'readme.md');
  
  if (!hasReadme && summary) {
    await fs.writeFile(readmePath, `# Generated Rocket.Chat App\n\n${summary}\n\n## Getting Started\n\n\`\`\`bash\nnpm install\nrc-apps deploy\n\`\`\`\n`, 'utf-8');
    console.log(chalk.green('  ✔ ') + chalk.white('README.md'));
  }

  if (summary) {
    console.log(chalk.bold.cyan('\n💡 App Summary:'));
    console.log(chalk.gray(summary));
  }
}
