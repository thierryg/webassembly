all: run

.PHONY: all check clean build run

check:
	@command -v node >/dev/null 2>&1 || { echo " - Checking Node.js : NOK"; exit 1; }
	@command -v npm  >/dev/null 2>&1 || { echo " - Checking npm : NOK"; exit 1; }
	@echo " - Checking Node.js/npm : OK ($(shell node --version), npm $(shell npm --version))"

node_modules:
	@echo " - Installing AssemblyScript (npm install) "
	@npm install

clean:
	@echo " - Cleaning "
	@rm -rf build

build: check node_modules clean
	@echo " - Building (asc -> build/index.wasm) "
	@npm run asbuild
	@ls -alh build

run: build
	@echo " - Running (Node loads the AssemblyScript module) "
	@node run.mjs
