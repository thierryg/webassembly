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
- the lab sources under `web/` and the native-port recipes under `other/`, with
  comments translated to English.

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
| `web/` | Lab code — Hello World, calling WASM from JS, arrays & linear memory |
| `other/` | Native-port recipes — ImageMagick, TensorFlow Lite, VLC |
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

Each lab needs **Emscripten** (`emcc`):

```sh
sudo apt install emscripten        # Linux (Ubuntu 22.04+)
# or: brew install emscripten      # macOS
```

Then, in any lab directory:

```sh
make run        # build with emcc and serve on http://localhost:8080/
```

See the deck's **Hands-on labs** section for a walkthrough of each example.

## Credits and license

- Original presentation © **Thierry GAYET**, **LinuX Maine** association
  (<https://linuxmaine.org/>).
- Licensed under a **Creative Commons Attribution-ShareAlike 3.0 Unported
  License** (CC BY-SA 3.0): <https://creativecommons.org/licenses/by-sa/3.0/>.
  The original talk makes use of the works of **Mateus Machado Luna**.
- The illustrations under `slides/images/raw/` were extracted from the original
  talk; review these rights before any public redistribution.
