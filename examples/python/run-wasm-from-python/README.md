# Python lab 1 — run a WASM module from Python (host side)

Like Node, **Python can host WebAssembly**. This lab uses the `wasmtime` package
(Python bindings for the Wasmtime runtime from section II of the deck) to load
and call the same raw `sum` module as the Node lab.

```sh
pip install wasmtime          # the Python bindings
make                          # wat2wasm sum.wat -> sum.wasm, then: python3 run.py
```

Expected output:

```
Hello LinuX Maine — WASM module loaded in Python
  sum(2, 3) = 5
  sum(40, 2) = 42
  sum(100, 23) = 123
```

`run.py` creates a `Store`, loads `sum.wasm` into a `Module`, instantiates it,
and calls the exported `sum`. (An alternative binding is `wasmer` —
`pip install wasmer wasmer_compiler_cranelift`.)

> **The other direction — Python *as* WebAssembly.** CPython itself is compiled
> to WASM by **[Pyodide](https://pyodide.org/)**, which runs the full Python
> interpreter (plus NumPy, pandas, …) in the browser. A minimal page:
>
> ```html
> <script src="https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js"></script>
> <script type="module">
>   const pyodide = await loadPyodide();
>   console.log(pyodide.runPython("sum([2, 3])"));   // -> 5
> </script>
> ```
>
> There is also a WASI build of CPython you can run with `wasmtime python.wasm`.

> **Build status.** The `sum.wasm` module is build-verified here (via `wat2wasm`
> and the `wasmtime` CLI). The `run.py` glue follows the official `wasmtime-py`
> API but was not executed here, because the `wasmtime` **Python package** was
> not installed on the assembly machine (no network) — install it with `pip` and
> `make` runs as written.
