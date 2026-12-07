# Go lab 1 — Hello World (browser)

The Go counterpart of `web/helloworld`: a Go `main()` compiled to WebAssembly
with the **standard Go toolchain** and run in the browser.

```sh
make            # GOOS=js GOARCH=wasm go build -o main.wasm, then serve on :8080
# open http://localhost:8080/index.html
```

Unlike C/Emscripten, Go does **not** emit the HTML/JS glue for you. Two pieces
are needed at run time:

- `main.wasm` — the compiled module (`GOOS=js GOARCH=wasm go build`);
- `wasm_exec.js` — the Go runtime shim that ships with every Go install
  (`$(go env GOROOT)/misc/wasm/wasm_exec.js`, or `.../lib/wasm/` on Go ≥ 1.24).
  The `Makefile` copies it next to `index.html`.

`index.html` instantiates the module with `new Go()` + `WebAssembly.instantiateStreaming`.

> **Note on size.** The standard Go runtime is bundled into every module, so
> even this "hello world" is a few MB. For small modules and for WASI, use
> **TinyGo** instead (see `../call-from-js` and the deck, section III).

Requires the Go toolchain (`go`). Covered in the deck, section III (Hands-on labs).
