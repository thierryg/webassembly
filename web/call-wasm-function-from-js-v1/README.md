# Lab 2 (v1) — Call a WASM function from JavaScript

Export a C function (`sum`) with `EMSCRIPTEN_KEEPALIVE` and call it from
JavaScript once the module has loaded.

```sh
make            # compile sum.c and serve on :8080
# open http://localhost:8080/index.html and watch the console
```
Requires Emscripten. See the deck, section III.
