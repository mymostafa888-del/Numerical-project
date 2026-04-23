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

    function box(title, content) {
        return `
        <div class="step-box">
            <div class="matrix-title">${title}</div>
            ${content}
        </div>`;
    }

    function printMatrix(title, M) {
        let html = `<table class="matrix-table">`;
        for (let i = 0; i < size; i++) {
            html += "<tr>";
            for (let j = 0; j < size; j++) {
                html += `<td>${M[i][j].toFixed(2)}</td>`;
            }
            html += "</tr>";
        }
        html += "</table>";

        stepsBox.innerHTML += box(title, html);
    }

    function printSwap(pivotRow, targetRow) {
        stepsBox.innerHTML += box(
            `P${targetRow + 1}${pivotRow + 1}`,
            `Swap R${pivotRow + 1} ↔ R${targetRow + 1}`
        );
    }

    function printElimination(i, k, m) {
        stepsBox.innerHTML += box(
            `Elimination`,
            `m${i + 1}${k + 1} = ${m.toFixed(2)}<br>
             R${i + 1} = R${i + 1} - (${m.toFixed(2)})R${k + 1}`
        );
    }

    printMatrix("Initial Matrix", U);

    // ===================== PIVOT =====================
    for (let k = 0; k < size - 1; k++) {

        let maxRow = k;

        for (let i = k + 1; i < size; i++) {
            if (Math.abs(U[i][k]) > Math.abs(U[maxRow][k])) {
                maxRow = i;
            }
        }

        // swap + P notation
        if (maxRow !== k) {
            [U[k], U[maxRow]] = [U[maxRow], U[k]];
            [b[k], b[maxRow]] = [b[maxRow], b[k]];

            for (let j = 0; j < k; j++) {
                [L[k][j], L[maxRow][j]] = [L[maxRow][j], L[k][j]];
            }

            printSwap(k, maxRow);
            printMatrix("U after swap", U);
        }

        // elimination
        for (let i = k + 1; i < size; i++) {

            let m = U[i][k] / U[k][k];
            L[i][k] = m;

            printElimination(i, k, m);

            for (let j = 0; j < size; j++) {
                U[i][j] -= m * U[k][j];
            }
        }

        printMatrix(`U after step ${k + 1}`, U);
    }

    printMatrix(" L Matrix", L);
    printMatrix(" U Matrix", U);

    let c = Array(size).fill(0);

    stepsBox.innerHTML += box("(LC = B)", "");

    for (let i = 0; i < size; i++) {

        let sum = 0;
        for (let j = 0; j < i; j++) {
            sum += L[i][j] * c[j];
        }

        c[i] = (b[i] - sum) / L[i][i];

        stepsBox.innerHTML += box(
            `c${i + 1}`,
            `c${i + 1} = (${b[i].toFixed(2)} - ${sum.toFixed(2)}) / ${L[i][i].toFixed(2)} = ${c[i].toFixed(2)}`
        );
    }

    let x = Array(size).fill(0);

    stepsBox.innerHTML += box(" (UX = C)", "");

    for (let i = size - 1; i >= 0; i--) {

        let sum = 0;
        for (let j = i + 1; j < size; j++) {
            sum += U[i][j] * x[j];
        }

        x[i] = (c[i] - sum) / U[i][i];

        stepsBox.innerHTML += box(
            `x${i + 1}`,
            `x${i + 1} = (${c[i].toFixed(2)} - ${sum.toFixed(2)}) / ${U[i][i].toFixed(2)} = ${x[i].toFixed(2)}`
        );
    }

    resultBox.innerHTML = "<b>Final Answer:</b><br>";
    for (let i = 0; i < size; i++) {
        resultBox.innerHTML += `x${i + 1} = ${x[i].toFixed(2)}<br>`;
    }
}