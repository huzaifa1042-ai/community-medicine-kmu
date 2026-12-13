import { readFile } from "node:fs/promises";
import vm from "node:vm";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const scriptMatch = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i);

if (!scriptMatch) throw new Error("index.html must contain its application script.");

const script = scriptMatch[1];
new vm.Script(script, { filename: "index.html inline script" });

const marker = "const lessons = [";
const start = script.indexOf(marker);
const endMarker = "\n]\nconst $=";
const end = script.indexOf(endMarker, start);

if (start < 0 || end < 0) {
  throw new Error("Could not locate the lesson data array in index.html.");
}

const arrayStart = start + "const lessons = ".length;
const lessons = JSON.parse(script.slice(arrayStart, end + 2));

if (!Array.isArray(lessons) || lessons.length === 0) {
  throw new Error("The study room must contain at least one lesson.");
}

const requiredFields = ["block", "chapter", "title", "intro", "lo", "body"];
for (const [index, lesson] of lessons.entries()) {
  for (const field of requiredFields) {
    if (typeof lesson[field] !== "string" || !lesson[field].trim()) {
      throw new Error("Lesson " + index + " is missing required field: " + field);
    }
  }
}

const slug = value => String(value)
  .normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

const lessonIds = lessons.map(lesson =>
  "block-" + slug(lesson.block) + "-" + slug(lesson.chapter) + "-" + slug(lesson.title)
);
if (new Set(lessonIds).size !== lessonIds.length) {
  throw new Error("Generated lesson IDs must be unique.");
}

const htmlIds = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
if (new Set(htmlIds).size !== htmlIds.length) {
  throw new Error("HTML element IDs must be unique.");
}

const missingSelectors = [...new Set(
  [...script.matchAll(/\$\(["']([^"']+)["']\)/g)]
    .map(match => match[1])
    .filter(id => !htmlIds.includes(id))
)];
if (missingSelectors.length) {
  throw new Error("JavaScript references missing HTML IDs: " + missingSelectors.join(", "));
}

const selectorCount = new Set(
  [...script.matchAll(/\$\(["']([^"']+)["']\)/g)].map(match => match[1])
).size;

console.log(
  "Study room checks passed: JavaScript syntax, " +
  lessons.length + " lessons, unique lesson IDs, unique HTML IDs, and " +
  selectorCount + " valid DOM selectors."
);
