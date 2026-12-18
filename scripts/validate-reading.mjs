// Shared semantic checks for import packs and already imported article metadata.
export function validateReading(reading, fail = message => { throw new Error(message); }) {
  if (!reading || !Array.isArray(reading.lumen) || !Array.isArray(reading.umbra)) fail('reading requires lumen and umbra arrays');
  const ids = new Set();
  for (const p of reading.lumen) {
    if (!p || typeof p.id !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(p.id) || typeof p.text !== 'string' || !p.text.trim()) fail('invalid Lumen paragraph');
    if (ids.has(p.id) || p.extension !== undefined) fail('Lumen IDs must be unique core paragraphs');
    ids.add(p.id);
  }
  if (!ids.size) fail('at least one core paragraph is required');
  const umbraIds = new Set(), core = [];
  for (const p of reading.umbra) {
    if (!p || typeof p.id !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(p.id) || typeof p.text !== 'string' || !p.text.trim()) fail('invalid Umbra paragraph');
    if (umbraIds.has(p.id)) fail('duplicate Umbra paragraph ID');
    umbraIds.add(p.id);
    if (p.extension !== undefined && typeof p.extension !== 'boolean') fail('extension must be boolean');
    if (p.extension === true) {
      if (ids.has(p.id)) fail('extension cannot reuse a core paragraph ID');
    } else core.push(p.id);
  }
  if (JSON.stringify(core) !== JSON.stringify([...ids])) fail('core paragraph IDs and order must match between Lumen and Umbra');
  return new Set([...ids, ...umbraIds]);
}
