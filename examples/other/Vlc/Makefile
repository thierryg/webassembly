all: run

.PHONY: all clone deploy compile clean patch deps

GIT_REPO := https://code.videolan.org/jbk/vlc.js.git
GIT_NAME := vlc.js
AUTOMAKE_VERSION := 1.16

guard-cmd-%:
	@if ! command -v $* >/dev/null 2>&1; then \
		echo " - Checking $* tool : NOK (not found in PATH)"; \
		exit 1; \
	else \
		echo " - Checking $* tool ($$(command -v $*)) : OK "; \
	fi

guard-var-%:
	@ if [ "${${*}}" = "" ]; then \
	echo "Environment variable $* not set"; \
		exit 1; \
	fi

guard-file-%:
	@if [ ! -f "$($(*))" ]; then \
		echo " - Checking file $* ($($(*))) : NOK"; \
		exit 1; \
	else \
		echo " - Checking file $* ($($(*))) : OK"; \
	fi

guard-dir-%:
	@if [ ! -d "$($(*))" ]; then \
		echo " - Checking directory $* ($($(*))) : NOK"; \
		exit 1; \
	else \
		echo " - Checking directory $* ($($(*))) : OK"; \
	fi

deps:
	#sudo apt-get update
	sudo apt-get install build-essential emscripten git autotools-dev python3 automake autotools-dev protobuf-compiler
	@if [ ! -d "$$HOME/emsdk" ]; then git clone https://github.com/emscripten-core/emsdk.git $$HOME/emsdk && cd $$HOME/emsdk && ./emsdk install latest && ./emsdk activate latest; fi

clone:	
	@if [ ! -d $(GIT_NAME) ]; then \
		echo " - Cloning Git repo $(GIT_REPO) ... "; \
		git clone $(GIT_REPO) $(GIT_NAME); \
	fi

deploy:
	@echo " - Deploying config.sub file ... "
	@ls -alh /usr/share/ | grep automake
	@ls -alh /usr/share/misc/config.sub*
	@sh -c '\
		if [ ! -f /usr/share/misc/config.sub.orig ]; then \
			echo " - Saving previous config.sub in /usr/share/misc/ "; \
			sudo mv /usr/share/misc/config.sub /usr/share/misc/config.sub.orig; \
		fi; \
		if [ ! -f /usr/share/misc/config.sub.orig ]; then \
			sudo rm -fR /usr/share/automake-$(AUTOMAKE_VERSION)/config.sub; \
			echo " - Change/update config.sub in /usr/share/automake-$(AUTOMAKE_VERSION) ... "; \
			sudo cp $(GIT_NAME)/config.sub /usr/share/automake-$(AUTOMAKE_VERSION)/config.sub; \
		fi'

patch: clone
	@echo " - Applying VLC patches ... "
	@cd $(GIT_NAME) && \
	for patch in vlc_patches/*.patch; do \
		echo " 		-> Applying $$patch "; \
		git -C vlc apply "$$patch" || echo "Patch $$patch already applied or failed"; \
	done

compile: clone deploy guard-var-EMSDK guard-var-EMSDK_NODE
	@echo " - Compiling vlc.js project ... "
	@cd $(GIT_NAME) && \
	./compile.sh

run: compile
	@echo " - Launching VLC.js test server ... "
	@cd $(GIT_NAME) && \
	source $$HOME/emsdk/emsdk_env.sh && \
	emrun --no_browser --port 8080 vlc.html --emrun

clean:
	@if [ -d $(GIT_NAME) ]; then \
		echo " - Cleaning previous build ... "; \
		rm -rf $(GIT_NAME); \
	fi
