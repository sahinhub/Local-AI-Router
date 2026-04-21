import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  const command = vscode.commands.registerCommand("ollama-ai.run", async () => {
    const editor = vscode.window.activeTextEditor;

    if (!editor) {
      vscode.window.showErrorMessage("No active editor");
      return;
    }

    const selection = editor.selection;
    const text = editor.document.getText(selection);

    if (!text) {
      vscode.window.showErrorMessage("No text selected");
      return;
    }

    vscode.window.showInformationMessage("Sending to AI...");

    try {
      const res = await fetch("http://localhost:3000/run", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          input: text,
        }),
      });

      const data = await res.json();

      await editor.edit((editBuilder) => {
        editBuilder.replace(selection, data.result);
      });
    } catch (err) {
      console.error(err);
      vscode.window.showErrorMessage("Failed to connect to AI router");
    }
  });

  context.subscriptions.push(command);
}

export function deactivate() {}
