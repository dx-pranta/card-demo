# Codex configuration and hooks

Applies to `.codex/config.toml`, `.codex/hooks.json`, `.codex/rules/**`, and hook files under `scripts/`.

- Keep testing inputs synthetic. A hook can inspect tool arguments and return a decision. Keep raw arguments, file contents and credentials out of diagnostics and logs.
- Test the secret guard with `npm test -- scripts/guard-sensitive-files.test.mjs`. Keep the existing metadata-only `SubagentStop` logger when editing hook configuration.
- The secret guard checks literal protected paths in Bash and apply_patch requests. It permits the documented synthetic environment templates. Keep actual credentials out of the checkout and inaccessible to the agent process.
- Use `/hooks` in the Codex CLI to review and trust the project hooks before relying on them. For a live check, use a disposable checkout containing only synthetic test data and compare a protected path with an environment template. Record direct handler tests and live Codex hook dispatch separately.
- Use the path map in `AGENTS.md` for file-specific guidance. Native Codex `.rules` files control command execution policy. They do not load Markdown instructions when a file is read.
- Test command policy without executing its target command. For example, run `codex execpolicy check --rules .codex/rules/demo.rules -- git push --force origin main`. The rule matches the command prefix shown.
