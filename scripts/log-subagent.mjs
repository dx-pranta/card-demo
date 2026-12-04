import { appendFileSync, mkdirSync } from 'node:fs';
import { stdin } from 'node:process';

let input = '';
for await (const chunk of stdin) input += chunk;
const event = JSON.parse(input);
mkdirSync('.demo', { recursive: true });
appendFileSync('.demo/agent-events.jsonl', JSON.stringify({
  event: 'SubagentStop',
  role: String(event.agent_type ?? 'unknown'),
  time: new Date().toISOString(),
}) + '\n');
console.log('{}');
