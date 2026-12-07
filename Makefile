# WebAssembly deck — build the slides into a 16:9 PDF.
.PHONY: all slides clean

all: slides

slides:
	@slides/build-slides.sh

clean:
	@rm -rf slides/build slides/webassembly-slides.pdf
