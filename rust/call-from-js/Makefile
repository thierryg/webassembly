all: run

.PHONY: all check clean build run

TARGET := wasm32-unknown-unknown
PORT   := 8080

check:
	@command -v cargo >/dev/null 2>&1 || { \
		echo " - Checking Rust toolchain : NOK (install via https://rustup.rs/)"; exit 1; }
	@echo " - Checking Rust toolchain : OK ($(shell rustc --version))"
	@command -v wasm-pack >/dev/null 2>&1 || { \
		echo " - wasm-pack not found. Install: cargo install wasm-pack"; \
		echo "   (or: curl https://rustwasm.github.io/wasm-pack/installer/init.sh -sSf | sh)"; \
		exit 1; \
	}
	@echo " - Checking wasm-pack : OK"
	@rustup target list --installed 2>/dev/null | grep -qx $(TARGET) || { \
		echo " - $(TARGET) std not installed. Run: rustup target add $(TARGET)"; exit 1; }
	@echo " - Target $(TARGET) : OK"

clean:
	@echo " - Cleaning "
	@rm -rf pkg
	@cargo clean

build: check
	@echo " - Building (wasm-pack, target web) "
	@wasm-pack build --release --target web
	@ls -alh pkg

run: build
	@echo " - Running "
	@echo "--> Open http://localhost:$(PORT)/index.html in your favorite web browser..."
	@python3 -m http.server $(PORT)
