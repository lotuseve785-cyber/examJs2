"use strict";

//variables file
//-------------------------------------------------------------------
// variable sidebar
const dashboardItem = document.getElementById("dashboard-item");
const holidaysItem = document.getElementById("holidays-item");
const eventsItem = document.getElementById("events-item");
const weatherItem = document.getElementById("weather-item");
const weekendItem = document.getElementById("weekend-item");
const currencyItem = document.getElementById("currency-item");
const sunItem = document.getElementById("sun-item");
const planItem = document.getElementById("planItem");

//----------------------------------------------------------//
//main-content
//section dashboard
const dashboardView = document.getElementById("dashboard-view");
// section holidays
const holidaysView = document.getElementById("holidays-view");
// section events
const eventsView = document.getElementById("events-view");
// section weather
const weatherView = document.getElementById("weather-view");
// section weekends
const weekendsView = document.getElementById("long-weekends-view");
// section currency
const currencyView = document.getElementById("currency-view");
// section sun times
const sunView = document.getElementById("sun-times-view");
// section my plan
const planView = document.getElementById("my-plans-view");

//---------------------------------------------------------------------//
//header section
const pageTitle = document.getElementById("page-title");
const pageSubtitle = document.getElementById("page-subtitle");

//--------------------------------------------------------------//
const selectCountry = document.getElementById("global-country");

// btn explore event
const btnExplore = document.getElementById("global-search-btn");

// show this info country
const selectedInfo = document.getElementById("selected-destination");

// deleted this
const clearSelect = document.getElementById("clear-selection-btn");

const sectionCard = document.getElementById("dashboard-country-info-section");

const noInfo = document.getElementById("no-info");
const flag = document.getElementById("selected-country-flag");

const countryNameSelect = document.getElementById("selected-country-name");

const yearSelect = document.getElementById("global-year");
const name = document.getElementById("nameCountry");
const cardEvent = document.getElementById("events-contents");

//----------------------------------------------------//
//==================//
//Holidays
const holidayContent = document.getElementById("holidays-content");

//==================//
const eventsCard = document.getElementById("events-content");

//===========================//
//weekend section
const weekEndCard = document.getElementById("view-header-card");
const lwContent = document.getElementById("lw-content");

//=============================//
//currency
const currencyCard = document.getElementById("currency-converter-card");

const amountInput = document.getElementById("currency-amount");
const fromCurrency = document.getElementById("currency-from");
const toCurrency = document.getElementById("currency-to");
const convertBtn = document.getElementById("convert-btn");
const swapBtn = document.getElementById("swap-currencies-btn");
//=================================================================================

function hideAllViews() {
  dashboardView.classList.remove("active");
  holidaysView.classList.remove("active");
  eventsView.classList.remove("active");
  weatherView.classList.remove("active");
  weekendsView.classList.remove("active");
  currencyView.classList.remove("active");
  sunView.classList.remove("active");
  planView.classList.remove("active");
}


holidaysItem.addEventListener("click", function () {
  hideAllViews();
  holidaysView.classList.add("active");
  window.location.hash = "holidays";
});
dashboardItem.addEventListener("click", function () {
  hideAllViews();
  dashboardView.classList.add("active");
  window.location.hash = "dashboard";
});
eventsItem.addEventListener("click", function () {
  hideAllViews();
  eventsView.classList.add("active");
  window.location.hash = "events";
});
weatherItem.addEventListener("click", function () {
  hideAllViews();
  weatherView.classList.add("active");
  window.location.hash = "weather";
});
weekendItem.addEventListener("click", function () {
  hideAllViews();
  weekendsView.classList.add("active");
  window.location.hash = "weekends";
});
currencyItem.addEventListener("click", function () {
  hideAllViews();
  currencyView.classList.add("active");
  window.location.hash = "currency";
});
sunItem.addEventListener("click", function () {
  hideAllViews();
  sunView.classList.add("active");
  window.location.hash = "suntime";
});
planItem.addEventListener("click", function () {
  hideAllViews();
  planView.classList.add("active");
  window.location.hash = "plan";
});

//===============================================================
function getCountry() {
  const countryName = selectCountry.options[selectCountry.selectedIndex].text;
  const countryCode = selectCountry.value.toLowerCase();
  flag.src = `https://flagcdn.com/w80/${countryCode}.png`;

  document.getElementById("selected-country-name").textContent = countryName;
  document.getElementById("selected-city-name").textContent = countryCode;
}
//====================================================
// data information about country
// api data information
// event button explore event
btnExplore.addEventListener("click", function () {
  const year = yearSelect.value;
  const countryName = selectCountry.options[selectCountry.selectedIndex].text;
  document.getElementById("nameCountry").textContent = countryName;
  selectedInfo.classList.remove("hidden");
  sectionCard.classList.remove("hidden");
  getCountry();
  getHolidays();
  eventsData();
  getWeekend();
  getCurrency();
});
// clear btn
clearSelect.addEventListener("click", function () {
  selectedInfo.classList.add("hidden");
});

console.log("hello");
//================================================================================
//ApI data country
async function displayCountry() {
  var response = await fetch("https://date.nager.at/api/v3/AvailableCountries");
  var mydata = await response.json();
  console.log(mydata);
  country(mydata);
}
displayCountry();
// function data country display in select
function country(data) {
  let box = "";
  for (let i = 0; i < data.length; i++) {
    box += `
<option value="${data[i].countryCode}">
    ${data[i].name}
</option>
`;
  }
  document.getElementById("global-country").innerHTML = box;
}
//========================================================
//holidays
//Api Holidays
async function getHolidays() {
  const countryCode = selectCountry.value;
  const year = yearSelect.value;
  var response = await fetch(
    `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`,
  );
  var data = await response.json();
  cardsHoliday(data);
}

//display cards holiday
function cardsHoliday(data) {
  let boxHoliday = "";

  data.forEach(function (holiday) {
    const date = new Date(holiday.date);

    const day = date.getDate();

    const month = date.toLocaleString("en-US", {
      month: "short",
    });

    const weekDay = date.toLocaleString("en-US", {
      weekday: "long",
    });

    boxHoliday += `
        <div class="holiday-card">

            <div class="holiday-card-header">
                <div class="holiday-date-box">
                    <span class="day">${day}</span>
                    <span class="month">${month}</span>
                </div>

                <button class="holiday-action-btn">
                    <i class="fa-regular fa-heart"></i>
                </button>
            </div>

            <h3>${holiday.localName}</h3>

            <p class="holiday-name">${holiday.name}</p>

            <div class="holiday-card-footer">
                <span class="holiday-day-badge">
                    <i class="fa-regular fa-calendar"></i>
                    ${weekDay}
                </span>

                <span class="holiday-type-badge">
                    ${holiday.types[0]}
                </span>
            </div>

        </div>
        `;
  });

  document.getElementById("holidays-content").innerHTML = boxHoliday;
}
//====================================================
//events section
//Api data Events
async function eventsData() {
  const countryCode = selectCountry.value;

  let response = await fetch(
    `https://app.ticketmaster.com/discovery/v2/events.json?apikey=HrFGaIJimIGWQuyYDvowBFgcaiL8kLOE&countryCode=${countryCode}`,
  );
  let data = await response.json();
  console.log(data);
  const events = data._embedded?.events || [];
  cardsEvents(events);
}

function cardsEvents(events) {
  let boxEvent = "";

  events.forEach((event) => {
    const image = event.images?.[0]?.url;
    const date = event.dates?.start?.localDate;
    const time = event.dates?.start?.localTime;
    const venue = event._embedded?.venues?.[0];

    boxEvent += `
      <div class="event-card">
        <div class="event-card-image">
          <img src="${image}" alt="${event.name}" />

          <span class="event-card-category">
            ${event.classifications?.[0]?.segment?.name || "Event"}
          </span>
        </div>

        <div class="event-card-body">
          <h3>${event.name}</h3>

          <div class="event-card-info">
            <div>
              <i class="fa-regular fa-calendar"></i>
              ${date || "No date"} ${time ? "at " + time : ""}
            </div>

            <div>
              <i class="fa-solid fa-location-dot"></i>
              ${venue?.name || "No venue"}, ${venue?.city?.name || ""}
            </div>
          </div>
        </div>
      </div>
    `;
  });

  document.getElementById("events-content").innerHTML = boxEvent;
}

//=======================================================
//Api Weather

//==================================//
//Weekend section
async function getWeekend() {
  const year = yearSelect.value;
  const countryCode = selectCountry.value;

  const response = await fetch(
    `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`,
  );

  var data = await response.json();

  console.log(data);
  displayLongWeekends(data);
}

function displayLongWeekends(data) {
  let box = "";

  data.forEach((weekend, index) => {
    const start = new Date(weekend.startDate);
    const end = new Date(weekend.endDate);

    const startMonth = start.toLocaleString("en-US", { month: "short" });
    const endMonth = end.toLocaleString("en-US", { month: "short" });

    const message = weekend.needBridgeDay
      ? "Requires taking a bridge day off"
      : "No extra days off needed!";

    const className = weekend.needBridgeDay ? "warning" : "success";

    const icon = weekend.needBridgeDay ? "fa-info-circle" : "fa-check-circle";

    box += `
      <div class="lw-card">

        <div class="lw-card-header">

          <span class="lw-badge">
            <i class="fa-solid fa-calendar-days"></i>
            ${weekend.dayCount} Days
          </span>

          <button class="holiday-action-btn" id="btn-heart'>
            <i class="fa-regular fa-heart"></i>
          </button>

        </div>

        <h3>Long Weekend #${index + 1}</h3>

        <div class="lw-dates">
          <i class="fa-regular fa-calendar"></i>
          ${startMonth} ${start.getDate()} - ${endMonth} ${end.getDate()}, ${start.getFullYear()}
        </div>

        <div class="lw-info-box ${className}">
          <i class="fa-solid ${icon}"></i>
          ${message}
        </div>

      </div>
    `;
  });

  document.getElementById("lw-content").innerHTML = box;
  const btnHeart = document.getElementById("btn-heart");
  btnHeart.addEventListener("click",function () {
    
  })
}
//==========================//
//currency
async function getCurrency() {
  const response = await fetch(
    "https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/latest/USD",
  );

  const data = await response.json();

  console.log(data);
}

async function loadCurrencies() {
  const response = await fetch(
    "https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/latest/USD",
  );

  const data = await response.json();

  const from = document.getElementById("currency-from");
  const to = document.getElementById("currency-to");

  let options = "";

  for (let code in data.conversion_rates) {
    options += `<option value="${code}">${code}</option>`;
  }

  from.innerHTML = options;
  to.innerHTML = options;

  from.value = "USD";
  to.value = "EGP";
}
loadCurrencies();

convertBtn.addEventListener("click", convertCurrency);

async function convertCurrency() {
  const amount = amountInput.value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  const response = await fetch(
    `https://v6.exchangerate-api.com/v6/843423329ce16689f3eb3dbb/pair/${from}/${to}/${amount}`,
  );

  const data = await response.json();

  document.querySelector(".conversion-from .amount").textContent = amount;
  document.querySelector(".conversion-from .currency-code").textContent = from;

  document.querySelector(".conversion-to .amount").textContent =
    data.conversion_result.toFixed(2);

  document.querySelector(".conversion-to .currency-code").textContent = to;

  document.querySelector(".exchange-rate-info p").textContent =
    `1 ${from} = ${data.conversion_rate} ${to}`;

  document.querySelector(".exchange-rate-info small").textContent =
    "Live Exchange Rate";
}

swapBtn.addEventListener("click", () => {
  let temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;
});
document.getElementById("currency-result").style.display = "block";
//=====================================================================
