const findParkingButton = document.querySelector(".find-btn");

const homeSection = document.querySelector(".hero");

const parkingResults = document.querySelector("#parkingResults");

const backButton = document.querySelector("#backBtn");

const stationSelect = document.querySelector("#station");

const selectedStation = document.querySelector("#selectedStation");


findParkingButton.addEventListener("click", function () {

    const station = stationSelect.value;

    if (station === "") {

        alert("Please select a Metro station first.");

        return;
    }


    const stationName =
        stationSelect.options[
            stationSelect.selectedIndex
        ].text;


    selectedStation.textContent = stationName;


    homeSection.style.display = "none";

    parkingResults.style.display = "block";

});


backButton.addEventListener("click", function () {

    parkingResults.style.display = "none";

    homeSection.style.display = "flex";

});