#!/usr/bin/env python3
"""Run a WebAssembly module from Python — Python as a WASM host.

Uses the `wasmtime` package (the Python bindings for the Wasmtime runtime,
covered in the deck, section II). Install with:  pip install wasmtime

The module (sum.wasm) is the same raw core module as the Node lab, built from
sum.wat by wat2wasm.
"""
from pathlib import Path
from wasmtime import Store, Module, Instance

here = Path(__file__).resolve().parent
store = Store()
module = Module.from_file(store.engine, str(here / "sum.wasm"))
instance = Instance(store, module, [])

sum_fn = instance.exports(store)["sum"]

print("Hello LinuX Maine — WASM module loaded in Python")
for a, b in [(2, 3), (40, 2), (100, 23)]:
    print(f"  sum({a}, {b}) = {sum_fn(store, a, b)}")
