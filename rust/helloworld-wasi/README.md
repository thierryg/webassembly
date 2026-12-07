# Rust lab 1 — Hello World (WASI)

The Rust counterpart of `web/helloworld`, but targeting **WASI** instead of the
browser: a standalone `.wasm` you run with a server-side runtime.

```sh
rustup target add wasm32-wasi          # once
make                                   # cargo build --release --target wasm32-wasi
                                       # then: wasmtime target/wasm32-wasi/release/helloworld-wasi.wasm
```

Why WASI for the "hello world"? Rust's cleanest WebAssembly story outside the
browser is `wasm32-wasi`: ordinary `println!` works because WASI provides stdout,
and the module runs in **wasmtime**, **wasmer** or **WasmEdge** — the runtimes
covered in the deck (section II).

For the **browser** path (DOM, JS interop) see the next lab, `../call-from-js`,
which uses `wasm-bindgen`.

> **Not build-verified in this repo.** `wasm32-wasi` needs its precompiled
> standard library, installed with `rustup target add wasm32-wasi`. On the
> machine this deck was assembled, `rustup` was absent, so this example follows
> the official Rust+WASI conventions but was not compiled here — exactly like the
> non-self-contained recipes under `other/`. On a normal rustup install the
> `make` above works as written.
