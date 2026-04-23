let x_prev, x_curr, x_next;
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
        x_prev = parseFloat(document.getElementById("x1").value);
        x_curr = parseFloat(document.getElementById("x0").value);

        iter = 0;
        ea = 100;

        document.getElementById("tableBody").innerHTML = "";
        document.getElementById("finalResult").innerHTML = "";

        started = true;
    }

    if (ea < es) {
        document.getElementById("finalResult").innerHTML = `<hr>Final Root : ${x_curr.toFixed(5)}`;
        return;
    }

    let f_prev = f(x_prev);
    let f_curr = f(x_curr);

    if ((f_curr - f_prev) === 0) {
        alert("Division by zero, method fails");
        return;
    }

    x_next = x_curr - (f_curr * (x_prev - x_curr)) / (f_prev - f_curr);

    if (iter > 0) {
        ea = Math.abs((x_next - x_curr) / x_next) * 100;
    }

    let errorDisplay;
    if(iter===0){errorDisplay="";}
    else{errorDisplay=ea.toFixed(2)+"%"}

    let row = `
    <tr>
        <td>${iter}</td>
        <td>${x_prev.toFixed(3)}</td>
        <td>${f_prev.toFixed(3)}</td>
        <td>${x_curr.toFixed(3)}</td>
        <td>${f_curr.toFixed(3)}</td>
        <td>${errorDisplay}</td>
    </tr>
    `;

    document.getElementById("tableBody").innerHTML += row;

    x_prev = x_curr;
    x_curr = x_next;

    iter++;
}