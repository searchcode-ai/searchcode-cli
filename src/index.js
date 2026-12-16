#!/usr/bin/env node
// GENERATED from the searchcode.ai customer API contract. Do not edit by hand.
// searchcode.ai command-line client.

import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Api, ApiError, configFromEnv, creditsFor, hintFor, minTierFor } from '@searchcode/core';
import { COMMANDS } from './commands.js';

const kebab = (name) => name.replace(/_/g, '-').replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') { flags.help = true; continue; }
    if (arg === '--json') { flags.json = true; continue; }
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) flags[key] = true;
      else { flags[key] = next; i++; }
      continue;
    }
    positional.push(arg);
  }
  return { positional, flags };
}

function usage() {
  const lines = [
    'searchcode — search the source code of the public web',
    '',
    'Usage: searchcode <command> [arguments] [--flags]',
    '',
    'Commands:',
  ];
  const width = Math.max(...COMMANDS.map((c) => c.name.length));
  for (const command of COMMANDS) {
    const cost = `${command.credits} cr`;
    lines.push(`  ${command.name.padEnd(width)}  ${command.summary} (${cost}, ${command.minTier}+)`);
  }
  lines.push(
    '',
    'Global flags:',
    '  --json        print the raw API response',
    '  --key <key>   override SEARCHCODE_API_KEY',
    '  --help        show this help, or help for a command',
    '',
    'Environment:',
    '  SEARCHCODE_API_KEY   your API key (required)',
    '  SEARCHCODE_API_URL   gateway base URL (default https://searchcode.ai)',
    '',
    'Docs: https://searchcode.ai/docs/',
  );
  return lines.join('\n');
}

function commandHelp(command) {
  const lines = [`searchcode ${command.name} — ${command.summary}`, ''];
  lines.push(`Costs ${command.cost}. Requires the ${command.minTier} plan or above.`);
  lines.push('');
  if (command.positional.length) {
    lines.push('Arguments:');
    for (const param of command.positional) {
      lines.push(`  <${param.name}>  ${param.description}`);
    }
    lines.push('');
  }
  if (command.flags.length) {
    lines.push('Flags:');
    const width = Math.max(...command.flags.map((f) => f.name.length));
    for (const flag of command.flags) {
      const req = flag.required ? ' (required)' : '';
      lines.push(`  --${flag.name.padEnd(width)}  ${flag.description}${req}`);
    }
    lines.push('');
  }
  if (command.example) lines.push('Example:', `  ${command.example}`, '');
  return lines.join('\n');
}

/** Render a response as readable text; --json prints the raw payload instead. */
function render(payload) {
  // A count response carries no rows, just the number. Render the sentence, not the JSON.
  if (typeof payload.sites === 'number') {
    const what = payload.signal ? ` use ${payload.signal}` : '';
    return `${payload.sites.toLocaleString('en-US')} sites${what}`;
  }
  // The API names its row array after the thing it returns: "sites" for a technology query,
  // "domains" for the domain index, "results" for a search, and so on. scripts/smoke-public-
  // clients.mjs asserts against the live API that every key a command can return is listed here,
  // because an unlisted key silently degrades this command to raw JSON.
  const rows = payload.sites ?? payload.domains ?? payload.results ?? payload.rows
    ?? payload.products ?? payload.shops ?? payload.hits ?? payload.items
    ?? payload.places ?? payload.candidates ?? payload.predictions;
  if (!Array.isArray(rows)) return JSON.stringify(payload, null, 2);
  // A search page with more rows names the command that reads the next one.
  const more = payload.has_more && payload.cursor && payload.search_id
    ? `more: searchcode results ${payload.search_id} --cursor ${payload.cursor}`
    : '';
  if (rows.length === 0) return more ? `No results on this page.\n${more}` : 'No results.';
  const out = [];
  // Likewise the count: "total_sites" for a technology query, "total" for the domain index.
  const total = payload.total_sites ?? payload.total ?? payload.sites;
  if (typeof total === 'number') {
    const approx = payload.total_is_exact === false ? 'about ' : '';
    out.push(`${approx}${total.toLocaleString('en-US')} total`, '');
  }
  for (const row of rows) {
    if (typeof row === 'string') { out.push(row); continue; }
    const primary = row.reg_domain ?? row.domain ?? row.name ?? row.host ?? row.title ?? '';
    const rest = Object.entries(row)
      .filter(([k, v]) => !['reg_domain', 'domain', 'name', 'host', 'title'].includes(k) && typeof v !== 'object')
      .map(([k, v]) => `${k}=${v}`)
      .join('  ');
    out.push(primary ? `${primary}  ${rest}` : rest);
  }
  if (more) out.push('', more);
  if (payload._creditsRemaining !== undefined) {
    // Enterprise keys are uncapped and report a u64 sentinel rather than a balance.
    const unlimited = payload._creditsRemaining > Number.MAX_SAFE_INTEGER;
    out.push('', unlimited
      ? 'credits remaining: unlimited'
      : `credits remaining: ${payload._creditsRemaining.toLocaleString('en-US')}`);
  }
  return out.join('\n');
}

export async function main(argv = process.argv.slice(2)) {
  const { positional, flags } = parseArgs(argv);
  const name = positional.shift();

  if (!name || (flags.help && !name)) { console.log(usage()); return 0; }

  const command = COMMANDS.find((c) => c.name === name);
  if (!command) {
    console.error(`unknown command: ${name}`);
    console.error('run "searchcode --help" for the command list');
    return 2;
  }
  if (flags.help) { console.log(commandHelp(command)); return 0; }

  const cfg = configFromEnv();
  if (typeof flags.key === 'string') cfg.apiKey = flags.key;
  if (!cfg.apiKey) {
    console.error('no API key: set SEARCHCODE_API_KEY or pass --key');
    console.error('get one at https://searchcode.ai/');
    return 2;
  }

  const params = {};
  command.positional.forEach((param, index) => {
    if (positional[index] !== undefined) params[param.name] = positional[index];
  });
  for (const flag of command.flags) {
    // Flags take the parameter name or its kebab-case form (--textQuery or --text-query).
    const value = flags[flag.name] ?? flags[kebab(flag.name)];
    if (value !== undefined) params[flag.name] = value;
  }
  const missing = command.required.filter((n) => params[n] === undefined);
  if (missing.length) {
    console.error(`missing required: ${missing.join(', ')}`);
    console.error(`run "searchcode ${command.name} --help"`);
    return 2;
  }

  try {
    const payload = await Api[command.operation](cfg, params);
    console.log(flags.json ? JSON.stringify(payload, null, 2) : render(payload));
    return 0;
  } catch (error) {
    if (error instanceof ApiError) {
      const hint = hintFor(error.code);
      console.error(`error ${error.status} ${error.code}: ${error.message}${hint ? ` (${hint})` : ''}`);
      return 1;
    }
    console.error(`error: ${error.message || error}`);
    return 1;
  }
}

/**
 * True when this module is the process entrypoint. npm installs a bin as a symlink, so
 * process.argv[1] is the link while import.meta.url is the real file; comparing them directly
 * never matches through an install and the command exits silently. realpath both sides.
 */
function isEntrypoint(moduleUrl) {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return realpathSync(fileURLToPath(moduleUrl)) === realpathSync(entry);
  } catch {
    return false;
  }
}

if (isEntrypoint(import.meta.url)) {
  main().then((code) => { process.exitCode = code; });
}
