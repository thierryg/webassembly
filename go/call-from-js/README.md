# Go lab 2 — call a Go function from JavaScript

The Go counterpart of `web/call-wasm-function-from-js-v1` (`sum.c`). Where
Emscripten uses `EMSCRIPTEN_KEEPALIVE` + `Module.ccall`, Go uses the
`syscall/js` package to publish a function on the JavaScript global scope.

```sh
make            # GOOS=js GOARCH=wasm go build, then serve on :8080
# open http://localhost:8080/index.html, enter two numbers, click "Compute in WASM"
```

Key points, contrasted with the C/Emscripten version:

| | C / Emscripten | Go |
|---|---|---|
| Export | `EMSCRIPTEN_KEEPALIVE int sum(...)` | `js.Global().Set("goSum", js.FuncOf(sum))` |
| Call from JS | `Module.ccall('sum','number',['number','number'],[a,b])` | `goSum(a, b)` |
| Keep module alive | automatic | `select {}` (blocks `main` forever) |
| Callback signature | native C | `func(this js.Value, args []js.Value) any` |

Requires the Go toolchain (`go`). The `Makefile` copies the Go runtime shim
`wasm_exec.js` next to the page. Covered in the deck, section III.

> **TinyGo alternative (WASI, smaller output).** For a tiny module usable
> outside the browser, build the same source with
> `tinygo build -o main.wasm -target=wasi .` and run it with a WASI runtime
> (`wasmtime main.wasm`). TinyGo is a separate toolchain
> (<https://tinygo.org/>).
