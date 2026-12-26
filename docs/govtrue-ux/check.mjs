// Portable check for a single checkout. Uses only Node built-ins and local files.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const digest = text => createHash("sha256").update(text).digest("hex");
export const start = "<!-- govtrue-ux:start -->";
export const end = "<!-- govtrue-ux:end -->";

export function block(text, path) {
  const a = text.indexOf(start), b = text.indexOf(end);
  if (a === -1 && b === -1) return "";
  if (a < 0 || b < a || a !== text.lastIndexOf(start) || b !== text.lastIndexOf(end)) {
    throw Error("Repair duplicated or incomplete UX markers in " + path);
  }
  return text.slice(a, b + end.length);
}

export function verify(root) {
  const read = path => readFileSync(resolve(root, path), "utf8");
  const pin = JSON.parse(read("docs/govtrue-ux/pin.json"));
  for (const [path, expected] of Object.entries(pin.files)) {
    const text = read(path);
    const value = expected.section ? block(text, path) : text;
    if (!value || digest(value) !== expected.sha256) throw Error("UX drift in " + path + ". Re-sync from GAX.");
  }
  if (!read("docs/govtrue-ux/STANDARD.md").includes("**Version " + pin.version + " ·")) {
    throw Error("UX version mismatch");
  }
  return pin;
}

export function affectsUI(paths, roots) {
  return paths.some(path => {
    if (/(^|\/)(__tests__|tests?|fixtures|node_modules|vendor|dist|__snapshots__)(\/|$)|\.(test|spec)\./i.test(path)) return false;
    if (roots.some(base => path === base)) return true;
    if (/\.(tsx|jsx|vue|svelte|astro|swift|kt|css|scss|html?|hbs|jinja2?)$/i.test(path)
        && !/^(docs|research|review)\//.test(path)) return true;
    return roots.some(base => path.startsWith(base + "/")) &&
      /\.(m?[jt]s|json|py|xml|strings|xcstrings|svg|mdx|dart|java|po|yaml|yml)$/i.test(path) &&
      !/(^|\/)(package(-lock)?\.json|tsconfig[^/]*\.json|pnpm-lock\.yaml)$/.test(path);
  });
}

// Compare committed blobs. Existing hosts can migrate without losing their controls.
// This targets direct JSX use only. Reviewers check wrappers and prop spreads.
export function headerSlots(source) {
  return (source.match(/<(?:\w+\.)?AppShell\b(?:[^<>]|=>)*?\sheaderActions\s*=/g) ?? []).length;
}

function checkHeader(root) {
  const git = args => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
  const changes = git(["diff", "--no-renames", "--diff-filter=AM", "--name-status", "-z",
    "-G", "headerActions|AppShell", "HEAD^1", "HEAD", "--", "*.tsx", "*.jsx", "*.js"]).split("\0");
  for (let i = 0; i + 1 < changes.length; i += 2) {
    const path = changes[i + 1];
    if (!affectsUI([path], ["web", "src", "demo"])) continue;
    const before = changes[i] === "A" ? "" : git(["show", "HEAD^1:" + path]);
    if (headerSlots(git(["show", "HEAD:" + path])) > headerSlots(before)) {
      throw Error(path + " adds headerActions. Use workspaceActions for tasks or trueButton for assistant lookups.");
    }
  }
}

// Inspect text as data only. A reviewer decides whether the evidence is adequate.
export function review(body) {
  const fields = new Map();
  let inComment = false;
  for (const line of body.split(/\r?\n/)) {
    // Read whole evidence lines only. Never join text across HTML comments.
    if (inComment || line.includes("<!--")) {
      for (const marker of line.matchAll(/<!--|--!?>/g)) inComment = marker[0] === "<!--";
      continue;
    }
    const match = line.match(/^\s*(?:[-*]\s+)?UX (task|checks|differences|scope)\s*(?:—|:|-)\s*(.+)$/i);
    if (!match) continue;
    const value = match[2].trim();
    if (/\S+\s+\S+/.test(value) && !/^(?:n\/?a\b|none\b|tbd\b|todo\b|not applicable\b|\[|<)/i.test(value)) {
      fields.set(match[1].toLowerCase(), value);
    }
  }
  if (fields.has("scope") && !fields.has("task") && !fields.has("checks") && !fields.has("differences")) return "scope";
  const missing = ["task", "checks", "differences"].filter(key => !fields.has(key));
  if (missing.length) throw Error("Complete " + missing.map(key => "UX " + key).join(", ") +
    " in the PR description. For no UX effect give only UX scope and the reason. See docs/govtrue-ux/STANDARD.md.");
  return "review";
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
  const pin = verify(root);
  console.log("GovTrue UX " + pin.version + " instructions verified for " + pin.product);
  const [mode, file] = process.argv.slice(2);
  if (mode === "--ci") {
    const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
    if (!event.pull_request) throw Error("Expected a pull request");
    // GitHub's PR merge ref has the base commit as its first parent.
    const paths = execFileSync("git", ["diff", "--name-only", "--no-renames", "-z", "HEAD^1", "HEAD"],
      { cwd: root, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 }).split("\0");
    checkHeader(root);
    if (affectsUI(paths, pin.uiRoots)) console.log("UX evidence format verified", review(event.pull_request.body ?? ""));
    else console.log("No matching UI files.");
  } else if (mode === "--review" && file) {
    console.log("UX evidence format verified", review(readFileSync(file, "utf8")));
  } else if (mode) throw Error("Use --review <PR-description.md> or run without arguments.");
}
