# Node.js lab 2 — AssemblyScript (write WASM in a TypeScript-like language)

The two Node host labs *run* WASM; this one *produces* it from a JS-family
language. **AssemblyScript** is a strict subset of TypeScript that compiles
straight to WebAssembly with `asc` (built on Binaryen — deck section IV). It is
the natural on-ramp for web developers who want to write WASM without C/Rust/Go.

```sh
make            # npm install assemblyscript, asc assembly/index.ts -> build/index.wasm, then node run.mjs
```

Expected output:

```
Hello LinuX Maine — from AssemblyScript, compiled to WebAssembly
  sum(2, 3) = 5
  sum(40, 2) = 42
  sum(100, 23) = 123
```

Notes:

- Source is `assembly/index.ts`. It looks like TypeScript but uses **WASM value
  types** (`i32`, `i64`, `f32`, `f64`, `usize`) instead of `number`.
- `npm run asbuild` runs `asc ... --bindings esm`, which emits `build/index.wasm`
  **and** `build/index.js` — an ES-module wrapper that instantiates the module
  and marshals values (so `greet()` returns a real JS string). `run.mjs` just
  imports from it. The same `build/index.js` works unchanged in the browser.

| | AssemblyScript | C/Emscripten | Rust | Go |
|---|---|---|---|---|
| Language | TypeScript subset | C/C++ | Rust | Go |
| Compiler | `asc` (Binaryen) | `emcc` | `rustc` + wasm-bindgen | `go` / TinyGo |
| Install | `npm i assemblyscript` | emsdk | rustup | go toolchain |

> **Not build-verified in this repo.** Building needs `npm install assemblyscript`
> (network access), which was unavailable on the assembly machine. The code
> follows the official AssemblyScript conventions and builds as written once the
> dependency is installed — like the non-self-contained recipes under `other/`.
