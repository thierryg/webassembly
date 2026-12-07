all: run

.PHONY: all check clean build run

TARGET   := wasm32-wasi
CRATE    := helloworld-wasi
OUT_WASM := target/$(TARGET)/release/$(CRATE).wasm

check:
	@command -v cargo >/dev/null 2>&1 || { \
		echo " - Checking Rust toolchain : NOK "; \
		echo "   Install via rustup: https://rustup.rs/"; \
		exit 1; \
	}
	@echo " - Checking Rust toolchain : OK ($(shell rustc --version))"
	@# The wasm32-wasi target needs its precompiled std, installed with rustup:
	@rustup target list --installed 2>/dev/null | grep -qx $(TARGET) || { \
		echo " - $(TARGET) std not installed. Run: rustup target add $(TARGET)"; \
		exit 1; \
	}
	@echo " - Target $(TARGET) : OK"
	@command -v wasmtime >/dev/null 2>&1 || echo " - (optional) install a WASI runtime: wasmtime / wasmer / wasmedge"

clean:
	@echo " - Cleaning "
	@cargo clean

build: check
	@echo " - Building ($(TARGET), release) "
	@cargo build --release --target $(TARGET)
	@file $(OUT_WASM)
	@ls -alh $(OUT_WASM)

run: build
	@echo " - Running with a WASI runtime "
	@wasmtime $(OUT_WASM)
