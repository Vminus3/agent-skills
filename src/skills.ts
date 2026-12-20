#!/usr/bin/env node
import { cpSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

type Mode = 'sync' | 'check';

/** Reject symlinks before inspecting or writing package-managed directories. */
function directoryExists(path: string): boolean {
  try {
    const stat = lstatSync(path);
    if (!stat.isDirectory() || stat.isSymbolicLink()) {
      throw new Error(`Expected a real directory: ${path}`);
    }
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return false;
    throw error;
  }
}

function collectFiles(directory: string, prefix = ''): Map<string, Buffer> {
  const files = new Map<string, Buffer>();
  if (!directoryExists(directory)) return files;

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    const relativePath = join(prefix, entry.name);
    if (entry.isDirectory()) {
      for (const [file, contents] of collectFiles(path, relativePath)) {
        files.set(file, contents);
      }
    } else if (entry.isFile()) {
      files.set(relativePath, readFileSync(path));
    } else {
      throw new Error(`Unsupported entry in skill directory: ${path}`);
    }
  }
  return files;
}

function compareFiles(source: Map<string, Buffer>, target: Map<string, Buffer>): string[] {
  return [...new Set([...source.keys(), ...target.keys()])].filter(path => {
    const sourceContents = source.get(path);
    const targetContents = target.get(path);
    return sourceContents === undefined || targetContents === undefined
      || !sourceContents.equals(targetContents);
  });
}

export function manageSkills(
  mode: Mode,
  packageSkillsDirectory: string,
  projectDirectory: string,
  skillNames: string[],
): string[] {
  if (skillNames.length === 0 || new Set(skillNames).size !== skillNames.length) {
    throw new Error('Specify one or more distinct skill names.');
  }
  const agentsDirectory = join(projectDirectory, '.agents');
  const targetSkillsDirectory = join(agentsDirectory, 'skills');
  directoryExists(agentsDirectory);
  directoryExists(targetSkillsDirectory);

  // Validate every selected directory before modifying any of them.
  const plans = skillNames.map(skillName => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skillName)) {
      throw new Error(`Invalid skill name: ${skillName}`);
    }
    const sourcePath = join(packageSkillsDirectory, skillName);
    const targetPath = join(targetSkillsDirectory, skillName);
    const source = collectFiles(sourcePath);
    if (!source.has('SKILL.md')) throw new Error(`Unknown or incomplete skill: ${skillName}`);
    const changedFiles = compareFiles(source, collectFiles(targetPath));
    return { skillName, sourcePath, targetPath, changedFiles };
  });

  if (mode === 'sync') {
    for (const plan of plans) {
      if (plan.changedFiles.length === 0) continue;
      mkdirSync(targetSkillsDirectory, { recursive: true });
      // Only explicitly selected package-owned skill folders are replaced.
      rmSync(plan.targetPath, { recursive: true, force: true });
      cpSync(plan.sourcePath, plan.targetPath, { recursive: true });
    }
  }

  return plans.flatMap(plan => plan.changedFiles.map(file => `${plan.skillName}/${file}`));
}

function main(): void {
  const [mode, ...skillNames] = process.argv.slice(2);
  if (mode !== 'sync' && mode !== 'check') {
    throw new Error('Usage: agent-skills <sync|check> <skill-name> [...]');
  }
  const packageSkillsDirectory = fileURLToPath(new URL('../.agents/skills/', import.meta.url));
  const differences = manageSkills(mode, packageSkillsDirectory, process.cwd(), skillNames);
  if (mode === 'check' && differences.length > 0) {
    console.error('Local skills differ from the installed package:\n' + differences.join('\n'));
    console.error('Run npm run skills:sync and commit the updated local copies.');
    process.exitCode = 1;
    return;
  }
  console.info(mode === 'sync' ? `Synced ${differences.length} changed files.` : 'Local skills match the installed package.');
}

if (process.argv[1] && realpathSync(resolve(process.argv[1])) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
