// Hello World compiled to WebAssembly (WASI) with the standard Rust toolchain.
//
// Target: wasm32-wasi. WASI (the WebAssembly System Interface) gives the module
// a POSIX-like environment, so ordinary stdout works and the module runs in a
// standalone runtime (wasmtime, wasmer, WasmEdge) rather than in a browser.
fn main() {
    println!("Hello LinuX Maine");
}
