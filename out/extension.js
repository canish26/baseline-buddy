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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const hoverProvider_1 = require("./hoverProvider");
const analyzer_1 = require("./analyzer");
const diagnosticsProvider_1 = require("./diagnosticsProvider");
const platform_api_1 = require("./platform-api");
async function activate(context) {
    await (0, platform_api_1.updateDynamicFeatureMap)(); // Fetch latest Baseline data on activation
    const selector = [
        { language: 'javascript', scheme: 'file' },
        { language: 'typescript', scheme: 'file' },
        { language: 'javascriptreact', scheme: 'file' },
        { language: 'typescriptreact', scheme: 'file' },
        { language: 'css', scheme: 'file' },
        { language: 'scss', scheme: 'file' },
        { language: 'html', scheme: 'file' }
    ];
    const hoverProvider = new hoverProvider_1.BaselineHoverProvider();
    context.subscriptions.push(vscode.languages.registerHoverProvider(selector, hoverProvider));
    const diagCollection = vscode.languages.createDiagnosticCollection('baselineBuddy');
    context.subscriptions.push(diagCollection);
    if (vscode.window.activeTextEditor) {
        (0, diagnosticsProvider_1.runDiagnostics)(diagCollection, vscode.window.activeTextEditor.document);
    }
    context.subscriptions.push(vscode.workspace.onDidOpenTextDocument(doc => (0, diagnosticsProvider_1.runDiagnostics)(diagCollection, doc)));
    context.subscriptions.push(vscode.workspace.onDidChangeTextDocument(e => (0, diagnosticsProvider_1.runDiagnostics)(diagCollection, e.document)));
    const disposable = vscode.commands.registerCommand('baselineBuddy.analyzeProject', async () => {
        const report = await (0, analyzer_1.analyzeWorkspace)();
        const doc = await vscode.workspace.openTextDocument({ content: report, language: 'markdown' });
        await vscode.window.showTextDocument(doc, { preview: false });
    });
    context.subscriptions.push(disposable);
}
function deactivate() { }
