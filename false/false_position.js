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
            alert("Invalid interval");
            return;
        }

        iter = 0;
        xr = 0;
        ea = 100;
        fl = f(xl);

        tableBody.innerHTML = "";
        finalResult.innerHTML = "";

        started = true;
    }

    xrold = xr;

    xr = xu - (f(xu) * (xl - xu)) / (f(xl) - f(xu));
    fr = f(xr);

    iter++;

    if (iter > 1) {
        ea = Math.abs((xr - xrold) / xr) * 100;
    }

    let errorDisplay = (iter === 1) ? "" : ea.toFixed(2) + "%";

    let row = `
    <tr>
        <td>${iter}</td>
        <td>${xl.toFixed(3)}</td>
        <td>${xu.toFixed(3)}</td>
        <td>${xr.toFixed(3)}</td>
        <td>${errorDisplay}</td>
    </tr>
    `;

    tableBody.innerHTML += row;

    let test = fl * fr;

    if (test < 0) {
        xu = xr;
    } else if (test > 0) {
        xl = xr;
        fl = fr;
    } else {
        ea = 0;
    }

    if (ea < es && iter > 1) {
        finalResult.innerHTML = `<hr>Final Root (xr): ${xr.toFixed(5)}`;
    }
}