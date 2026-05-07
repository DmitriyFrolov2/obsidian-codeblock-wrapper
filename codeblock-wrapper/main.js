const { Plugin } = require('obsidian');

module.exports = class CodeBlockWrapper extends Plugin {
  async onload() {
    const languages = ["python", "sql", "yaml", "json", "dockerfile", "bash", "html"];

    for (let lang of languages) {
      this.addCommand({
        id: `wrap-${lang}-block`,
        name: `Wrap in ${lang.toUpperCase()}`,
        editorCallback: (editor) => {
          const selection = editor.getSelection();
          const wrapped = `\`\`\`${lang}\n${selection}\n\`\`\``;
          editor.replaceSelection(wrapped);
        }
      });
    }
  }

  onunload() {
    console.log("CodeBlock Wrapper unloaded");
  }
}
