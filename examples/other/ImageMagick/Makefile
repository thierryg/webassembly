all: run

.PHONY: clone compile run clean

PORT     := 8080

clone:
	@git clone https://github.com/ImageMagick/ImageMagick.git

compile:clone
	cd ImageMagick \
		&& emconfigure ./configure --disable-shared \
		&& emmake make \
		&& emcc -O3 -s WASM=1 -s MODULARIZE=1 \
  -s ALLOW_MEMORY_GROWTH=1 \
  -s EXPORTED_FUNCTIONS='["_MagickReadImage", "_MagickWriteImage", "_MagickResizeImage"]' \
  -s EXPORTED_RUNTIME_METHODS='["cwrap", "ccall"]' \
   MagickCore/*.c MagickWand/*.c coders/*.c \
   -DMAGICKCORE_HDRI_ENABLE=0 \
   -DMAGICKCORE_QUANTUM_DEPTH=16 \
   -I. -I$(PWD)/ -I$(PWD)/ImageMagick/MagickCore -I$(PWD)/ImageMagick/MagickWand \
   -o magick.js

run:compile
	@python3 -m http.server $(PORT)

clean:
	@rm -fR ImageMagick
