function generateMatrix() {
    const size = document.getElementById("size").value;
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

function getMatrix() {
    const size = parseInt(document.getElementById("size").value);
    const rows = document.querySelectorAll(".matrix-row");

    let A = [], B = [];

    rows.forEach(row => {
        let inputs = row.querySelectorAll("input");
        let r = [];

        for (let i = 0; i < size; i++) {
            r.push(parseFloat(inputs[i].value));
        }

        A.push(r);
        B.push(parseFloat(inputs[size].value));
    });

    return { A, B };
}

function printAug(A, B, title) {

    let html = `<div class="step-box">`;
    html += `<b>${title}</b>`;
    html += `<div class="divider"></div>`;
    html += `<table>`;

    for (let i = 0; i < A.length; i++) {
        html += "<tr>";
        for (let j = 0; j < A.length; j++) {
            html += `<td>${A[i][j].toFixed(2)}</td>`;
        }
        html += `<td>${B[i].toFixed(2)}</td>`;
        html += "</tr>";
    }

    html += "</table></div>";

    document.getElementById("steps").innerHTML += html;
}

function solvePivot() {
    let { A, B } = getMatrix();
    let n = A.length;

    document.getElementById("steps").innerHTML = "";
    document.getElementById("resultBox").innerHTML = "";

    printAug(A, B, "Initial");

    for (let i = 0; i < n; i++) {

        let maxRow = i;

        for (let k = i + 1; k < n; k++) {
            if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) {
                maxRow = k;
            }
        }

        if (maxRow !== i) {
            [A[i], A[maxRow]] = [A[maxRow], A[i]];
            [B[i], B[maxRow]] = [B[maxRow], B[i]];

            printAug(A, B, `Swap R${i+1} with R${maxRow+1}`);
        }

        let pivot = A[i][i];

        for (let j = 0; j < n; j++) {
            A[i][j] /= pivot;
        }
        B[i] /= pivot;

        printAug(A, B, `R${i+1}/${pivot.toFixed(2)}`);

        for (let k = 0; k < n; k++) {
            if (k !== i) {

                let factor = A[k][i];

                for (let j = 0; j < n; j++) {
                    A[k][j] -= factor * A[i][j];
                }

                B[k] -= factor * B[i];

                let sign = factor >= 0 ? "+" : "-";

                printAug(
                    A,
                    B,
                    `${Math.abs(factor).toFixed(2)}R${i+1} ${sign} R${k+1}`
                );
            }
        }
    }

    let res = "";
    for (let i = 0; i < n; i++) {
        res += `x${i+1} = ${B[i].toFixed(3)}<br>`;
    }

    document.getElementById("resultBox").innerHTML = res;
}

window.onload = generateMatrix;