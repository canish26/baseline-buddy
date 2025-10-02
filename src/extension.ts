import * as vscode from 'vscode';
import { BaselineHoverProvider } from './hoverProvider';
import { analyzeWorkspace } from './analyzer';
import { runDiagnostics } from './diagnosticsProvider';
import { updateDynamicFeatureMap } from './platform-api';

export async function activate(context: vscode.ExtensionContext) {
  await updateDynamicFeatureMap(); // Fetch latest Baseline data on activation

  const selector: vscode.DocumentSelector = [
    { language: 'javascript', scheme: 'file' },
    { language: 'typescript', scheme: 'file' },
    { language: 'javascriptreact', scheme: 'file' },
    { language: 'typescriptreact', scheme: 'file' },
    { language: 'css', scheme: 'file' },
    { language: 'scss', scheme: 'file' },
    { language: 'html', scheme: 'file' }
  ];

  const hoverProvider = new BaselineHoverProvider();
  context.subscriptions.push(vscode.languages.registerHoverProvider(selector, hoverProvider));

  const diagCollection = vscode.languages.createDiagnosticCollection('baselineBuddy');
  context.subscriptions.push(diagCollection);

  if (vscode.window.activeTextEditor) {
    runDiagnostics(diagCollection, vscode.window.activeTextEditor.document);
  }

  context.subscriptions.push(vscode.workspace.onDidOpenTextDocument(doc => runDiagnostics(diagCollection, doc)));
  context.subscriptions.push(vscode.workspace.onDidChangeTextDocument(e => runDiagnostics(diagCollection, e.document)));

  const disposable = vscode.commands.registerCommand('baselineBuddy.analyzeProject', async () => {
    const report = await analyzeWorkspace();
    const doc = await vscode.workspace.openTextDocument({ content: report, language: 'markdown' });
    await vscode.window.showTextDocument(doc, { preview: false });
  });
  context.subscriptions.push(disposable);
}

export function deactivate() {}
