// Inspect tool input only. This hook never opens the referenced files.
const protectedName = /(?<![\w.-])(?:\.env(?:\.[\w.-]+)?|\.envrc|\.npmrc|\.netrc|secrets\.json|credentials\.json|id_rsa|id_ed25519|[\w.-]+\.(?:pem|p12|pfx))(?=$|[^\w.-])/gi;
const protectedDirectory = /(?<![\w.-])\.?secrets[/\\]/i;
const templates = new Set(['.env.example', '.env.sample', '.env.template']);

function deny(reason) {
  const hookSpecificOutput = {
    hookEventName: 'PreToolUse',
    permissionDecision: 'deny',
    permissionDecisionReason: reason,
  };
  process.stdout.write(JSON.stringify({ hookSpecificOutput }) + '\n');
}

let input = '';
for await (const chunk of process.stdin) input += chunk;

try {
  const { tool_name: toolName, tool_input: toolInput } = JSON.parse(input);
  const command = toolInput?.command;

  if (typeof command !== 'string') {
    deny('The secret-file guard could not check this tool request.');
  } else {
    const paths = toolName === 'apply_patch'
      ? Array.from(command.matchAll(/^\*\*\* (?:Add File|Update File|Delete File|Move to): (.+)$/gm), ([, path]) => path).join('\n')
      : command;

    if (
      protectedDirectory.test(paths) ||
      Array.from(paths.matchAll(protectedName)).some(([name]) => !templates.has(name.toLowerCase()))
    ) {
      deny('This tool request references a protected secret path. Use a synthetic fixture or a documented environment template.');
    } else {
      process.stdout.write('{}\n');
    }
  }
} catch {
  deny('The secret-file guard could not check this tool request.');
}
