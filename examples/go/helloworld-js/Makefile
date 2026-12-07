all: run

.PHONY: all check clean build run

OUT_WASM := main.wasm
WASM_EXEC := wasm_exec.js
PORT     := 8080

# Where the Go runtime shim lives depends on the Go version:
#   Go <= 1.23 : $(GOROOT)/misc/wasm/wasm_exec.js
#   Go >= 1.24 : $(GOROOT)/lib/wasm/wasm_exec.js
GOROOT   := $(shell go env GOROOT 2>/dev/null)
WASM_EXEC_SRC := $(firstword $(wildcard $(GOROOT)/misc/wasm/wasm_exec.js $(GOROOT)/lib/wasm/wasm_exec.js))

check:
	@command -v go >/dev/null 2>&1 || { \
		echo " - Checking go toolchain : NOK "; \
		echo "   Please install Go (https://go.dev/dl/) or: sudo apt install golang"; \
		exit 1; \
	}
	@echo " - Checking go toolchain : OK ($(shell go version))"
	@test -n "$(WASM_EXEC_SRC)" || { \
		echo " - wasm_exec.js not found under $(GOROOT); check your Go install"; exit 1; }
	@echo " - Found runtime shim : $(WASM_EXEC_SRC)"

clean:
	@echo " - Cleaning "
	@rm -f $(OUT_WASM) $(WASM_EXEC)

build: check clean
	@echo " - Building (GOOS=js GOARCH=wasm) "
	@GOOS=js GOARCH=wasm go build -o $(OUT_WASM) .
	@cp "$(WASM_EXEC_SRC)" $(WASM_EXEC)
	@file $(OUT_WASM)
	@ls -alh

run: build
	@echo " - Running "
	@echo "--> Open http://localhost:$(PORT)/index.html in your favorite web browser..."
	@python3 -m http.server $(PORT)
