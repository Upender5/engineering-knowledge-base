import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";

const root = resolve(import.meta.dirname, "..");
const input = resolve(root, "docs", "EIP_PRE_DEVELOPMENT_QUESTIONS_AND_ANSWERS.md");
const output = resolve(root, "docs", "EIP_PRE_DEVELOPMENT_QUESTIONS_AND_ANSWERS.pdf");
const work = resolve(tmpdir(), "eip-questionnaire-pdf");
const htmlPath = resolve(work, "questionnaire.html");
const profilePath = resolve(work, "browser-profile");

const escapeHtml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

const inline = (value) => escapeHtml(value)
  .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/`([^`]+)`/g, "<code>$1</code>");

function markdownToHtml(markdown) {
  const lines = markdown.replaceAll("\r\n", "\n").split("\n");
  const out = [];
  let paragraph = [];
  let listOpen = false;

  const flushParagraph = () => {
    if (paragraph.length) {
      out.push(`<p>${inline(paragraph.join(" "))}</p>`);
      paragraph = [];
    }
  };

  const closeList = () => {
    if (listOpen) {
      out.push("</ul>");
      listOpen = false;
    }
  };

  for (const line of lines) {
    const heading = /^(#{1,4})\s+(.+)$/.exec(line);
    const bullet = /^-\s+(.+)$/.exec(line);
    if (heading) {
      flushParagraph();
      closeList();
      const level = heading[1].length;
      out.push(`<h${level}>${inline(heading[2])}</h${level}>`);
    } else if (bullet) {
      flushParagraph();
      if (!listOpen) {
        out.push("<ul>");
        listOpen = true;
      }
      out.push(`<li>${inline(bullet[1])}</li>`);
    } else if (line.trim() === "") {
      flushParagraph();
      closeList();
    } else {
      closeList();
      paragraph.push(line.trim());
    }
  }
  flushParagraph();
  closeList();
  return out.join("\n");
}

const markdown = readFileSync(input, "utf8");
const body = markdownToHtml(markdown);
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>EIP Pre-Development Questions and Recommended Answers</title>
<style>
  @page { size: A4; margin: 17mm 16mm 18mm; }
  * { box-sizing: border-box; }
  body { margin: 0; color: #172033; font-family: "Segoe UI", Arial, sans-serif; font-size: 10.5pt; line-height: 1.48; }
  h1 { color: #0f3d5e; font-size: 25pt; line-height: 1.1; margin: 0 0 18px; padding-bottom: 12px; border-bottom: 4px solid #16a085; }
  h2 { color: #0f3d5e; font-size: 17pt; margin: 26px 0 10px; padding: 7px 10px; background: #eaf5f4; border-left: 5px solid #16a085; break-after: avoid-page; }
  h3 { color: #163b57; font-size: 12.5pt; margin: 20px 0 7px; break-after: avoid-page; }
  p { margin: 5px 0 9px; orphans: 3; widows: 3; }
  ul { margin: 5px 0 10px 20px; padding: 0; }
  li { margin: 3px 0; }
  strong { color: #102f46; }
  code { background: #eef2f6; border: 1px solid #d9e1e8; border-radius: 3px; padding: 1px 4px; font-family: Consolas, monospace; font-size: 9.5pt; }
  a { color: #087a73; text-decoration: none; }
  h3 + p { border-left: 2px solid #d7e7e6; padding-left: 10px; }
  h3, h3 + p, h3 + p + p, h3 + p + p + p { break-inside: avoid-page; }
  body::before { content: "Engineering Intelligence Platform"; display: block; color: #557286; font-size: 9pt; text-transform: uppercase; letter-spacing: 1.2px; margin-bottom: 8px; }
</style>
</head>
<body>${body}</body>
</html>`;

mkdirSync(work, { recursive: true });
if (existsSync(profilePath)) rmSync(profilePath, { recursive: true, force: true });
writeFileSync(htmlPath, html, "utf8");

const browserCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];
const browser = browserCandidates.find(existsSync);
if (!browser) throw new Error("Chrome or Microsoft Edge is required to build the PDF.");

const result = spawnSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--user-data-dir=${profilePath}`,
  `--print-to-pdf=${output}`,
  new URL(`file:///${htmlPath.replaceAll("\\", "/")}`).href,
], { encoding: "utf8", timeout: 120000 });

if (result.status !== 0 || !existsSync(output)) {
  throw new Error(`PDF generation failed.\n${result.stdout}\n${result.stderr}`);
}

console.log(output);
