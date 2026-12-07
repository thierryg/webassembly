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
