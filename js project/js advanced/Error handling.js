try {
    let a = 5;
    let b = undefined;

    if (b === undefined) {
        throw "Value of b is missing";
    }

    console.log(a + b);

} catch (err) {
    console.log("Error:", err);
}