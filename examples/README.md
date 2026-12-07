# Examples

All the companion lab code for the deck, grouped by language/toolchain. Each
directory is self-contained, with its own `Makefile` (`make check | build | run |
clean`) and `README.md`.

| Dir | Language | Role | Build-verified |
|---|---|---|---|
| `web/` | C / C++ (Emscripten) | compile to WASM (browser) | — (emcc absent) |
| `rust/` | Rust | compile to WASM (WASI + browser) | — (rustup absent) |
| `go/` | Go | compile to WASM (browser) | **yes** (`go build` + `go vet`) |
| `nodejs/run-wasm-from-node/` | JavaScript | Node.js as a WASM **host** | **yes** (end-to-end) |
| `nodejs/assemblyscript-sum/` | AssemblyScript | compile to WASM (TS subset) | — (no network) |
| `python/run-wasm-from-python/` | Python | Python as a WASM **host** | module yes, glue convention |
| `other/` | C / C++ (Emscripten) | native-port recipes (ImageMagick, TensorFlow, VLC) | — (download upstream) |

The same two examples recur in each language — a *hello world* and *call a
function across the WASM boundary* — so the toolchains can be compared directly.
See the deck's **Hands-on labs** section (`../slides/`) for the walkthrough.
