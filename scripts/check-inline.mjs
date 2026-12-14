import fs from "node:fs";
import assert from "node:assert/strict";

function inlineScripts(path) {
  const html = fs.readFileSync(path, "utf8");
  const scripts = [];
  const re = /<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi;
  for (const match of html.matchAll(re)) {
    const source = match[1].trim();
    if (!source) continue;
    try { new Function(source); }
    catch (error) { throw new Error(path + ": inline script syntax error: " + error.message); }
    scripts.push(source);
  }
  assert.ok(scripts.length > 0, path + ": no inline scripts found");
  console.log("OK " + path + " (" + scripts.length + " inline scripts)");
  return html;
}

const stories = inlineScripts("public/stories.html");
const account = inlineScripts("public/account.html");
const worker = fs.readFileSync("worker.js", "utf8");

for (const [label, condition] of [
  ["album pre-save editor", stories.includes("function renderAlbumEditor()") && stories.includes("addSelectedAlbumFiles")],
  ["single-memory share viewer", stories.includes("async function showSingleMemory") && stories.includes('params.get("memory")')],
  ["video lightbox action", stories.includes("عرض الفيديو بحجم كامل")],
  ["owner-only metadata endpoint", worker.includes("/metadata") && worker.includes("album.userId!==user.id")],
  ["album item share endpoint", worker.includes("item-share") && worker.includes("memory-item")],
  ["collaboration moderation", worker.includes('body.action === "reject"') && worker.includes('body.action !== "approve"')],
  ["privacy revokes active shares", worker.includes("delete item.shareTokenHash") && worker.includes("collaboration.active=false")],
  ["account album metadata control", account.includes("editAlbumMetadata") && account.includes("/metadata")]
]) {
  assert.ok(condition, "Missing required feature: " + label);
  console.log("OK " + label);
}
