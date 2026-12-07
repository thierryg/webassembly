// AssemblyScript: a strict subset of TypeScript that compiles directly to
// WebAssembly (via Binaryen — see the deck, section IV). You write TypeScript,
// `asc` emits a .wasm. Note the WASM value types (i32) instead of `number`.

export function sum(a: i32, b: i32): i32 {
  return a + b;
}

export function greet(): string {
  return "Hello LinuX Maine — from AssemblyScript, compiled to WebAssembly";
}
