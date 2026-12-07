# WebAssembly — a technical introduction

The LinuX Maine session on **WebAssembly (WASM)** (Le Mans, October 25, 2025),
**translated into US technical English**, reviewed, and **enriched with diagrams**:
a slide deck written in Markdown, a script that builds it into a 16:9 PDF, the
illustrations extracted from the original talk, and the hands-on lab code.

What was added to the original:

- every slide **translated into US technical English**;
- **Graphviz diagrams** rendered at build time — the compilation pipeline, the
  Emscripten toolchain, the Hello-World creation tree and the three-file layout;
- consolidated **glossary** and **references** sections;
- the lab sources under `examples/web/` and the native-port recipes under `examples/other/`, with
  comments translated to English;
- **cross-language labs** mirroring the C/Emscripten ones — the same examples in
  **Rust**, **Go**, **AssemblyScript**, and as **Node.js / Python** hosts — so
  you can compare toolchains (`examples/rust/`, `examples/go/`, `examples/nodejs/`, `examples/python/`).

## Contents

| Path | What it is |
|---|---|
| `slides/webassembly-slides.md` | **Source** of the deck (pandoc Markdown) |
| `slides/webassembly-slides.pdf` | Built deck (16:9) |
| `slides/parts/` | The deck split into sections (assembled into the source above) |
| `slides/build-slides.sh` | Markdown → HTML → PDF build script (pandoc + Chrome) |
| `slides/theme.css` | Slide layout and styles |
| `slides/images/raw/` | Illustrations extracted from the original PDF |
| `slides/diagrams/*.dot` | Graphviz diagrams, rendered to SVG at build time |
| `examples/web/` | Lab code (**C / Emscripten**) — Hello World, calling WASM from JS, arrays & linear memory |
| `examples/rust/` | **Rust** labs — Hello World (WASI), calling a Rust function from JS (wasm-bindgen) |
| `examples/go/` | **Go** labs — Hello World (browser), calling a Go function from JS (`syscall/js`) |
| `examples/nodejs/` | **Node.js** labs — running a module (Node as host), and **AssemblyScript** (write WASM in a TS-like language) |
| `examples/python/` | **Python** lab — running a module from Python (`wasmtime`), plus a Pyodide note |
| `examples/other/` | Native-port recipes — ImageMagick, TensorFlow Lite, VLC |
| `fr/` | The original French deck (PDF), kept for reference |

## Outline

1. **Introduction** — what WebAssembly is, history, the stack, how it works
2. **Emscripten and runtimes** — the C/C++ → WASM toolchain, Wasmer, Wasmtime, WasmEdge, WASI
3. **Hands-on labs** — Hello World, calling WASM from JavaScript, arrays & linear memory
4. **Tools** — Binaryen (`wasm-opt`), WasmFiddle
5. **WebAssembly and the Linux kernel** — WasmLinux, LKL, Cervus
6. **Projects** — what can be compiled to WebAssembly
7. **Glossary**
8. **References**

## Building the slides

Requirements: `pandoc` (≥ 2.9), `graphviz` (`dot`), `fonts-dejavu`, and Google
Chrome / Chromium.

```sh
sudo apt install pandoc graphviz fonts-dejavu chromium   # Debian/Ubuntu
make                 # -> slides/webassembly-slides.pdf
```

`make` runs `slides/build-slides.sh`, which renders the Graphviz diagrams, builds
the PDF, and reports every slide whose content does not fit the page. Slide syntax
(`## Title {.dense}`, `::: columns`, `::: tip`, …) is documented at the top of
`slides/build-slides.sh`.

## Running the labs

The same two examples — a "hello world" and "call a function across the WASM
boundary" — are provided in several languages so you can compare toolchains.
Each lab directory has its own `Makefile` (`make check | build | run | clean`)
and `README.md`.

| Dir | Language | Toolchain needed | Build-verified here |
|---|---|---|---|
| `examples/web/` | C / C++ | Emscripten (`emcc`) | — (emcc absent) |
| `examples/rust/` | Rust | `rustup` + `wasm-pack` | — (rustup absent) |
| `examples/go/` | Go | `go` (std toolchain) | **yes** (`go build` + `go vet`) |
| `examples/nodejs/run-wasm-from-node/` | — (host) | Node.js + WABT (`wat2wasm`) | **yes** (runs end-to-end) |
| `examples/nodejs/assemblyscript-sum/` | AssemblyScript | `npm i assemblyscript` | — (no network) |
| `examples/python/run-wasm-from-python/` | — (host) | `pip install wasmtime` + WABT | module yes, glue convention |

```sh
# examples:
sudo apt install emscripten        # C/Emscripten labs (web/)
rustup target add wasm32-wasi      # Rust labs (rust/)
sudo apt install wabt              # Node/Python host labs (wat2wasm)

cd go/helloworld-js && make run    # e.g. serve the Go lab on http://localhost:8080/
```

The "build-verified" column marks which labs were actually compiled/run while
assembling this repo; the rest follow the official conventions of their
toolchain (and are not self-contained, like the `examples/other/` recipes) because that
toolchain was unavailable on the assembly machine. See the deck's **Hands-on
labs** section for a walkthrough.

## Credits and license

- Original presentation © **Thierry GAYET**, **LinuX Maine** association
  (<https://linuxmaine.org/>).
- Licensed under a **Creative Commons Attribution-ShareAlike 3.0 Unported
  License** (CC BY-SA 3.0): <https://creativecommons.org/licenses/by-sa/3.0/>.
  The original talk makes use of the works of **Mateus Machado Luna**.
- The illustrations under `slides/images/raw/` were extracted from the original
  talk; review these rights before any public redistribution.
