const vscode = require("vscode");
const { analyzeCode } = require("./analyzer/dsaAnalyzer");
const { createOrShowPanel } = require("./webview/panel");

function activate(context) {
  console.log("[DSA Helper] Extension activated.");

  const disposable = vscode.commands.registerCommand(
    "dsa-helper.analyzeCode",
    () => {

      const editor = vscode.window.activeTextEditor;

      if (!editor) {
        vscode.window.showWarningMessage("No active editor found.");
        return;
      }

      const selection = editor.selection;
      const selectedText = editor.document.getText(selection);

      if (!selectedText.trim()) {
        vscode.window.showWarningMessage("Please select some code.");
        return;
      }

      const result = analyzeCode(selectedText);

      createOrShowPanel(context, result, selectedText);
    }
  );

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };
