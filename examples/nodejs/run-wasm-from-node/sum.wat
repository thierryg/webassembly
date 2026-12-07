;; A minimal core WebAssembly module: no imports, one exported function.
;; Compiled from text to binary with wat2wasm (WABT). This is "raw" WASM,
;; the common denominator every host (browser, Node, Python, wasmtime) runs.
(module
  (func (export "sum") (param $a i32) (param $b i32) (result i32)
    local.get $a
    local.get $b
    i32.add))
