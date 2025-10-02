"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeWorkspace = analyzeWorkspace;
const vscode = __importStar(require("vscode"));
const glob = __importStar(require("glob"));
const fs = __importStar(require("fs"));
const feature_mapper_1 = require("./feature-mapper");
async function analyzeWorkspace(saveHTMLPath) {
    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders)
        return 'No workspace open.';
    // Prompt the user to select a workspace folder
    const selectedFolder = await vscode.window.showWorkspaceFolderPick();
    if (!selectedFolder)
        return 'No workspace folder selected.';
    const root = selectedFolder.uri.fsPath;
    const patterns = ['**/*.js', '**/*.ts', '**/*.jsx', '**/*.tsx', '**/*.css', '**/*.scss', '**/*.html'];
    const findings = {};
    for (const pat of patterns) {
        const files = glob.sync(pat, { cwd: root, ignore: 'node_modules/**' });
        for (const f of files) {
            const text = fs.readFileSync(require('path').join(root, f), 'utf8');
            for (const token of Object.keys(require('./feature-mapper').FEATURE_MAP)) {
                if (text.includes(token)) {
                    const key = (0, feature_mapper_1.guessFeatureKey)(token) || token;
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
