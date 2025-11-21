var map = L.map('map').setView([19.75, 75.71], 7);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        let rowCount = 0;
        function addRasterRow() {
            if (rowCount >= 10) return alert("Maximum 10 rasters allowed.");
            const tbody = document.getElementById('raster-rows');
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><input type="file" accept=".tif,.tiff" name="raster${rowCount}" /></td>
                <td><input type="number" name="weight${rowCount}" min="0" max="100" value="0" /></td>
            `;
            tbody.appendChild(row);
            rowCount++;
        }

        function submitAHP() {
            const form = document.getElementById('overlay-form');
            const data = new FormData(form);
            let totalWeight = 0;
            for (let pair of data.entries()) {
                if (pair[0].includes("weight")) {
                    totalWeight += parseFloat(pair[1]);
                }
            }
            if (totalWeight !== 100) {
                alert("Total weight must equal 100%");
                return;
            }
            alert("Files and weights are ready to be processed.");
            // Send data to backend (e.g., using fetch)
        }

        // Add one default row
        addRasterRow();