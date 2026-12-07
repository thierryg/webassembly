
all: run


clone:
	@git clone https://github.com/tensorflow/tensorflow.git


compile: clone
	@cd tensorflow/tensorflow/lite
	@emcc -O3 \
  -s WASM=1 \
  -s MODULARIZE=1 \
  -s EXPORTED_FUNCTIONS='["_main", "_InferenceFunction", ...]' \
  -s EXTRA_EXPORTED_RUNTIME_METHODS='["cwrap", "ccall"]' \
  -I. \
  tflite_main.cc \
  -o tflite.js

run: compile

clean:
	@rm -fR tensorflow
