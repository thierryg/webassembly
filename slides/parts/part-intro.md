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
