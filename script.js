// =========================
// Markdown Previewer
// =========================

const input = document.getElementById("input");
const preview = document.getElementById("preview");

// =========================
// Simple Markdown Parser
// =========================

function parseMarkdown(text) {

    return text
        .replace(/^### (.*$)/gim, "<h3>$1</h3>")
        .replace(/^## (.*$)/gim, "<h2>$1</h2>")
        .replace(/^# (.*$)/gim, "<h1>$1</h1>")
        .replace(/\*\*(.*?)\*\*/gim, "<b>$1</b>")
        .replace(/\*(.*?)\*/gim, "<i>$1</i>")
        .replace(/\n$/gim, "<br />");
}

// =========================
// Live Preview
// =========================

input.addEventListener("input", () => {

    const value = input.value;

    if (!value.trim()) {
        preview.innerHTML = "<p>Preview will appear here...</p>";
        return;
    }

    preview.innerHTML = parseMarkdown(value);
});