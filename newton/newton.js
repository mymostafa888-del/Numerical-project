let xi, xold;
let iter = 0;
let ea = 100;
let started = false;
let imax = 50;

function f(x) {
    let expr = document.getElementById("functionInput").value;
    expr = expr.replace(/\^/g, "**");
    expr = expr.replace(/(\d)(x)/g, "$1*$2");
    expr = expr.replace(/sqrt/g, "Math.sqrt");
    return eval(expr.replace(/x/g, `(${x})`));
}

function df(x) {
    let expr = document.getElementById("derivativeInput").value;
    expr = expr.replace(/\^/g, "**");
    expr = expr.replace(/(\d)(x)/g, "$1*$2");
    expr = expr.replace(/sqrt/g, "Math.sqrt");
    return eval(expr.replace(/x/g, `(${x})`));
}

function nextStep() {

    let es = parseFloat(document.getElementById("es").value);

    if (!started) {
        xi = parseFloat(document.getElementById("x0").value);

        iter = 0;
        ea = 100;

        document.getElementById("tableBody").innerHTML = "";
        document.getElementById("finalResult").innerHTML = "";

        started = true;
    }

    let fx = f(xi);
    let dfx = df(xi);

    if (dfx === 0) {
        alert("Derivative = 0, method fails");
        return;
    }

    // ✅ نحسب xnew الأول
    let xnew = xi - (fx / dfx);

    // ✅ نحسب error بعد كده (زي الأول)
    if (xnew === 0) {
        ea = 0;
    } else {
        ea = Math.abs((xnew - xi) / xnew) * 100;
    }

    // ✅ نعرض (هيظهر 100% في أول مرة زي زمان)
    let row = `
    <tr>
        <td>${iter}</td>
        <td>${xi.toFixed(5)}</td>
        <td>${fx.toFixed(5)}</td>
        <td>${dfx.toFixed(5)}</td>
        <td>${ea.toFixed(2)}%</td>
    </tr>
    `;

    document.getElementById("tableBody").innerHTML += row;

    xold = xi;
    xi = xnew;

    iter++;

    if ((ea < es && iter > 1) || iter >= imax) {
        document.getElementById("finalResult").innerHTML =
            `<hr>Required Root : ${xi.toFixed(5)}`;
        return;
    }
}