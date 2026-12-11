import { mkdir, rename } from 'node:fs/promises';

// Publish the generated zh.html as a directory index for the /zh/ URL.
const output = new URL('../dist/client/', import.meta.url);
await mkdir(new URL('zh/', output), { recursive: true });
await rename(new URL('zh.html', output), new URL('zh/index.html', output));
