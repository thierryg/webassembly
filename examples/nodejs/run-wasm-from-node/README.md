# Node.js lab 1 — run a WASM module from Node (host side)

WebAssembly is not only a browser technology: **Node.js is a WASM host**. It
ships the standard `WebAssembly` API, so it loads and runs modules with no
browser and no Emscripten glue.

```sh
make            # wat2wasm sum.wat -> sum.wasm, then: node run.mjs
```

Expected output:

```
Hello LinuX Maine — WASM module loaded in Node.js
  sum(2, 3) = 5
  sum(40, 2) = 42
  sum(100, 23) = 123
```

The module here is `sum.wat` — **raw WebAssembly text**, the common denominator
every runtime understands — compiled to `sum.wasm` by `wat2wasm` (from
[WABT](https://github.com/WebAssembly/wabt)). `run.mjs` reads the bytes and calls
`WebAssembly.instantiate`.

> **Running WASI modules in Node.** For server-side modules that need files,
> args or stdout (e.g. the Rust `wasm32-wasi` lab, or anything built by
> `wasm32-wasi`/TinyGo), Node has a built-in WASI runner:
>
> ```js
> import { readFile } from "node:fs/promises";
> import { WASI } from "node:wasi";
> const wasi = new WASI({ version: "preview1" });
> const wasm = await WebAssembly.compile(await readFile("./app.wasm"));
> const instance = await WebAssembly.instantiate(wasm, wasi.getImportObject());
> wasi.start(instance);
> ```
>
> (Run Node with `--experimental-wasi-preview1` on older releases.)

This lab is **build-verified** in this repo (Node + WABT are enough; no network).
