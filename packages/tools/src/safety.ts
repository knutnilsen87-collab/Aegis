const ALLOWED = [
  'echo',
  'npm',
  'pnpm',
  'node'
];

export function isCommandAllowed(cmd: string): boolean {
  return ALLOWED.some(a => cmd.startsWith(a));
}