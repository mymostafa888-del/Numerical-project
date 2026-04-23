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

function getMatrix() {
    const size = parseInt(document.getElementById("size").value);
    const rows = document.querySelectorAll(".matrix-row");

    let A = [];
    let B = [];

    rows.forEach(row => {
        const inputs = row.querySelectorAll("input");

        let rowData = [];

        for (let i = 0; i < size; i++) {
            rowData.push(parseFloat(inputs[i].value));
        }

        A.push(rowData);
        B.push(parseFloat(inputs[size].value));
    });

    return { A, B };
}

function det(matrix) {
    let n = matrix.length;

    if (n === 2) {
        return matrix[0][0]*matrix[1][1] - matrix[0][1]*matrix[1][0];
    }

    let result = 0;

    for (let i = 0; i < n; i++) {
        let sub = matrix.slice(1).map(row => row.filter((_, j) => j !== i));
        result += (i % 2 === 0 ? 1 : -1) * matrix[0][i] * det(sub);
    }

    return result;
}

function matrixHTML(m) {
    let html = "<table>";
    m.forEach(r => {
        html += "<tr>";
        r.forEach(v => {
            html += `<td>${v.toFixed(2)}</td>`;
        });
        html += "</tr>";
    });
    html += "</table>";
    return html;
}

function solveCramer() {

    const steps = document.getElementById("stepsBox");
    const result = document.getElementById("resultBox");

    steps.innerHTML = "";
    result.innerHTML = "";

    let { A, B } = getMatrix();
    let n = A.length;

    let vars = ["x", "y", "z"];

    let D = det(A);

    steps.innerHTML += `
    <div class="step-box">
        <b>Step 1: Determinant of A (D)</b><br>
        ${matrixHTML(A)}<br>
        <b>D = ${D.toFixed(3)}</b>
    </div>`;

    if (D === 0) {
        steps.innerHTML += `
        <div class="step-box">
            No unique solution
        </div>`;
        return;
    }

    let X = [];

    for (let i = 0; i < n; i++) {

        let temp = A.map(r => [...r]);

        for (let j = 0; j < n; j++) {
            temp[j][i] = B[j];
        }

        let Di = det(temp);
        let value = Di / D;

        X[i] = value;

        steps.innerHTML += `
        <div class="step-box">

            <b>Step ${i + 2}: Compute D${i + 1}</b><br><br>

            <b>Replace column ${i + 1} with B</b><br><br>

            ${matrixHTML(temp)}<br>

            <b>D${i + 1} = ${Di.toFixed(3)}</b><br>
            <b>${vars[i]} = D${i + 1} / D</b><br>
            <b>${vars[i]} = ${value.toFixed(3)}</b>

        </div>`;
    }

    result.innerHTML = `
    <div class="step-box">

        <b>Final Result</b><br><br>

        D = ${D.toFixed(3)}<br>
        x = ${X[0].toFixed(3)}<br>
        y = ${X[1].toFixed(3)}<br>
        z = ${X[2].toFixed(3)}

    </div>`;
}

window.onload = generateMatrix;