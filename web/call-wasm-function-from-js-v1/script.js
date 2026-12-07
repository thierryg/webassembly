Module.onRuntimeInitialized = function() {
    const numA = 32;
    const numB = 10;

    const result = Module.ccall(
        "sum",                    // The name of the WASM function to call
        "number",                 // Type of the value returned by the function
        ["number", "number"],     // Types of the parameters given to the function
        [numA, numB],             // The arguments passed to the function
    );

    console.log(`${numA} + ${numB} = ${result}`);
};
