all: run

.PHONY: all check clean build run

WAT      := sum.wat
OUT_WASM := sum.wasm

check:
	@command -v node >/dev/null 2>&1 || { \
		echo " - Checking Node.js : NOK (install from https://nodejs.org/)"; exit 1; }
	@echo " - Checking Node.js : OK ($(shell node --version))"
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
	@echo " - Running (Node.js as WASM host) "
	@node run.mjs
