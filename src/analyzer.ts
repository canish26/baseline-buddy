import * as vscode from 'vscode';
import * as glob from 'glob';
import * as fs from 'fs';
import { guessFeatureKey } from './feature-mapper';

export async function analyzeWorkspace(saveHTMLPath?: string): Promise<string> {
  const workspaceFolders = vscode.workspace.workspaceFolders;
  if (!workspaceFolders) return 'No workspace open.';

  // Prompt the user to select a workspace folder
  const selectedFolder = await vscode.window.showWorkspaceFolderPick();
  if (!selectedFolder) return 'No workspace folder selected.';

  const root = selectedFolder.uri.fsPath;
  const patterns = ['**/*.js', '**/*.ts', '**/*.jsx', '**/*.tsx', '**/*.css', '**/*.scss', '**/*.html'];
  const findings: Record<string, number> = {};

  for (const pat of patterns) {
    const files = glob.sync(pat, { cwd: root, ignore: 'node_modules/**' });
    for (const f of files) {
      const text = fs.readFileSync(require('path').join(root, f), 'utf8');
      for (const token of Object.keys(require('./feature-mapper').FEATURE_MAP)) {
        if (text.includes(token)) {
          const key = guessFeatureKey(token) || token;
          findings[key] = (findings[key] || 0) + (text.split(token).length - 1);
        }
      }
    }
  }



  let md = `# Baseline Buddy Report\n\nGenerated: ${new Date().toISOString()}\n\n`;
  if (Object.keys(findings).length === 0) {
    md += 'No candidate features detected using the default heuristics.';
    return md;
  }

  for (const [key, count] of Object.entries(findings)) {
    md += `- ${key}: ${count}\n`;
  }

  return md;
}