let xl, xu, xr = 0, xrold = 0;
let fl, fr;
let iter = 0;
let ea = 100;
let started = false;

function f(x) {
    let expr = document.getElementById("functionInput").value;
    expr = expr.replace(/\^/g, "**");
    expr = expr.replace(/(\d)(x)/g, "$1*$2");
    return eval(expr.replace(/x/g, `(${x})`));
}

function nextStep() {

    let es = parseFloat(document.getElementById("es").value);

    if (!started) {
        xl = parseFloat(document.getElementById("xl").value);
        xu = parseFloat(document.getElementById("xu").value);

        if (f(xl) * f(xu) > 0) {
            alert("Invalid interval: f(xl) * f(xu) must be < 0");
            return;
        }

        iter = 0;
        xr = 0;
        ea = 100;
        fl = f(xl);

        document.getElementById("tableBody").innerHTML = "";
        document.getElementById("finalResult").innerHTML = "";

        started = true;
    }

    if (ea <= es) {
        document.getElementById("finalResult").innerHTML = `<hr>Final Root (xr): ${xr.toFixed(5)}`;
        return;
    }

    xrold = xr;
    xr = (xl + xu) / 2;
    fr = f(xr);

    iter++;

    if (iter > 1) {
        ea = Math.abs((xr - xrold) / xr) * 100;
    }
    let row = `
    <tr>
        <td>${iter}</td>
        <td>${xl.toFixed(3)}</td>
        <td>${xu.toFixed(3)}</td>
        <td>${xr.toFixed(3)}</td>
        <td>${ea.toFixed(2)}%</td>
    </tr>
    `;

    document.getElementById("tableBody").innerHTML += row;

    let test = fl * fr;

    if (test < 0) {
        xu = xr;
    } else if (test > 0) {
        xl = xr;
        fl = fr;
    } else {
        ea = 0;
    }
}
