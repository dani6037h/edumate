import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const children = [];
let shuttingDown = false;

function stopAll(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) if (!child.killed) child.kill();
  setTimeout(() => process.exit(code), 150).unref();
}

function start(label, args) {
  const child = spawn(process.execPath, args, { cwd: root, stdio: 'inherit', env: process.env });
  children.push(child);
  child.on('error', (error) => {
    console.error(`${label} could not start: ${error.message}`);
    stopAll(1);
  });
  child.on('exit', (code) => {
    if (!shuttingDown && code !== 0) {
      console.error(`${label} exited with code ${code ?? 'unknown'}`);
      stopAll(code || 1);
    }
  });
}

start('API server', ['server.mjs']);
start('Vite', ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5173']);

process.on('SIGINT', () => stopAll(0));
process.on('SIGTERM', () => stopAll(0));
