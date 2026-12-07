# III. Hands-on labs

## Labs — the Git repository {.dense}

All three labs live in this repository, under `examples/web/`:

```text
web/
├── helloworld/                    # Lab 1 — compile C to WASM, run in a browser
├── call-wasm-function-from-js-v1/ # Lab 2a — call a WASM function from JS (console)
├── call-wasm-function-from-js-v2/ # Lab 2b — same, driven from an HTML form
└── array-and-tab/                 # Lab 3 — share a pixel buffer with linear memory
```

Each lab ships a **Makefile** with the same targets: `check` (is `emcc` on the
`PATH`?), `clean`, `build`, and `run` (build, then serve on
<http://localhost:8080/>).

## Installing the compiler {.dense}

Every lab compiles C to WebAssembly with **Emscripten** (`emcc`).

```sh
# Linux — Ubuntu 22.04+ (pulls in lld and llvm)
sudo apt install emscripten

# macOS — Homebrew
brew install emscripten

# Windows — WSL (use the Linux package) or Chocolatey for a native install
```

::: credit
Other systems / other install methods: <https://emscripten.org/docs/getting_started/downloads.html>
:::

## Lab 1 — Hello World · goal {.dense}

Compile a classic C **"Hello world"** to WebAssembly and run it in the browser —
just to get the toolchain working end to end.

```c
// hello.c
#include <stdio.h>

int main() {
    puts("Hello LinuX Maine");
    return 0;
}
```

## Lab 1 — compiling {.dense}

```sh
# Simple build: produces index.html + index.js + index.wasm
emcc hello.c -o index.html

# Single-file build: everything inlined into one .html
emcc -sSINGLE_FILE hello.c -o index.simplefile.html
```

`emcc` emits a **trio**: the `.wasm` binary, a `.js` glue file that loads and
instantiates it, and an `.html` page that wires the two together.

## Lab 1 — the creation tree {.dense}

![](diagrams/e-creation-tree.svg)

One command, `emcc hello.c -o index.html`, produces three files from the single
C source.

## Lab 1 — how the files fit together {.dense}

![](diagrams/e-file-composition.svg)

The browser loads **`index.html`**, which pulls in the **`index.js`** glue; the
glue fetches and instantiates **`index.wasm`**. That is why the folder must be
served over HTTP — the `.wasm` is fetched, not read from disk.

## Lab 1 — running in the browser {.dense}

## Lab 1 — the CORS problem {.dense}

Open `index.html` straight from disk and nothing runs — the console shows:

```text
Cross-Origin Request Blocked: the Same Origin Policy disallows reading
file:///.../index.wasm. (Reason: CORS request not http).
warning: Loading from a file URI is not supported in most browsers.
```

`index.js` must *fetch* `index.wasm`, but a browser will not read local files
that way, for security reasons. Serve the folder over HTTP instead:

```sh
cd examples/web/helloworld/ && python3 -m http.server 8080   # or: make run
```

## Lab 1 — the single-file option {.dense}

One compile option avoids running an HTTP server altogether — **`-sSINGLE_FILE`**
bundles the glue and the `.wasm` into a single HTML file, which runs even when
opened directly from disk:

```sh
emcc -sSINGLE_FILE hello.c -o index.simplefile.html
```

Much more convenient for a quick demo.

## Lab 1 — Hello World in the browser {.shot}

![](images/raw/p081.jpg)

## Lab 2 — call a WASM function from JavaScript · goal {.dense}

Display the result of a `sum` function **written in C**, compiled to WASM, and
called from JavaScript. The pattern: an HTML + JS front end, with the computation
in a WASM module.

```c
// sum.c
#include <emscripten.h>

EMSCRIPTEN_KEEPALIVE int sum(int a, int b) {
    return a + b;
}
```

`EMSCRIPTEN_KEEPALIVE` stops the optimizer from stripping a function that is only
called from JavaScript, and keeps it exported.

## Lab 2a — building and calling from the console {.dense}

```sh
# Single file, exporting the ccall runtime helper
emcc -g -sSINGLE_FILE -s"EXPORTED_RUNTIME_METHODS=['ccall']" sum.c -o sum.wasm.js
```

```js
// script.js — run once the module is ready
Module.onRuntimeInitialized = function () {
    const numA = 32, numB = 10;
    const result = Module.ccall(
        "sum",                  // name of the WASM function to call
        "number",               // return type
        ["number", "number"],   // parameter types
        [numA, numB],           // the arguments
    );
    console.log(`${numA} + ${numB} = ${result}`);   // 32 + 10 = 42
};
```

## Lab 2b — driving it from an HTML form {.dense}

```html
<input type="number" id="num-a" /> +
<input type="number" id="num-b" />
<button id="sum">=</button>
<input type="number" id="result" disabled />
<script src="sum.wasm.js"></script>
<script src="script.js"></script>
```

```js
function onSumButtonClicked() {
    const a = parseInt(document.getElementById("num-a").value, 10);
    const b = parseInt(document.getElementById("num-b").value, 10);
    document.getElementById("result").value =
        Module.ccall("sum", "number", ["number", "number"], [a, b]);
}
window.onload = () =>
    document.getElementById("sum").addEventListener("click", onSumButtonClicked);
```

The form reads two numbers, calls the WASM `sum` on each click, and shows the
result — the heavy lifting stays in the compiled module.

## Lab 2 — running in the browser {.shot}

![](images/raw/p091.jpg)

::: center
The HTML form on the left; each `=` click runs the C `sum` compiled to WebAssembly.
:::

## Lab 3 — arrays and linear memory · goal {.dense}

A real image filter: a **brightness threshold** that turns a photo black-and-white
on an HTML `<canvas>`, driven by a slider. This is where WebAssembly earns its
keep — pixel-level work over a shared buffer, at near-native speed.

The C side exposes three functions: allocate a buffer, run the filter, free it.

```c
// threshold.c (exports)
EMSCRIPTEN_KEEPALIVE uint8_t* allocBuffer(int size);
EMSCRIPTEN_KEEPALIVE void     freeBuffer(uint8_t* buffer);
EMSCRIPTEN_KEEPALIVE void     threshold(uint8_t* pixels, int w, int h, int threshold);
```

## Lab 3 — the filter in C {.dense}

```c
void threshold(uint8_t* pixels, int width, int height, int threshold) {
    // Canvas image data has 4 channels (R, G, B, A): length = width × height × 4
    int array_length = width * height * 4;

    // step by 4: iterate over pixels, not channels
    for (int i = 0; i < array_length; i += 4) {
        int r = pixels[i], g = pixels[i+1], b = pixels[i+2];
        int brightness = 0.299 * r + 0.587 * g + 0.114 * b;   // luma (ITU-R)

        // below the threshold -> black, otherwise -> white
        uint8_t v = (brightness < threshold) ? 0 : 255;
        pixels[i] = pixels[i+1] = pixels[i+2] = v;             // alpha left as-is
    }
}
```

## Lab 3 — sharing memory with JavaScript {.dense}

The pixels are copied into the module's **linear memory** (`Module.HEAP8`), the
WASM function runs in place, then the result is copied back to the canvas.

```js
const API = {
    allocBuffer: Module.cwrap("allocBuffer", "number", ["number"]),
    freeBuffer:  Module.cwrap("freeBuffer",  "",       ["number"]),
    threshold:   Module.cwrap("threshold",   "",       ["number","number","number","number"]),
};

const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
const ptr  = API.allocBuffer(data.data.length);   // offset into WASM heap
Module.HEAP8.set(data.data, ptr);                 // JS -> WASM linear memory
API.threshold(ptr, data.width, data.height, 127);
data.data.set(new Uint8Array(Module.HEAP8.buffer, ptr, data.data.length)); // back
ctx.putImageData(data, 0, 0);
API.freeBuffer(ptr);                              // always free
```

## Lab 3 — build and run {.dense}

```sh
emcc -g -sSINGLE_FILE -s"EXPORTED_RUNTIME_METHODS=['cwrap']" \
     threshold.c -o threshold.wasm.js
make run     # serves on http://localhost:8080/
```

A pointer returned to JavaScript is just a **number** — an offset into
`Module.HEAP8`, the module's linear memory. That shared array is the whole bridge.

## Lab 3 — the threshold filter in the browser {.shot}

![](images/raw/p099.jpg)

::: center
Drag the slider to change the brightness threshold; the C filter reprocesses the
canvas pixels live.
:::

## Beyond C: the same labs in other languages {.dense}

C/Emscripten is only one on-ramp. WebAssembly is a **portable target** for many
languages, and a **portable module** that many hosts can run. The repository
mirrors the labs above across the ecosystem (one `make`-driven directory each):

::: columns
::: column
### Compile *to* WASM
- **Rust** — `rustc` + `wasm-bindgen`/`wasm-pack` (browser) or `wasm32-wasi`
  (standalone). → `examples/rust/`
- **Go** — standard toolchain, `GOOS=js GOARCH=wasm` + `wasm_exec.js`; **TinyGo**
  for small modules and WASI. → `examples/go/`
- **AssemblyScript** — a TypeScript subset compiled by `asc` (Binaryen). → `examples/nodejs/assemblyscript-sum/`
:::
::: column
### Run WASM as a *host*
- **Node.js** — ships the `WebAssembly` API and a `node:wasi` runner. → `examples/nodejs/run-wasm-from-node/`
- **Python** — the `wasmtime` (or `wasmer`) package loads and calls modules;
  **Pyodide** runs CPython itself in the browser. → `examples/python/run-wasm-from-python/`
:::
:::

::: tip
The boundary crossing is the same idea everywhere — export a function, call it
with plain values — only the glue differs: `EMSCRIPTEN_KEEPALIVE`/`ccall` (C),
`#[wasm_bindgen]` (Rust), `syscall/js` (Go), ESM bindings (AssemblyScript).
:::
