var map = L.map('map').setView([19.75, 75.71], 7);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        let parameters = [];

        function addParameterRow() {
            if (parameters.length >= 10) return alert("Maximum 10 parameters allowed.");
            const table = document.getElementById("param-table");
            const row = document.createElement("tr");
            const index = parameters.length;
            row.innerHTML = `
                <td><input type="text" placeholder="Parameter ${index + 1}" onchange="updateParameter(${index}, this.value)"></td>
                <td><button type="button" onclick="removeParameter(${index})">Remove</button></td>
            `;
            parameters.push("");
            table.appendChild(row);
        }

        function updateParameter(index, value) {
            parameters[index] = value.trim();
        }

        function removeParameter(index) {
            parameters.splice(index, 1);
            document.getElementById("param-table").deleteRow(index + 1);
            renderMatrix();
        }

        function generateMatrix() {
            if (parameters.length < 2 || parameters.some(p => p === "")) {
                return alert("Please fill in all parameter names (minimum 2).");
            }
            renderMatrix();
        }

        function renderMatrix() {
            const container = document.getElementById("matrix-container");
            container.innerHTML = "";
            let html = `<table border='1'><tr><th></th>`;
            parameters.forEach(p => html += `<th>${p}</th>`);
            html += `</tr>`;
            for (let i = 0; i < parameters.length; i++) {
                html += `<tr><th>${parameters[i]}</th>`;
                for (let j = 0; j < parameters.length; j++) {
                    if (i === j) {
                        html += `<td><input type='number' value='1' disabled></td>`;
                    } else if (i < j) {
                        html += `<td><input type='number' step='0.01' min='0.1' max='9' name='a_${i}_${j}' value='1'></td>`;
                    } else {
                        html += `<td id='sym_a_${i}_${j}'>-</td>`;
                    }
                }
                html += `</tr>`;
            }
            html += `</table>`;
            container.innerHTML = html;
        }

        function calculateWeights() {
            const n = parameters.length;
            let matrix = Array.from({ length: n }, () => Array(n).fill(1));
            for (let i = 0; i < n; i++) {
                for (let j = i + 1; j < n; j++) {
                    const val = parseFloat(document.querySelector(`[name='a_${i}_${j}']`).value);
                    matrix[i][j] = val;
                    matrix[j][i] = 1 / val;
                }
            }
            const sums = matrix.reduce((acc, row) => row.map((val, i) => acc[i] + val), Array(n).fill(0));
            const normMatrix = matrix.map(row => row.map((val, i) => val / sums[i]));
            const weights = normMatrix.map(row => row.reduce((a, b) => a + b) / n);

            let output = "";
            parameters.forEach((p, i) => output += `<div class='weight-entry'><span>${p}</span><span>${weights[i].toFixed(3)}</span></div>`);
            document.getElementById("weights-output").innerHTML = output;
        }