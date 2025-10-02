import * as vscode from 'vscode';
import { guessFeatureKey } from './feature-mapper';
import { getDynamicFeatureMap } from './platform-api';

// Define interface for feature info type
interface FeatureInfo {
  title?: string;
  description?: string;
  support?: Record<string, string>;
}

export class BaselineHoverProvider implements vscode.HoverProvider {
  provideHover(document: vscode.TextDocument, position: vscode.Position) {
    const range = document.getWordRangeAtPosition(position, /[:_a-zA-Z0-9.\-]+\(?/);
    if (!range) return null;

    const word = document.getText(range);
    const featureKey = guessFeatureKey(word.replace(/\(|\)/g, ''));
    if (!featureKey) return null;

    // Cast dynamicFeatureMap to the correct type to inform TypeScript of the structure
    const dynamicFeatureMap = getDynamicFeatureMap() as Record<string, FeatureInfo>;
    const feat = dynamicFeatureMap[featureKey];

    let md = new vscode.MarkdownString();
    md.isTrusted = true;

    if (!feat) {
      md.appendMarkdown(`Feature **${featureKey}** not found.`);
      return new vscode.Hover(md, range);
    }

    md.appendMarkdown(`### ${feat.title || featureKey}\n`);
    md.appendMarkdown(`**Description:** ${feat.description || 'No description available.'}\n\n`);

    if (feat.support) {
      md.appendMarkdown('**Browser Support:**\n');
      for (const [browser, version] of Object.entries(feat.support)) {
        md.appendMarkdown(`- ${browser}: ${version}\n`);
      }
    }

    md.appendMarkdown('\n\n[More details](https://developer.mozilla.org/)');
    return new vscode.Hover(md, range);
  }
}
