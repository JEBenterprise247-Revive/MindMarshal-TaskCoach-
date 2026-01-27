export function createId(prefix: string = 'id') {
  // Not cryptographic; good enough for offline local ids.
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

