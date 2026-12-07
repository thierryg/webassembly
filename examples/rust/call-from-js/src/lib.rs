// Export a Rust function to JavaScript with wasm-bindgen.
//
// The Rust counterpart of web/call-wasm-function-from-js-v1 (sum.c). The
// #[wasm_bindgen] attribute generates the JS glue (a typed wrapper around the
// exported symbol), so the browser calls `sum(a, b)` with plain numbers.
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn sum(a: i32, b: i32) -> i32 {
    a + b
}

// A tiny greeting, to show string marshalling across the boundary too.
#[wasm_bindgen]
pub fn greet() -> String {
    "Hello LinuX Maine — from Rust, compiled to WebAssembly".to_string()
}
