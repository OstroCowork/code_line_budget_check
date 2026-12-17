# SOLID File Line Budget Scanner (`code_line_budget_check`)

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)
[![Version](https://img.shields.io/badge/Version-v1.0.0-brightgreen.svg)](./CHANGELOG.md)
[![Type](https://img.shields.io/badge/Type-tools-7c3aed.svg)](https://marketplace.ostrojs.com/tools/code_line_budget_check)
[![Category](https://img.shields.io/badge/Category-quality-f59e0b.svg)](https://marketplace.ostrojs.com/tools/code_line_budget_check)
[![Marketplace](https://img.shields.io/badge/Marketplace-Ostro%20Cowork-0ea5e9.svg)](https://marketplace.ostrojs.com/tools/code_line_budget_check)
[![Team](https://img.shields.io/badge/Team-%40OstroCowork%2Ftools-1f2937.svg)](https://github.com/OstroCowork/code_line_budget_check)

Scans a workspace directory for TypeScript/JavaScript source files exceeding a target line budget.

---

## Package Files

| File | Purpose |
| :--- | :--- |
| [`tool.json`](./tool.json) | Canonical tool manifest, JSON parameter schema, permissions, and repository metadata |
| [`handler.js`](./handler.js) | Node.js `execute(args, ctx)` & `getDefinition()` implementation |
| [`CHANGELOG.md`](./CHANGELOG.md) | Release history (`1.0.0` baseline) |
| [`README.md`](./README.md) | Package overview and documentation |

---

## Tool Runtime Specification

- **Extension Type:** `tools` (`quality`)
- **Publisher Tier:** `official_optional` · **Audience:** `agent_callable` · **Removable:** `true`
- **Runner Type:** `script` (`handler.js`)
- **Execution Mode:** `read_only`
- **Permissions:** `fs.workspace`

---

## Parameters Schema

| Name | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `maxLines` | `number` | No | Line threshold to report (default `250`). |

---

## Behavior (`handler.js`)

1. Resolves the workspace root from `ctx.workspacePath` (falling back to `process.cwd()`).
2. Recursively walks directories up to a maximum depth of `5`, skipping `node_modules`, `.git`, `dist`, `.dist`, and `release`.
3. Reads `.ts`, `.tsx`, `.js`, and `.jsx` files and counts newline-delimited lines (`txt.split('\n').length`).
4. Collects files exceeding `maxLines`, sorts offenders descending by line count, and returns `{ maxLines, count, files }` capped to the top `25` matches.

Invoke in chat via `@tools:code_line_budget_check` or automatic agent tool selection.

---

## Install & Links

- **Ostro Marketplace:** [https://marketplace.ostrojs.com/tools/code_line_budget_check](https://marketplace.ostrojs.com/tools/code_line_budget_check)
- **Repository:** [https://github.com/OstroCowork/code_line_budget_check](https://github.com/OstroCowork/code_line_budget_check)
- **Issues:** [https://github.com/OstroCowork/code_line_budget_check/issues](https://github.com/OstroCowork/code_line_budget_check/issues)

---

Copyright © 2026 Amar Kumar Singh (OstroJS / Ostro Cowork) — Apache-2.0
