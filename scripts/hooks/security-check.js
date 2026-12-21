#!/usr/bin/env node
/**
 * Cross-platform PostToolUse security guardrail for Edit/Write tool calls.
 * Reads Claude Code hook payload from stdin (JSON) and prints warnings to stderr
 * if high-risk security patterns are detected.
 *
 * Non-blocking: exits 0 so it warns without breaking the agent workflow.
 */

const fs = require("fs");
const path = require("path");

const PATTERNS = [
  {
    id: "hardcoded-secret",
    label: "Potential hardcoded API key or secret",
    regex:
      /\b(?:api[_-]?key|secret[_-]?key|access[_-]?token|auth[_-]?token|private[_-]?key|client[_-]?secret|password)\b\s*[:=]\s*["'`](?!\s*$|your[_-]|changeme|example|placeholder|\$\{|process\.env|import\.meta\.env)[^"'`\r\n]{8,}["'`]/i,
  },
  {
    id: "provider-key-prefix",
    label: "Potential cloud/provider API key literal",
    regex: /\b(?:sk-[a-zA-Z0-9_-]{20,}|AKIA[0-9A-Z]{16}|ghp_[a-zA-Z0-9]{30,}|xox[baprs]-[a-zA-Z0-9-]{10,})\b/,
  },
  {
    id: "eval-usage",
    label: "Dangerous dynamic code execution (eval)",
    regex: /\beval\s*\(/,
  },
  {
    id: "dangerously-set-inner-html",
    label: "Potential XSS sink (dangerouslySetInnerHTML)",
    regex: /\bdangerouslySetInnerHTML\b/,
  },
  {
    id: "inner-html",
    label: "Potential XSS sink (innerHTML assignment)",
    regex: /\.innerHTML\s*=/,
  },
  {
    id: "sql-concatenation",
    label: "Potential raw SQL string concatenation",
    regex: /\b(?:SELECT|INSERT|UPDATE|DELETE)\b[^;\n]{0,120}(?:\+\s*[a-zA-Z_$][\w.$]*|\$\{[^}]+\})/i,
  },
];

function extractContentFromInput(payload) {
  if (!payload || typeof payload !== "object") return { filePath: "", content: "" };

  const toolInput = payload.tool_input || payload.input || {};
  const filePath = toolInput.file_path || toolInput.path || "";

  // Prefer newly written/replaced content when available
  const parts = [];
  if (typeof toolInput.new_string === "string") parts.push(toolInput.new_string);
  if (typeof toolInput.content === "string") parts.push(toolInput.content);

  let content = parts.join("\n");

  // Fallback: read file directly if tool_input didn't carry text
  if (!content && filePath && fs.existsSync(filePath)) {
    try {
      const stat = fs.statSync(filePath);
      if (stat.isFile() && stat.size < 1024 * 1024) {
        content = fs.readFileSync(filePath, "utf8");
      }
    } catch {
      // Ignore read errors
    }
  }

  return { filePath, content };
}

function scanContent(content, filePath) {
  const warnings = [];
  const lines = content.split(/\r?\n/);
  const displayPath = filePath ? path.relative(process.cwd(), filePath) || filePath : "<unknown>";

  lines.forEach((line, idx) => {
    for (const rule of PATTERNS) {
      if (rule.regex.test(line)) {
        warnings.push(`[security-hook] WARNING (${rule.id}): ${rule.label} at ${displayPath}:${idx + 1}`);
      }
    }
  });

  return warnings;
}

function main() {
  let raw = "";
  process.stdin.setEncoding("utf8");

  process.stdin.on("data", (chunk) => {
    raw += chunk;
  });

  process.stdin.on("end", () => {
    if (!raw.trim()) {
      process.exit(0);
    }

    let payload;
    try {
      payload = JSON.parse(raw);
    } catch {
      process.exit(0);
    }

    const { filePath, content } = extractContentFromInput(payload);
    if (!content) {
      process.exit(0);
    }

    const warnings = scanContent(content, filePath);
    if (warnings.length > 0) {
      process.stderr.write(`${warnings.join("\n")}\n`);
      process.stderr.write(
        "[security-hook] Review these patterns against rules/security.md or run /security-check.\n"
      );
    }

    process.exit(0);
  });
}

main();
