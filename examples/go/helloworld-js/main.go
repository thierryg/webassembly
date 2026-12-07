//go:build js && wasm

// Hello World compiled to WebAssembly with the standard Go toolchain.
//
// Build with GOOS=js GOARCH=wasm (see the Makefile). The resulting
// main.wasm is loaded by index.html through the Go runtime shim
// wasm_exec.js, which ships with every Go distribution.
package main

import (
	"fmt"
	"syscall/js"
)

func main() {
	// Printed to the browser's developer console (stdout is wired to it).
	fmt.Println("Hello LinuX Maine")

	// Also write the message into the page, if the host element exists.
	document := js.Global().Get("document")
	if document.Truthy() {
		out := document.Call("getElementById", "out")
		if out.Truthy() {
			out.Set("textContent", "Hello LinuX Maine — from Go, compiled to WebAssembly")
		}
	}
}
