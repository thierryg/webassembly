all: run

.PHONY: all check clean build run

IN_C     := threshold.c
OUT_JS   := threshold.wasm.js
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
	@rm -f $(OUT_JS)

build: clean
	@echo " - Building "
	@emcc -g -sSINGLE_FILE -s"EXPORTED_RUNTIME_METHODS=['cwrap']" $(IN_C) -o $(OUT_JS)
	@ls -alh

run: build $(OUT_ALL)
	@echo " - Running "
	@echo "--> Open http://localhost:8080/index.html in your favorite web browser..."
	@python3 -m http.server $(PORT)
