import type { LifecycleState } from '@aegis/schemas';

const transitions: Record<LifecycleState, LifecycleState[]> = {
  created: ['classified', 'mapped'],
  classified: ['mapped'],
  mapped: ['planned'],
  planned: ['gated'],
  gated: ['executing', 'blocked'],
  executing: ['verifying', 'failed', 'rolled_back'],
  verifying: ['reviewing', 'partial', 'failed', 'rolled_back'],
  reviewing: ['succeeded', 'partial', 'blocked', 'failed'],
  succeeded: [],
  partial: [],
  failed: [],
  rolled_back: [],
  blocked: []
};

export function canTransition(from: LifecycleState, to: LifecycleState): boolean {
  return transitions[from].includes(to);
}