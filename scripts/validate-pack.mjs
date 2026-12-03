import fs from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';

// The published schema is the sole source of structural rules for both versions.
// No coercion, defaults or property removal: validation never changes a pack.
const schema = JSON.parse(fs.readFileSync(new URL('../schema/daily-import-v1.schema.json', import.meta.url), 'utf8'));
const ajv = new Ajv2020({allErrors: true, strict: true});
const validate = ajv.compile(schema);

export function validatePackStructure(pack, fail = message => { throw new Error(message); }) {
  if (!validate(pack)) fail('Schema validation failed: ' + ajv.errorsText(validate.errors, {dataVar: 'pack', separator: '; '}));
}
