import { clients, invoices }
from "./data.js";


import {
  fetchQuote,
  showToast
}
from "./utils.js";

// DOM
const totalClients =
  document.getElementById("totalClients");

const totalInvoices =
  document.getElementById("totalInvoices");

const totalRevenue =
  document.getElementById("totalRevenue");

const paidInvoices =
  document.getElementById("paidInvoices");

// STATS
if (totalClients) {

  totalClients.textContent =
    clients.length;

}

if (totalInvoices) {

  totalInvoices.textContent =
    invoices.length;

}

// TOTAL REVENUE
const revenue =
  invoices.reduce(
    (sum, invoice) =>
      sum + Number(invoice.amount),
    0
  );

if (totalRevenue) {

  totalRevenue.textContent =
    `$${revenue}`;

}

// PAID
const paid =
  invoices.filter(
    invoice => invoice.status === "Paid"
  );

if (paidInvoices) {

  paidInvoices.textContent =
    paid.length;

}

// QUOTE
async function loadQuote() {

  const quote =
    await fetchQuote();

  document.getElementById("quoteText")
    .textContent = quote.q;

  document.getElementById("quoteAuthor")
    .textContent =
      `— ${quote.a || "Unknown"}`;

}

loadQuote();
// RECENT INVOICES
const recentInvoices =
  document.getElementById(
    "recentInvoices"
  );

if (recentInvoices) {

  const latestInvoices =
    invoices.slice(-5).reverse();

  latestInvoices.forEach(invoice => {

    const client =
      clients.find(
        c => c.id == invoice.clientId
      );

    recentInvoices.innerHTML += `

      <div class="dashboard-item">

        <div class="item-left">

          <h4>
            ${invoice.service}
          </h4>

          <span>
            ${client
              ? client.name
              : "Unknown"}
          </span>

        </div>

        <div class="item-right">

          $${invoice.amount}

        </div>

      </div>

    `;
  });

}
// RECENT CLIENTS
const recentClients =
  document.getElementById(
    "recentClients"
  );

if (recentClients) {

  const latestClients =
    clients.slice(-5).reverse();

  latestClients.forEach(client => {

    recentClients.innerHTML += `

      <div class="dashboard-item">

        <div class="item-left">

          <h4>
            ${client.name}
          </h4>

          <span>
            ${client.email}
          </span>

        </div>

        <div class="item-right">

          ${client.company}

        </div>

      </div>

    `;
  });

}

// THEME TOGGLE
const themeToggle =
  document.getElementById(
    "themeToggle"
  );

// LOAD SAVED THEME
const savedTheme =
  localStorage.getItem("theme");

if (savedTheme === "light") {

  document.body.classList.add(
    "light-mode"
  );

}

// TOGGLE
if (themeToggle) {

  themeToggle.addEventListener(
    "click",
    function () {

      document.body.classList.toggle(
        "light-mode"
      );

      // SAVE
      if (
        document.body.classList.contains(
          "light-mode"
        )
      ) {

        localStorage.setItem(
          "theme",
          "light"
        );

      } else {

        localStorage.setItem(
          "theme",
          "dark"
        );

      }
showToast(
  "Theme updated!",
  "info"
);
    }
  );

}
