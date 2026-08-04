// ===== Get elements from the page =====
var submitBtn = document.getElementById("submit-btn");
var form = document.getElementById("input-form");
var modal = document.getElementById("prediction-modal");
var modalContainer = document.getElementById("prediction-container");

// ===== Add click listener to the submit button =====
submitBtn.addEventListener("click", function () {
  // ===== Get all input values =====
  var totalAssets = document.getElementById("total-assets").value;
  var roa = document.getElementById("roa-input").value;
  var roe = document.getElementById("roe-input").value;
  var npl = document.getElementById("npl-input").value;
  var car = document.getElementById("car-input").value;
  var profitMargin = document.getElementById("profit-margin").value;
  var debtRatio = document.getElementById("debt-ratio").value;
  var netProfit = document.getElementById("net-profit").value;
  var shareholderEquity = document.getElementById("shareholders-equity").value;

  // ===== Check if all fields are filled =====
  if (
    totalAssets === "" ||
    roa === "" ||
    roe === "" ||
    npl === "" ||
    car === "" ||
    profitMargin === "" ||
    debtRatio === "" ||
    netProfit === "" ||
    shareholderEquity === ""
  ) {
    alert("Please fill in all the input fields before running the prediction.");
    return;
  }

  // ===== Build the data to send =====
  var data = {
    total_assets: parseFloat(totalAssets),
    roa: parseFloat(roa),
    roe: parseFloat(roe),
    npl: parseFloat(npl),
    car: parseFloat(car),
    profit_margin: parseFloat(profitMargin),
    debt_ratio: parseFloat(debtRatio),
    net_profit: parseFloat(netProfit),
    shareholder_equity: parseFloat(shareholderEquity)
  };

  // ===== Disable button while waiting =====
  submitBtn.disabled = true;
  submitBtn.textContent = "Predicting...";

  // Send the data to the backend =====
  fetch("http://127.0.0.1:8000/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (result) {
      showResult(result);
    })
    .catch(function (error) {
      alert("Something went wrong. Make sure the server is running.");
      console.log(error);
    })
    .finally(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "Run Prediction Model";
    });
});


function showResult(result) {
  var prediction = result.prediction;
  var probability = result.bankruptcy_probability;
  var percent = (probability * 100).toFixed(2);

  // 0 = low risk (not bankrupt), 1 = high risk (bankrupt)
  if (prediction === 0) {
    modalContainer.className = "prediction-container success";
    modalContainer.innerHTML =
      '<div class="result-icon">' +
      '<img src="icons/check_icon.svg" alt="Low risk">' +
      "</div>" +
      '<h2 class="result-title">LOW RISK</h2>' +
      '<p class="result-subtitle">The bank is not likely to go bankrupt.</p>' +
      '<div class="probability-box">' +
      '<div class="prob-label">Bankruptcy Probability</div>' +
      '<div class="prob-value">' + percent + "%</div>" +
      "</div>" +
      '<button class="close-btn" id="close-btn">Close</button>';
  } else {
    modalContainer.className = "prediction-container warning";
    modalContainer.innerHTML =
      '<div class="result-icon">' +
      '<img src="icons/warning_icon.svg" alt="High risk">' +
      "</div>" +
      '<h2 class="result-title">HIGH RISK</h2>' +
      '<p class="result-subtitle">The bank is likely to go bankrupt.</p>' +
      '<div class="probability-box">' +
      '<div class="prob-label">Bankruptcy Probability</div>' +
      '<div class="prob-value">' + percent + "%</div>" +
      "</div>" +
      '<button class="close-btn" id="close-btn">Close</button>';
  }

  // Show the modal
  modal.classList.add("show");

  // Add click listener to the close button
  var closeBtn = document.getElementById("close-btn");
  closeBtn.addEventListener("click", function () {
    modal.classList.remove("show");
  });
}

//  Close modal when clicking outside of it 
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

