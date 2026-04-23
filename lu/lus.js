window.onload = function () {
    generateMatrix();
};

function generateMatrix() {
    const container = document.getElementById("matrixContainer");
    const size = parseInt(document.getElementById("size").value);

    container.innerHTML = "";

    for (let i = 0; i < size; i++) {
        let row = document.createElement("div");
        row.className = "matrix-row";

        for (let j = 0; j < size + 1; j++) {
            let input = document.createElement("input");
            input.type = "number";
            input.step = "any";
            row.appendChild(input);
        }
        container.appendChild(row);
    }
}

function solveLU() {

    const stepsBox = document.getElementById("steps");
    const resultBox = document.getElementById("result");

    stepsBox.innerHTML = "";
    resultBox.innerHTML = "";

    const size = parseInt(document.getElementById("size").value);
    const rows = document.querySelectorAll(".matrix-row");

    let A = [], b = [];

    rows.forEach(row => {
        const inputs = row.querySelectorAll("input");
        let rowData = [];

        for (let i = 0; i < size; i++) {
            rowData.push(parseFloat(inputs[i].value));
        }

        A.push(rowData);
        b.push(parseFloat(inputs[size].value));
    });

    let U = A.map(r => [...r]);
    let L = Array(size).fill(0).map(() => Array(size).fill(0));

    for (let i = 0; i < size; i++) L[i][i] = 1;

    function printMatrix(title, M) {

        let color = "#2a5298";

        if(title.includes("L")) color = "#27ae60";
        if(title.includes("U")) color = "#c0392b";

        let html = `<div class="step-box">
        <div class="matrix-title" style="color:${color}">${title}</div>
        <table class="matrix-table">`;

        for (let i = 0; i < size; i++) {
            html += "<tr>";
            for (let j = 0; j < size; j++) {
                html += `<td>${parseFloat(M[i][j].toFixed(2))}</td>`;
            }
            html += "</tr>";
        }

        html += "</table></div>";
        stepsBox.innerHTML += html;
    }

    for (let k = 0; k < size - 1; k++) {

        for (let i = k + 1; i < size; i++) {

            let m = U[i][k] / U[k][k];
            L[i][k] = m;

            stepsBox.innerHTML += `
            <div class="step-box">
            m${i+1}${k+1} = ${U[i][k].toFixed(2)} / ${U[k][k].toFixed(2)} = ${m.toFixed(2)}<br>
            R${i+1} = R${i+1} - (${m.toFixed(2)}) R${k+1}
            </div>`;

            for (let j = 0; j < size; j++) {
                U[i][j] -= m * U[k][j];
            }

            printMatrix("Updated U", U);
        }
    }

    printMatrix("L Matrix", L);
    printMatrix("U Matrix", U);

    let c = Array(size).fill(0);
    let cBox = `<div class="result-box"><b> C:</b><br><br>`;

    for (let i = 0; i < size; i++) {

        let sum = 0;

        for (let j = 0; j < i; j++) {
            sum += L[i][j] * c[j];
        }

        c[i] = (b[i] - sum) / L[i][i];

        stepsBox.innerHTML += `
        <div class="step-box">
        c${i+1} = (${b[i].toFixed(2)} - ${sum.toFixed(2)}) / ${L[i][i].toFixed(2)} = ${c[i].toFixed(2)}
        </div>`;

        cBox += `c${i+1} = ${c[i].toFixed(2)}<br>`;
    }

    cBox += "</div>";
    stepsBox.innerHTML += cBox;

    let x = Array(size).fill(0);
    let xBox = `<div class="result-box"><b> X:</b><br><br>`;

    for (let i = size - 1; i >= 0; i--) {

        let sum = 0;

        for (let j = i + 1; j < size; j++) {
            sum += U[i][j] * x[j];
        }

        x[i] = (c[i] - sum) / U[i][i];

        stepsBox.innerHTML += `
        <div class="step-box">
        x${i+1} = (${c[i].toFixed(2)} - ${sum.toFixed(2)}) / ${U[i][i].toFixed(2)} = ${x[i].toFixed(2)}
        
        </div>`;

        xBox += `x${i+1} = ${x[i].toFixed(2)}<br>`;
    }

    xBox += "</div>";
    stepsBox.innerHTML += xBox;

    resultBox.innerHTML = "<b>Final Answer:</b><br>";
    for (let i = 0; i < size; i++) {
        resultBox.innerHTML += `x${i+1} = ${x[i].toFixed(2)}<br>`;
    }
}