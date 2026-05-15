let userValues =
document.getElementById("userValues");

let totalValues =
document.getElementById("totalValues");

let operator = "";

// Display Numbers

function display(value){

    userValues.value =
    userValues.value + value;
}

// Plus

function plus(){

    userValues.value =
    userValues.value + "+";

    operator = "+";
}

// Minus

function minus(){

    userValues.value =
    userValues.value + "-";

    operator = "-";
}

// Multiplication

function mul(){

    userValues.value =
    userValues.value + "*";

    operator = "*";
}

// Division

function division(){

    userValues.value =
    userValues.value + "/";

    operator = "/";
}

// Percentage

function percentage(){

    userValues.value =
    userValues.value + "%";

    operator = "%";
}

// Total

function total(){

    let values =
    userValues.value.split(operator);

    if(operator == "+"){

        let result =
        parseInt(values[0]) +
        parseInt(values[1]);

        totalValues.textContent =
        "Total Value : " + result;
    }

    if(operator == "-"){

        let result =
        parseInt(values[0]) -
        parseInt(values[1]);

        totalValues.textContent =
        "Total Value : " + result;
    }

    if(operator == "*"){

        let result =
        parseInt(values[0]) *
        parseInt(values[1]);

        totalValues.textContent =
        "Total Value : " + result;
    }

    if(operator == "/"){

        let result =
        parseInt(values[0]) /
        parseInt(values[1]);

        totalValues.textContent =
        "Total Value : " + result;
    }

    if(operator == "%"){

    let values =
    userValues.value.split("%");

    let result =
    parseInt(values[0]) / 100;

    totalValues.textContent =
    "Total Value : " + result;
}
    userValues.value = "";
}

// Sin

function sinValue(){

    let result =
    Math.sin(
        parseInt(userValues.value)
    );

    totalValues.textContent =
    "Total Value : " + result;

    userValues.value = "";
}

// Cos

function cosValue(){

    let result =
    Math.cos(
        parseInt(userValues.value)
    );

    totalValues.textContent =
    "Total Value : " + result;

    userValues.value = "";
}

// Remove One Character

function clearInput(){

    userValues.value =
    userValues.value.slice(0,-1);
}

// All Clear

function allClear(){

    userValues.value = "";

    totalValues.textContent =
    "Total Value";
}