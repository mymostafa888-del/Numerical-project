let xi, xold;
let iter = 0;
let ea = 100;
let started = false;

function g(x) {
    let expr = document.getElementById("functionInput").value;
    expr = expr.replace(/\^/g, "**");
    expr = expr.replace(/(\d)(x)/g, "$1*$2");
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

    if (ea < es&&iter!==0) {
        document.getElementById("finalResult").innerHTML = `<hr>Final Root : ${xi.toFixed(5)}`;
        return;
    }

    xold = xi;
    let fx = g(xi);
    xi = fx;

    if (iter > 0) {
        ea = Math.abs((xi - xold) / xi) * 100;
    }

    let errorDisplay;
    if(iter===0){errorDisplay="";}
    else{errorDisplay=ea.toFixed(2)+"%"}

    let row = `
    <tr>
        <td>${iter}</td>
        <td>${xold.toFixed(3)}</td>
        <td>${fx.toFixed(3)}</td>
        <td>${errorDisplay}</td>
    </tr>
    `;

    document.getElementById("tableBody").innerHTML += row;

    iter++;
}
