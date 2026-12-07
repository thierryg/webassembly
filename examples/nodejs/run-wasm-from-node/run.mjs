// Run a WebAssembly module from Node.js — Node as a WASM *host*.
//
// Node ships the standard `WebAssembly` API (no browser, no emcc glue needed).
// Here we load a raw core module (sum.wasm, built from sum.wat by wat2wasm) and
// call its exported function like any JS function.
import { readFile } from "node:fs/promises";

const bytes = await readFile(new URL("./sum.wasm", import.meta.url));
const { instance } = await WebAssembly.instantiate(bytes, {/* no imports */});
const { sum } = instance.exports;

console.log("Hello LinuX Maine — WASM module loaded in Node.js");
for (const [a, b] of [[2, 3], [40, 2], [100, 23]]) {
  console.log(`  sum(${a}, ${b}) = ${sum(a, b)}`);
}
