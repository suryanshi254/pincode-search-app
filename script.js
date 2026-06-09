const pincodeInput = document.getElementById("pincode");
const searchBtn = document.getElementById("searchBtn");
const error = document.getElementById("error");
const resultBody = document.getElementById("resultBody");
const resultCount = document.getElementById("resultCount");
const resultsSection = document.getElementById("resultsSection");

searchBtn.addEventListener("click", searchPincode);

pincodeInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        searchPincode();
    }
});

async function searchPincode() {

    const pincode = pincodeInput.value.trim();

    error.textContent = "";
    resultsSection.classList.add("hidden");
    resultBody.innerHTML = "";

    // Validation
    if (!pincode) {
        error.textContent = "PIN Code is required";
        return;
    }

    if (!/^\d{6}$/.test(pincode)) {
        error.textContent =
            "Please enter a valid 6-digit numeric PIN Code";
        return;
    }

    try {

        const response = await fetch(
            `https://api.postalpincode.in/pincode/${pincode}`
        );

        const data = await response.json();

        if (
            data[0].Status === "Error" ||
            !data[0].PostOffice
        ) {
            error.textContent = "No records found";
            return;
        }

        const offices = data[0].PostOffice;

        resultCount.textContent = offices.length;

        offices.forEach(postOffice => {

            const row = `
                <tr>
                    <td>${postOffice.Name}</td>
                    <td>${postOffice.District}</td>
                    <td>${postOffice.State}</td>
                </tr>
            `;

            resultBody.innerHTML += row;
        });

        resultsSection.classList.remove("hidden");

    }
    catch (err) {
        error.textContent =
            "Failed to fetch data. Please try again later.";
    }
}