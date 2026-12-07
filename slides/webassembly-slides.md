---
title: "WebAssembly (WASM)"
subtitle: "A technical introduction: history, the stack, Emscripten, runtimes, hands-on labs, tools and the ecosystem"
author: "Thierry GAYET — LinuX Maine association (linuxmaine.org)"
date: "Training session — October 25, 2025, Le Mans"
---
# I. Introduction to WebAssembly

## Agenda {.dense}

::: columns
::: column
1. **Introduction** — what WebAssembly is, history, the stack, how it works
2. **Emscripten** — the C/C++ → WASM toolchain, runtimes (Wasmer, Wasmtime, WasmEdge)
3. **Hands-on labs** — Hello World, calling WASM from JavaScript, arrays and memory
4. **Tools** — Binaryen, WasmFiddle
:::
::: column
5. **WASM and the Linux kernel** — WasmLinux, LKL, Cervus
6. **Projects** — what can be compiled to WebAssembly
7. **Glossary**
8. **References**
:::
:::

## What is WebAssembly? {.dense}

WebAssembly (**WASM**) is a **portable binary code format** that now ships in all
major browsers — Google Chrome, Microsoft Edge, Mozilla Firefox and Apple Safari.

![](images/raw/p006.jpg)

- A **low-level, assembly-like language** designed for the web, intuitive and
  close to the machine
- **Independent of the system architecture** (ARM, x86, x64, …): you compile
  once and run the bytecode anywhere
- A **compilation target** for higher-level languages — you keep writing C, C++
  or Rust and ship the result to the browser

## History {.dense}

| Date | Milestone |
|---|---|
| **June 2015** | WebAssembly is announced for the first time |
| **March 2016** | Google, Microsoft and Mozilla show a preview of WebAssembly in their browsers |
| **October 2016** | WebAssembly reaches a binary **release candidate** |
| **March 2017** | Starts shipping **by default** in browsers (the MVP) |

::: credit
<http://webassembly.org/> · <https://github.com/WebAssembly> · <https://www.w3.org/community/webassembly/> — WebAssembly became a W3C recommendation in 2019.
:::

## Supported languages {.dense}

| Language | Toolchain |
|---|---|
| **C / C++** | Emscripten |
| **Rust** | native `wasm32` target |
| **Java** | TeaVM, JWebAssembly, Bytecoder |
| **Kotlin** | Kotlin/Native (LLVM backend) |
| **Go** | native `GOOS=js GOARCH=wasm` |
| **FreePascal** | pas2js |
| **.NET, C#, F#** | Blazor |

::: credit
A curated list: <https://github.com/appcypher/awesome-wasm-langs>
:::

## What is WebAssembly for? (1/2) {.dense}

The WebAssembly community group published a list of intended use cases. Note
that **replacing JavaScript in the browser is not the goal**: the common pattern
is an HTML + JavaScript interface with a **WASM library** doing the heavy lifting.
A full application can still be written entirely in WASM — a game with its own
interface, for example.

::: columns
::: column
### In the browser
- Developer tools (editors, debuggers)
- Video and music editing
- Games, including 3D with OpenGL
- Collaborative, decentralized apps
- Augmented reality
- Image recognition
:::
::: column
### Also in the browser
- Vector-graphics applications
- Interactive and educational software
- Scientific visualization and simulation
- A local web server, an OS in the browser
- Cryptography, a database client
:::
:::

## What is WebAssembly for? (2/2) — outside the browser {.dense}

- **Server-side processing** on behalf of an online application
- **Server-side applications** (WASM on the server, like Node.js for JS)
- **Secure native applications on mobile**
- **Replacing DLLs** with WASM modules
- **Devices with no operating system** (embedded, edge)

::: tip
Outside the browser, a standalone runtime (Wasmer, Wasmtime, WasmEdge) executes the `.wasm` module directly — see section II.
:::

## A definition {.dense}

As browsers and client–server technologies grow more sophisticated, our browsers
become increasingly capable platforms. Much of this is due to **WebAssembly**:

- a **low-level programming language**, intuitive and similar to classic
  assembly, designed for web development;
- **independent of the system architecture** (ARM, x86, x64, …), so you can
  build standalone applications in more powerful languages (Rust, C, C++) and
  distribute the **bytecode** to run it freely;
- a change from the **payload limitations of JavaScript**.

## Web browser support {.shot}

![](images/raw/p015.jpg)

::: center
WebAssembly is supported across all current major browsers (caniuse.com).
:::

## The WASM stack {.dense}

::: columns
::: column
![](images/raw/p017.jpg)
:::
::: column
- A **WASM module** is the compiled binary unit
- A **WASM runtime** loads and executes it
- **WASI** (WebAssembly System Interface) is the standard API that lets a module
  talk to the **host** outside the browser (files, clocks, sockets) in a
  capability-secure way
:::
:::

## Binary vs. assembly {.dense}

::: columns
::: column
![](images/raw/p019.jpg)
:::
::: column
- WebAssembly is distributed as a compact **binary format**, but it also has an
  equivalent **human-readable text format** (WAT)
- Each binary opcode maps to a textual instruction — you can read, write and
  **debug** at this level
- It is a new low-level language in the spirit of an assembly language
:::
:::

## An AST-based binary format {.dense}

- **AST** = Abstract Syntax Tree. In a compiler, the AST keeps **source-location
  and type information**
- WebAssembly is essentially compiled to a **binary AST** from languages such as
  C, C++ or Haskell
- This compact representation is designed to offer **near-native performance**,
  cut parse time, and support large applications on the web
- It is produced at compile time, when the source AST is turned into optimized
  binary instructions — a notable change from JavaScript's payload limitations

## Advantages {.dense}

- The power comes from being able to **use other languages** to compile a binary
  that the browser can run
- In WASM you can **write and debug in a readable text format** (WAT)
- It is a new low-level language, in the spirit of an assembly language, but
  portable across architectures

## …but doesn't asm.js already do this? {.dense}

- **asm.js** is a low-level **subset of JavaScript**. It allows near-direct
  access to memory, but it is still **parsed as JavaScript**
- That parsing is an **overhead** on the payload
- **WebAssembly bypasses all of this** by using a binary AST directly — no
  JavaScript parse step

## JavaScript bottlenecks {.dense}

- JavaScript has real limits on flexibility (payload size, and more)
- WASM works at the **memory and low level** inside the browser — think
  **threads and SIMD**, expressed directly
- WASM fills the gaps JavaScript leaves in **bit/byte-level control of memory
  registers**
- You simply cannot reach that low level with JavaScript or with popular
  frameworks (React, Angular, Vue, …)

## Other languages run in the browser {.dense}

::: tip
"A user can compile a program written in a high-level language into WebAssembly
and run it in a browser. As a first step, in a minimum viable product, the goal
was to make sure a C/C++ program could be compiled to WebAssembly and run in the
browser."
:::

::: credit
— B. Abhijith Chatra, Senior Software Engineer at Microsoft, co-chair of the WASM community group.
:::

## Browser compilers and in-browser VMs {.dense}

- This lets **other programming languages** be compiled efficiently for the web
- WASM gives you a **binary executable format** to get there
- WebAssembly provides a **secure, sandboxed, in-memory execution environment**;
  it reaches browser features through the **same Web APIs** available to
  JavaScript

## Transpilers {.dense}

A **transpiler** translates one (high-level) language into another. A JavaScript
transpiler such as **pas2js** converts FreePascal to JavaScript.

WebAssembly can play three roles:

- a **transpilation target** for JavaScript (indirectly),
- a **replacement** for JavaScript in compute-heavy paths,
- a **programming target** in its own right.

## Compiling a program {.shot}

![](images/raw/p027.jpg)

::: center
Source code is compiled ahead of time to a compact binary module.
:::

## For comparison: the Java Virtual Machine {.dense}

::: columns
::: column
![](images/raw/p028.jpg)
:::
::: column
- Like the JVM, WebAssembly defines a **portable bytecode** run by a virtual
  machine
- Unlike Java bytecode, WASM is a **compilation target for many languages**, not
  tied to one, and runs **inside the browser's existing JavaScript engine**
:::
:::

## The compilation pipeline {.dense}

![](diagrams/i-wasm-pipeline.svg)

From source language to native code: a toolchain (Emscripten / LLVM) emits a
`.wasm` module, which a browser VM or a standalone runtime then compiles to
native instructions (JIT or AOT).

## WebAssembly: structure {.dense}

- **Source code → bytecode**: the compiler emits a `.wasm` **module**
- A module is made of **sections**: types, functions, tables, **linear memory**,
  globals, imports and exports
- **Linear memory** is a single resizable array of bytes shared with JavaScript
- The module declares what it **imports** from the host and what it **exports**
  for the host to call

## How WebAssembly works {.dense}

![](images/raw/p033.jpg)

Source languages (C, C++, Rust) are compiled to an intermediate representation,
then to the **WASM** binary, which the **browser** (or a runtime) turns into
native **x86 / ARM** code.

## Two conditions for WebAssembly to succeed {.dense}

1. **Browsers must support WebAssembly natively** — done since 2017.
2. **Compilers must produce WebAssembly.** Several already do:

::: columns
::: column
- **LLVM**
- **Emscripten**
- **Binaryen** (written in C++)
:::
::: column
- **ilwasm**
- **Asm2wasm**
:::
:::

## Advantages of WebAssembly {.dense}

- **Wide adoption**: on track to be a standard supported by all major browsers —
  long-term compatibility
- **Performance**: low-level design and very efficient execution — fast, smooth
  web apps
- **No user limitation**: runs in a **sandbox** inside the browser, isolated from
  the host OS — powerful apps with security and no system overhead
- **No new language required**: WASM modules are self-contained and run in any
  modern browser; program in the language of your choice, run on many platforms

## The 3 keys of WebAssembly {.dense}

- **Security** — WASM runs inside the browser's security model: code-origin
  checks, cross-origin access restrictions, permission prompts for hardware
- **Speed** — applications run at **near-native speed**, a real advantage on
  device hardware
- **Open source** — the format is fully open; programmers can inspect execution
  and debug it

## The future of WebAssembly {.dense}

The goal is for WebAssembly to also run **server-side**, the way Node.js runs
JavaScript outside the browser. Emerging uses in entertainment, content creation
and enterprise include:

- **Mobile games and video games** with more capacity to process data and images
- **High-resolution multimedia** generation from video and images
- **Scientific simulators**
- **Video-conferencing** solutions
- Using **Big Data** without server-side work
# II. Emscripten and runtimes

## Emscripten {.dense}

**Emscripten** is a complete open-source toolchain that compiles **C and C++**
(or any LLVM-compatible language) to **WebAssembly**, so native programs can run
in web browsers or in compatible environments such as Node.js.

- It is built on **LLVM**: the source becomes LLVM bytecode, which Emscripten
  then turns into WebAssembly (or asm.js for older browsers)
- A basic build produces a **trio of files**:
  - a `.wasm` binary module,
  - a JavaScript **glue** file (the bridge between C++ and the web),
  - a demo `.html` page to run the code

```sh
emcc hello.c -s WASM=1 -o hello.html   # generates hello.{wasm,js,html}
```

## The Emscripten toolchain {.dense}

![](diagrams/e-emscripten-toolchain.svg)

The source goes through **Clang/LLVM** to bitcode, then **Binaryen** emits the
`.wasm` module together with the `.js` glue and an `.html` demo page.

## Installation {.dense}

Download from <https://emscripten.org/docs/getting_started/downloads.html>, or
clone the SDK from <https://github.com/emscripten-core/emsdk>.

```sh
# Emscripten now uses Python for installation
./emsdk update
./emsdk install latest
./emsdk activate latest
source ./emsdk_env.sh      # enter the compiler environment
```

::: tip
The emsdk bundle ships the **Clang** compiler, **Python**, and the **Node.js**
runtime. If you already have a newer Node.js, remove the `EMSDK_NODE` entry from
your `PATH`.
:::

## Testing the setup {.dense}

```c
#include <stdio.h>
int main() {
    printf("Hello, world!\n");
    return 0;
}
```

```sh
emcc hello.cpp            # compile to WebAssembly + JS glue
node a.out.js            # -> Hello, world!
emcc hello.cpp -o hello.html   # also generate an HTML page to run it in a browser
```

## Compiling a WASM program {.dense}

```sh
# 1. Get the Emscripten SDK
git clone https://github.com/emscripten-core/emsdk.git && cd emsdk
./emsdk install latest && ./emsdk activate latest

# 2. Enter the compiler environment in the current shell
source ./emsdk_env.sh

# 3. A simple "hello world", then compile (the last command)
mkdir hello && cd hello
printf '#include <stdio.h>\nint main(){ printf("Hello, world!\\n"); }\n' > hello.c
emcc hello.c -s WASM=1 -o hello.html

# 4. Serve it with emrun, shipped with the SDK
emrun --no_browser --port 8080 .
```

## Online demos {.dense}

- A live WASM-compiler demo: <https://kripken.github.io/talks/wasm.html>
- The cross-browser **Tanks** demo: <http://webassembly.org/demo/>

## Compiling a multi-source C++ project {.dense}

A small arithmetic library you can include in several projects. The functions are
deliberately trivial so the focus stays on the **build method**, not the content.

```cpp
// demolib.cpp — a small function library
#include <stdio.h>
int add(int x, int y) { return x + y; }
int mul(int x, int y) { return x * y; }

int fibonacci(int n) {
    if (n < 2) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}
```

Compile each source with `emcc`, then link the objects into one module — the
object files **must be produced by `emcc`**, not by GCC or plain Clang.

## Building a library for a WASM project {.dense}

```cpp
// arithm.cpp
int   add(int x, int y)      { return x + y; }
int   mul(int x, int y)      { return x * y; }
float divide(float x, float y) { return (y == 0) ? 0 : x / y; }
```

```sh
emcc -c arithm.cpp -o arithm.o        # compile to a WASM object
emcc -c fib.cpp    -o fib.o
emar rcs libdemo.a arithm.o fib.o     # archive into a static library
emcc main.cpp libdemo.a -o app.html   # link the library into the module
```

::: tip
Use `emcc`/`emar` (not `gcc`/`ar`): the objects must be WebAssembly objects for the linker to produce a valid module.
:::

## Using WASM functions from Node.js {.dense}

The best way to include C code in a JavaScript application while staying
**portable**. WebAssembly is in fact **very easy to use locally** (outside the
browser), which opens up broad possibilities.

::: tip
Compiling a **C** source to WASM is simpler than C++: `emcc` (from Clang)
**mangles C++ names** in the generated code but leaves C names intact, so C
functions are far easier to call from JavaScript.
:::

```c
int fnadd(int x, int y) { return x + y; }
int fnmul(int x, int y) { return x * y; }
```

```sh
emcc lib.c -s WASM=1 -s EXPORTED_FUNCTIONS='["_fnadd","_fnmul"]' \
     -s EXPORTED_RUNTIME_METHODS='["ccall","cwrap"]' -o lib.js
```

## Converting real C++ to WebAssembly {.dense}

Many "C++ to WASM" examples online are really just **C**. A genuine C++ example
uses features C does not have — here a `concat` function on `std::string`:

```cpp
#include <string>
using namespace std;

int    add(int x, int y)        { return x + y; }
int    mul(int x, int y)        { return x * y; }
float  divide(int x, int y)     { return (y == 0) ? 0 : (float)x / y; }
string concat(string a, string b) { return a + b; }   // needs C++
```

::: warn
Because `emcc` mangles C++ names, export them explicitly or wrap them in an
`extern "C"` layer to call them cleanly from JavaScript.
:::

## Running WASM outside the browser {.xdense}

To run a `.wasm` file from the command line — **no browser, no web server** — use
a WebAssembly **CLI runtime**: **Wasmer**, **Wasmtime** or **WasmEdge** run
`.wasm` bytecode directly on Linux, macOS or Windows.

![](images/raw/p064.jpg)

## Wasmer {.dense}

A **multi-backend** WebAssembly runtime, **WASI**-compatible.

```sh
curl https://get.wasmer.io -sSfL | sh
source ~/.wasmer/wasmer.sh

wasmer run hello.wasm                     # run a compiled module
wasmer run hello.wasm -- arg1 arg2        # pass arguments
wasmer run hello.wasm --dir=. --env MYVAR=123   # WASI: files, env, console
```

## Wasmtime {.dense}

The **official runtime of the Bytecode Alliance** — high-performance and secure.

```sh
curl https://wasmtime.dev/install.sh -sSf | bash
wasmtime hello.wasm
wasmtime run hello.wasm --dir=. -- arg1 arg2   # WASI support
```

Wasmtime is often used for **server-side or embedded** execution.

## WasmEdge {.dense}

Aimed at **performance and Cloud/AI integration**.

```sh
curl -sSf https://raw.githubusercontent.com/WasmEdge/WasmEdge/master/utils/install.sh | bash
wasmedge hello.wasm
```

It is WASI-compatible and adds **networking, TensorFlow and OpenVINO** extensions.

## Emscripten: producing a WASI-compatible module {.dense}

For your `.wasm` to run under those CLI runtimes, compile a **standalone** module:

```sh
emcc hello.c -s WASM=1 -s STANDALONE_WASM -o hello.wasm
```

`-s STANDALONE_WASM` produces a self-contained, WASI-compatible module. Then:

```sh
wasmer run hello.wasm
wasmtime run hello.wasm --dir=.
```

These tools run your WebAssembly **without a browser**, straight from the terminal.

## Example: hello.c {.dense}

```c
#include <stdio.h>
int main(int argc, char **argv) {
    printf("Hello, world!\n");
    return 0;
}
```

```sh
emcc hello.c -s WASM=1 -o hello.html
```

This generates three files:

- `hello.html` — a page to run the module in a browser
- `hello.js` — the JavaScript support script produced by Emscripten
- `hello.wasm` — the WebAssembly bytecode itself

## Mobile and WASM {.shot}

![](images/raw/p071.jpg)

::: center
WebAssembly brings near-native, portable compute to mobile — games, media and secure native apps.
:::

## The future of WASM {.dense}

::: tip
"Rather than trying to kill JavaScript — which is not feasible — what we are
trying to do is answer real engineering problems we hit with asm.js. Loading a
big Epic or Unity game can take 20–30 seconds. That is too long. With an abstract
syntax tree compressed and parsed ~20× faster, it would take only a few seconds.
That is what we are after. So there is a real, valid reason for WASM."
:::

::: credit
— Brendan Eich, creator of JavaScript.
:::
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
# IV. Tools

## Binaryen {.dense}

**Binaryen** is a compiler-and-toolchain infrastructure library for WebAssembly,
written in **C++**. Its goal is to make compiling to WebAssembly **simple, fast
and effective**.

Its best-known tool is **`wasm-opt`**, which optimizes and shrinks the bytecode
section of a `.wasm` binary:

```sh
# -O3: aggressive optimization; --all-features: enable all WASM proposals
wasm-opt -O3 --all-features "${WASM_FILE}" -o "${WASM_COMPRESSED_PATH}"
```

::: credit
Releases: <https://github.com/WebAssembly/binaryen/releases/>
:::

## WasmFiddle {.dense}

Online playgrounds to write C, compile it to WASM and inspect the result — no
local toolchain needed. **WasmFiddle++**:
<https://anonyco.github.io/WasmFiddlePlusPlus/>

![](images/raw/p102.jpg)

# V. WebAssembly and the Linux kernel

## WasmLinux {.dense}

**WasmLinux** runs a Linux kernel, compiled to WebAssembly, inside the browser.
It is built on **LKL** (Linux Kernel Library) and the **wasm2c** engine.

::: columns
::: column
![](images/raw/p105.jpg)
:::
::: column
- **Demo**: <https://wasmlinux-demo.pages.dev/> — click the terminal, type `ls`,
  press **Enter twice**
- The only shipped application is **BusyBox** — try `vi`, `dmesg`, `ifconfig`,
  `ping 127.0.0.1`, `top`; type `busybox` for the full command list
:::
:::

::: credit
<https://github.com/okuoku/wasmlinux-project> · <https://github.com/lkl/linux>
:::

## WasmLinux — how it works {.dense}

- A **provisional syscall protocol** lives in the Musl patches and in the runner.
  User code should not call the Wasm export directly — it goes through **libc**
- On a syscall, the runner calls into the kernel through its **Wasm export**;
  `wasm2c` is the only supported engine today
- A **"pseudo-inetd"** feature spawns a process on an incoming connection and
  relays I/O; the host I/O backend is **miniio** (libuv on PC, a local-only stub
  on the browser built over the host pthread)
- You reach the system with **BusyBox telnetd**: a normal Telnet client (PuTTY)
  on PC, or the in-browser **minitelnet** (over `xterm-pty`) in the browser

## WasmLinux — current limits {.dense}

- **No asynchronous signal delivery** — `read(2)` has to be interrupted by hand,
  which is why each command needs an extra **Enter**
- Still a **NOMMU (uClinux)** kernel — no `mmap(2)`, and therefore no `fork(2)`
- The WasmLinux "kernel" is really just a **Wasm executable wrapping LKL** (Linux
  Kernel Library, in user mode) — there is no true "kernel-mode" code. Signal /
  POSIX `mmap` emulation may come later, but it is not meant to become a real
  Linux architecture port

## LKL — Linux Kernel Library {.dense}

**LKL** aims to reuse as much of the Linux kernel code as possible, with minimal
effort and low maintenance. The kernel code is compiled into an **object file**
linked directly by applications; its API builds on the **Linux syscall interface**.

Typical uses:

- user-space tools (on Linux or other OSes) that **read/write Linux filesystems**
  or use the **Linux network stack**;
- kernel drivers for other OSes that can read Linux filesystems;
- **bootloader** support for reading/writing Linux filesystems.

LKL is implemented as an architecture port under **`arch/lkl`**, using host
operations from the application or a host library (`tools/lkl/lib`).

## Cervus {.dense}

**Cervus** implements a WebAssembly **"user mode" on top of the Linux kernel**
(tracking the CommonWA specification). It lets Wasm applications run **directly in
ring 0** while still being sandboxed and safe — a kernel-side counterpart to the
browser's in-page sandbox.

# VI. Projects

## What can be compiled to WebAssembly? {.dense}

A great deal of existing native software has been ported to WebAssembly — media,
imaging, machine learning and even whole games and bootloaders:

::: columns
::: column
- **FFmpeg** — <https://github.com/ffmpegwasm/ffmpeg.wasm>
- **GStreamer** — gstwasm, GStreamer for the web
- **ImageMagick** — image processing (see `examples/other/ImageMagick/`)
- **TensorFlow Lite** — on-device inference (`examples/other/TensorFlow/`)
:::
::: column
- **VLC** — `vlc.js` (see `examples/other/Vlc/`)
- **bareDOOM** — DOOM on the barebox bootloader, even on a RISC-V emulator
  compiled to WASM
- **TIC-80** — a fantasy console (LINE LIFF)
:::
:::

::: credit
<https://github.com/a3f/bareDOOM> · <https://engineering.linecorp.com/en/blog/liff-tic-80>
:::

## Porting a native project — the pattern {.dense}

The `examples/other/` examples all follow the same Emscripten recipe: configure with
`emconfigure`, build with `emmake`, then link with `emcc`.

```sh
# ImageMagick (excerpt)
emconfigure ./configure --disable-shared
emmake make
emcc -O3 -s WASM=1 -s MODULARIZE=1 -s ALLOW_MEMORY_GROWTH=1 \
     -s EXPORTED_FUNCTIONS='["_MagickReadImage","_MagickWriteImage","_MagickResizeImage"]' \
     -s EXPORTED_RUNTIME_METHODS='["cwrap","ccall"]' \
     MagickCore/*.c MagickWand/*.c coders/*.c -o magick.js
```

::: tip
`-s ALLOW_MEMORY_GROWTH=1` lets linear memory grow at runtime — needed for large
media buffers. `-s MODULARIZE=1` wraps the output as a factory you `await`.
:::

# VII. Glossary

## Glossary (1/2) {.dense}

| Term | Meaning |
|---|---|
| **Wasm** | Abbreviation of WebAssembly; written lowercase with a leading capital |
| **MVP** | Minimum Viable Product — the current in-browser implementation; roughly on par with asm.js |
| **WABT** | WebAssembly Binary Toolkit: `wasm2wat`, `wasm-objdump`, `wasm-interp`, `wast-desugar`, `wasm-link`, … |
| **WAT / Wast** | WebAssembly **Text** format — an S-expression, `.wat`/`.wast`; the human-readable form of the binary |
| **WASI** | WebAssembly System Interface — the host API (files, clocks, sockets) for running modules outside the browser |

## Glossary (2/2) {.dense}

| Term | Meaning |
|---|---|
| **WAVM** | The WebAssembly virtual machine, detached from the browser to run standalone; Node.js can also run WASM prepared to work with JavaScript (as Emscripten emits) |
| **AST** | Abstract Syntax Tree — WASM is essentially a compact binary AST |
| **AOT / JIT** | Ahead-Of-Time / Just-In-Time compilation of the module to native code |
| **Linear memory** | A single resizable `ArrayBuffer` of bytes, shared between the module and JavaScript |
| **Emscripten** | The LLVM-based C/C++ → WASM toolchain (`emcc`, `emar`, `emrun`) |

# VIII. References

## References {.dense}

::: columns
::: column
- <https://webassembly.org/>
- <https://github.com/WebAssembly>
- <https://www.w3.org/community/webassembly/>
- <https://caniuse.com/wasm>
- <https://hacks.mozilla.org/category/webassembly/>
- <https://web.dev/explore/webassembly>
- <https://github.com/appcypher/awesome-wasm-langs>
:::
::: column
- <https://github.com/ffmpegwasm/ffmpeg.wasm>
- <https://fluendo.com/blog/gstwasm-gstreamer-for-the-web/>
- <https://github.com/bytecodealliance/wasmtime>
- <https://github.com/WebAssembly/binaryen>
- <https://github.com/WebAssembly/design>
- <https://en.wikipedia.org/wiki/WebAssembly>
- <https://blog.flozz.fr/2023/01/21/petite-introduction-a-webassembly/>
:::
:::

## License and credits {.dense}

- Original presentation © **Thierry GAYET**, **LinuX Maine** association
  (<https://linuxmaine.org/>), training session in Le Mans.
- Licensed under a **Creative Commons Attribution-ShareAlike 3.0 Unported
  License** (CC BY-SA 3.0): <https://creativecommons.org/licenses/by-sa/3.0/>.
  The original talk makes use of the works of **Mateus Machado Luna**.
- This English edition keeps the structure of the talk, translates the French
  content into **US technical English**, and adds diagrams, a compilation-pipeline
  illustration and consolidated glossary and reference sections.
- Source of this edition: the Markdown deck in `slides/`, the build script
  `slides/build-slides.sh`, and the lab code under `examples/web/` and `examples/other/` (see the
  repository `README.md`).

## Thank you {.shot}

::: center
**Questions?**

Thierry GAYET — LinuX Maine association — <https://linuxmaine.org/>
:::
