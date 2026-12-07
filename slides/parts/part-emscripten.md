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
