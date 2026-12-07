//go:build js && wasm

// Export a Go function to JavaScript and call it from the page.
//
// The Go counterpart of web/call-wasm-function-from-js-v1 (sum.c): instead of
// EMSCRIPTEN_KEEPALIVE + ccall, Go registers a js.Func on the global object.
package main

import "syscall/js"

// sum is wrapped as a JS callback. Signature is fixed by syscall/js:
// (this js.Value, args []js.Value) any.
func sum(this js.Value, args []js.Value) any {
	if len(args) < 2 {
		return js.ValueOf("sum expects two numbers")
	}
	return args[0].Int() + args[1].Int()
}

func main() {
	// Publish goSum() on the JS global scope (window.goSum in a browser).
	js.Global().Set("goSum", js.FuncOf(sum))

	// A Go WASM program exits when main() returns, which would make the
	// exported function unusable. Block forever to keep the runtime alive.
	select {}
}
