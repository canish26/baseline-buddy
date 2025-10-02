import * as vscode from 'vscode';
import { guessFeatureKey } from './feature-mapper';

export function runDiagnostics(collection: vscode.DiagnosticCollection, doc: vscode.TextDocument) {
  const diagnostics: vscode.Diagnostic[] = [];
  const text = doc.getText();
  for (const token of Object.keys(require('./feature-mapper').FEATURE_MAP)) {
    let idx = text.indexOf(token);
    while (idx >= 0) {
      const range = new vscode.Range(doc.positionAt(idx), doc.positionAt(idx + token.length));
      const message = `Possible use of non-baseline feature '${token}'. Run Baseline Buddy: Analyze Project for full report.`;
      const diag = new vscode.Diagnostic(range, message, vscode.DiagnosticSeverity.Warning);
      diagnostics.push(diag);
      idx = text.indexOf(token, idx + 1);
    }
  }
  collection.set(doc.uri, diagnostics);
}
