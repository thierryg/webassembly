all: run

.PHONY: all check clean build run

IN_C     := hello.c
OUT_HTML := index.html
OUT_SIMPLE_HTML := index.simplefile.html
OUT_JS   := index.js
OUT_WASM := index.wasm
OUT_ALL  := $(OUT_HTML) $(OUT_JS) $(OUT_WASM)
PORT     := 8080

check:
	@command -v emcc >/dev/null 2>&1 || { \
		echo " - Checking emcc compiler : NOK "; \
		echo "   Please install Emscripten (https://emscripten.org/docs/getting_started/downloads.html)"; \
		echo "   or"; \
		echo "   sudo apt install emscripten"; \
		exit 1; \
	}
	@echo " - Checking emcc compiler : OK"

clean: check
	@echo " - Cleaning "
	@rm -f $(OUT_ALL) $(OUT_SIMPLE_HTML)

build: clean
	@echo " - Building "
	@emcc $(IN_C) -o $(OUT_HTML)
	@emcc -sSINGLE_FILE $(IN_C) -o $(OUT_SIMPLE_HTML)
	@file $(OUT_WASM)
	@ls -alh

run: build $(OUT_ALL)
	@echo " - Running "
	@echo "--> Open http://localhost:8080/index.html in your favorite web browser..."
	@python3 -m http.server $(PORT)
