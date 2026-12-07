all: run

.PHONY: all check clean build run

WAT      := sum.wat
OUT_WASM := sum.wasm

check:
	@command -v python3 >/dev/null 2>&1 || { echo " - Checking python3 : NOK"; exit 1; }
	@echo " - Checking python3 : OK ($(shell python3 --version))"
	@python3 -c "import wasmtime" 2>/dev/null || { \
		echo " - Python 'wasmtime' package not found. Install: pip install wasmtime"; exit 1; }
	@echo " - Checking wasmtime (python package) : OK"
	@command -v wat2wasm >/dev/null 2>&1 || { \
		echo " - wat2wasm not found. Install WABT: sudo apt install wabt"; exit 1; }
	@echo " - Checking wat2wasm (WABT) : OK"

clean:
	@echo " - Cleaning "
	@rm -f $(OUT_WASM)

build: check clean
	@echo " - Building ($(WAT) -> $(OUT_WASM)) "
	@wat2wasm $(WAT) -o $(OUT_WASM)
	@file $(OUT_WASM)

run: build
	@echo " - Running (Python as WASM host) "
	@python3 run.py
