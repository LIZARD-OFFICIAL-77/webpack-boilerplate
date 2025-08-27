import inquirer from 'inquirer';
import { cpSync } from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { chdir } from 'process';

const __dirname = import.meta.dirname;

(async () => {
  const { projectName, framework, packageManager } = await inquirer.prompt([
    { 
      type: 'input', 
      name: 'projectName', 
      message: 'Enter project name:' 
    },
    {
      type: 'list',
      name: 'framework',
      message: 'Choose framework:',
      choices: [
        'React', 
        'Vue'
      ]
    },
    {
      type: 'list',
      name: 'packageManager',
      message: 'Choose package manager to auto-install:',
      choices: [
        'npm',
        'pnpm',
        'yarn',
        'bun',
        'none' 
      ]
    },
  ]);
  const cwd = process.cwd();
  const srcDir = path.join(__dirname, '..', 'templates', `template-${framework.toLowerCase()}`);
  const destDir = path.join(cwd, "/"+projectName);

  cpSync(srcDir,destDir,{
    recursive: true,
  })

  if (packageManager != 'none') {
    chdir(destDir)
    execSync(`${packageManager} install`)
    chdir(cwd)
  }
})();