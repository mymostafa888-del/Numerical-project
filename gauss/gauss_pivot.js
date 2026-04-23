window.onload = generateMatrix;

function generateMatrix() {
    const size = parseInt(document.getElementById("size").value);
    const container = document.getElementById("matrixContainer");

    container.innerHTML = "";

    for (let i = 0; i < size; i++) {
        let row = document.createElement("div");
        row.className = "matrix-row";

        for (let j = 0; j < size; j++) {
            let input = document.createElement("input");
            input.type = "number";
            row.appendChild(input);
        }

        let b = document.createElement("input");
        b.type = "number";
        row.appendChild(b);

        container.appendChild(row);
    }
}

function solve() {

    const rows = document.querySelectorAll(".matrix-row");
    const n = rows.length;

    let A = [];
    let b = [];

    rows.forEach(row => {
        const inputs = row.querySelectorAll("input");

        let rowData = [];
        for (let i = 0; i < n; i++) {
            rowData.push(parseFloat(inputs[i].value));
        }

        A.push(rowData);
        b.push(parseFloat(inputs[n].value));
    });

    const stepsDiv = document.getElementById("steps");
    const resultBox = document.getElementById("result");

    stepsDiv.innerHTML = "";
    resultBox.innerHTML = "";

    function printMatrix(title) {
        let html = `<div class="step-box"><b>${title}</b><table>`;

        for (let i = 0; i < n; i++) {
            html += "<tr>";
            for (let j = 0; j < n; j++) {
                html += `<td>${A[i][j].toFixed(2)}</td>`;
            }
            html += `<td>${b[i].toFixed(2)}</td></tr>`;
        }

        html += "</table></div>";
        stepsDiv.innerHTML += html;
    }

    printMatrix("Initial Matrix");

    for (let k = 0; k < n - 1; k++) {

        let maxRow = k;

        for (let i = k + 1; i < n; i++) {
            if (Math.abs(A[i][k]) > Math.abs(A[maxRow][k])) {
                maxRow = i;
            }
        }

        if (maxRow !== k) {
            [A[k], A[maxRow]] = [A[maxRow], A[k]];
            [b[k], b[maxRow]] = [b[maxRow], b[k]];

            stepsDiv.innerHTML += `
            <div class="step-box">
            <b>P${k+1}${maxRow+1} → Swap R${k+1} with R${maxRow+1}</b>
            </div>`;

            printMatrix("After Swap");
        }

        if (A[k][k] === 0) {
            alert("Zero pivot detected!");
            return;
        }

        for (let i = k + 1; i < n; i++) {

            let m = A[i][k] / A[k][k];

            stepsDiv.innerHTML += `
            <div class="step-box">
            <b>m${i+1}${k+1} = ${m.toFixed(2)}</b><br>
            R${i+1} = R${i+1} - (${m.toFixed(2)}) R${k+1}
            </div>`;

            for (let j = k; j < n; j++) {
                A[i][j] -= m * A[k][j];
            }

            b[i] -= m * b[k];
        }

        printMatrix("After Elimination step " + (k + 1));
    }

    let x = Array(n).fill(0);

    for (let i = n - 1; i >= 0; i--) {

        let sum = 0;

        for (let j = i + 1; j < n; j++) {
            sum += A[i][j] * x[j];
        }

        x[i] = (b[i] - sum) / A[i][i];

        stepsDiv.innerHTML += `
        <div class="step-box">
        x${i+1} = (${b[i].toFixed(2)} - ${sum.toFixed(2)}) / ${A[i][i].toFixed(2)} = ${x[i].toFixed(2)}
        </div>`;
    }

    for (let i = 0; i < n; i++) {
        resultBox.innerHTML += `x${i+1} = ${x[i].toFixed(2)}<br>`;
    }
}