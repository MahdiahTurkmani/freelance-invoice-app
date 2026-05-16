import {
  clients,
  invoices
}
from "./data.js";

import {
  saveInvoices
}
from "./utils.js";

import {
  saveInvoices,
  showToast
}
from "./utils.js";
// DOM
const invoiceForm =
  document.getElementById("invoiceForm");

const invoiceClient =
  document.getElementById("invoiceClient");

const invoiceTableBody =
  document.getElementById("invoiceTableBody");


// LOAD CLIENTS INTO SELECT

function loadClients() {

  invoiceClient.innerHTML =
    `<option value="">
      Select Client
    </option>`;

  clients.forEach(client => {

    invoiceClient.innerHTML += `

      <option value="${client.id}">

        ${client.name}

      </option>

    `;

  });

}


// RENDER INVOICES

function renderInvoices() {

  invoiceTableBody.innerHTML = "";

  invoices.forEach(invoice => {

    // FIND CLIENT
    const client =
      clients.find(
        c => c.id == invoice.clientId
      );

    invoiceTableBody.innerHTML += `

      <tr>

        <td>
          ${client ? client.name : "Unknown"}
        </td>

        <td>
          ${invoice.service}
        </td>

        <td>
          $${invoice.amount}
        </td>

        <td class="${
          invoice.status === "Paid"
          ? "paid"
          : "unpaid"
        }">

          ${invoice.status}

        </td>

        <td>
          ${invoice.date}
        </td>

        <td>

          <button
            class="toggle-btn"
            data-id="${invoice.id}"
          >

            Toggle

          </button>

          <button
            class="action-btn edit-btn"
            data-id="${invoice.id}"
          >

            Edit

          </button>

          <button
            class="action-btn delete-btn"
            data-id="${invoice.id}"
          >

            Delete

          </button>

        </td>

      </tr>

    `;
  });

  addInvoiceEvents();

}

showToast(
  "Invoice created!",
  "success"
);

// CREATE INVOICE


if (invoiceForm) {

  invoiceForm.addEventListener(
    "submit",
    function (e) {

      e.preventDefault();

      // VALUES
      const clientId =
        invoiceClient.value;

      const service =
        document.getElementById(
          "serviceTitle"
        ).value;

      const description =
        document.getElementById(
          "invoiceDescription"
        ).value;

      const amount =
        document.getElementById(
          "invoiceAmount"
        ).value;

      const date =
        document.getElementById(
          "invoiceDate"
        ).value;

      // VALIDATION
      if (
        clientId === "" ||
        service === "" ||
        amount === "" ||
        date === ""
      ) {

        alert(
          "Please fill all required fields."
        );

        return;
      }

      // AMOUNT VALIDATION
      if (amount <= 0) {

        alert(
          "Amount must be greater than 0."
        );

        return;
      }

      // INVOICE OBJECT
      const invoice = {

        id: Date.now(),

        clientId,

        service,

        description,

        amount,

        date,

        status: "Unpaid"

      };

      // PUSH
      invoices.push(invoice);

      // SAVE
      saveInvoices(invoices);

      // RENDER
      renderInvoices();

      // RESET
      invoiceForm.reset();

    }
  );

}


// EVENTS

function addInvoiceEvents() {

  // DELETE
  const deleteButtons =
    document.querySelectorAll(".delete-btn");

  deleteButtons.forEach(button => {

    button.addEventListener(
      "click",
      function () {

        const id =
          Number(this.dataset.id);

        const index =
          invoices.findIndex(
            invoice => invoice.id === id
          );

        invoices.splice(index, 1);

        saveInvoices(invoices);

        renderInvoices();

      }
    );

  });
showToast(
  "Invoice deleted.",
  "error"
);
  // EDIT
  const editButtons =
    document.querySelectorAll(".edit-btn");

  editButtons.forEach(button => {

    button.addEventListener(
      "click",
      function () {

        const id =
          Number(this.dataset.id);

        const invoice =
          invoices.find(
            inv => inv.id === id
          );

        // PREFILL
        invoiceClient.value =
          invoice.clientId;

        document.getElementById(
          "serviceTitle"
        ).value =
          invoice.service;

        document.getElementById(
          "invoiceDescription"
        ).value =
          invoice.description;

        document.getElementById(
          "invoiceAmount"
        ).value =
          invoice.amount;

        document.getElementById(
          "invoiceDate"
        ).value =
          invoice.date;

        // REMOVE OLD
        const index =
          invoices.findIndex(
            inv => inv.id === id
          );

        invoices.splice(index, 1);

        saveInvoices(invoices);

        renderInvoices();

      }
    );

  });

  // TOGGLE STATUS
  const toggleButtons =
    document.querySelectorAll(".toggle-btn");

  toggleButtons.forEach(button => {

    button.addEventListener(
      "click",
      function () {

        const id =
          Number(this.dataset.id);

        const invoice =
          invoices.find(
            inv => inv.id === id
          );

        invoice.status =
          invoice.status === "Paid"
          ? "Unpaid"
          : "Paid";

        saveInvoices(invoices);

        renderInvoices();

      }
    );

  });

}
showToast(
  "Invoice status updated.",
  "info"
);

// INIT
loadClients();

renderInvoices();