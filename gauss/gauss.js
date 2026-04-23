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
            input.required = true;
            row.appendChild(input);
        }

        let b = document.createElement("input");
        b.type = "number";
        b.required = true;
        row.appendChild(b);

        container.appendChild(row);
    }
}

function solve() {

    const inputs = document.querySelectorAll("#matrixContainer input");

    for (let input of inputs) {
        if (input.value === "") {
            alert("Please fill all fields");
            return;
        }
    }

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

    function printMatrix(title, A, b) {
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

    printMatrix("Initial Matrix", A, b);

    for (let k = 0; k < n - 1; k++) {

        if (A[k][k] === 0) {
            alert("Division by zero! Pivot is zero.");
            return;
        }

        for (let i = k + 1; i < n; i++) {

            let m = A[i][k] / A[k][k];

            for (let j = k; j < n; j++) {
                A[i][j] -= m * A[k][j];
            }

            b[i] -= m * b[k];

            stepsDiv.innerHTML += `
            <div class="step-box">
            <b>R${i+1} = R${i+1} - (${m.toFixed(2)}) R${k+1}</b>
            </div>`;
        }

        printMatrix("After elimination step " + (k+1), A, b);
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

window.onload = generateMatrix;