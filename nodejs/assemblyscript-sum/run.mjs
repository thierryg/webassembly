// Load the AssemblyScript-compiled module and call its exports from Node.
//
// `asc ... --bindings esm` generates build/index.js, an ES-module wrapper that
// instantiates build/index.wasm and marshals values (including the string
// returned by greet()) across the WASM boundary for you.
import { sum, greet } from "./build/index.js";

console.log(greet());
for (const [a, b] of [[2, 3], [40, 2], [100, 23]]) {
  console.log(`  sum(${a}, ${b}) = ${sum(a, b)}`);
}
