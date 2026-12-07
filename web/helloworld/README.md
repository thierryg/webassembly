# Lab 1 — Hello World

The smallest Emscripten example: compile a C `main()` that prints a line, and
run it in the browser.

```sh
make            # emcc hello.c -o index.html, then serve on :8080
# open http://localhost:8080/index.html
```

`make build` also produces a single-file `index.simplefile.html` (`-sSINGLE_FILE`).
Requires Emscripten (`emcc`). Covered in the deck, section III (Hands-on labs).
