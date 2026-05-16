import { clients }
from "./data.js";

import { saveClients }
from "./utils.js";
import {
  showToast
}
from "./utils.js";


const searchClient =
  document.getElementById(
    "searchClient"
  );

// DOM
const clientForm =
  document.getElementById("clientForm");

const clientsTableBody =
  document.getElementById("clientsTableBody");


// FETCH RANDOM USERS


async function fetchClients() {

  
  if (clients.length > 0) {

    renderClients();
 showToast(
  "Client added successfully!",
  "success"
);
    return;
  }

  try {

    const response =
      await fetch(
        "https://randomuser.me/api/?results=5&nat=us"
      );

    const data =
      await response.json();

    // MAP USERS
    const randomClients =
      data.results.map(user => ({

        id: Date.now() + Math.random(),

        name:
          `${user.name.first} ${user.name.last}`,

        email:
          user.email,

        company:
          "Freelance Inc.",

        notes:
          "Imported from Random User API"

      }));

    // PUSH
    clients.push(...randomClients);

    // SAVE
    saveClients(clients);

    // RENDER
    renderClients();

  } catch (error) {

    console.log(
      "Error fetching clients:",
      error
    );

  }

}


// RENDER CLIENTS

function renderClients() {

  clientsTableBody.innerHTML = "";

  clients.forEach(client => {

    clientsTableBody.innerHTML += `

      <tr>

        <td>${client.name}</td>

        <td>${client.email}</td>

        <td>${client.company}</td>

        <td>

          <button
            class="action-btn edit-btn"
            data-id="${client.id}"
          >
            Edit
          </button>

          <button
            class="action-btn delete-btn"
            data-id="${client.id}"
          >
            Delete
          </button>

        </td>

      </tr>

    `;
  });

  addActionEvents();

}


// ADD CLIENT

if (clientForm) {

  clientForm.addEventListener(
    "submit",
    function (e) {

      e.preventDefault();

      // VALUES
      const name =
        document.getElementById("clientName").value;

      const email =
        document.getElementById("clientEmail").value;

      const company =
        document.getElementById("clientCompany").value;

      const notes =
        document.getElementById("clientNotes").value;

      // VALIDATION
      if (
        name === "" ||
        email === ""
      ) {

        alert(
          "Please fill required fields."
        );

        return;
      }

      // EMAIL VALIDATION
      if (!email.includes("@")) {

        alert(
          "Please enter a valid email."
        );

        return;
      }

      // OBJECT
      const client = {

        id: Date.now(),

        name,
        email,
        company,
        notes

      };

      // PUSH
      clients.push(client);

      // SAVE
      saveClients(clients);

      // RENDER
      renderClients();

      // RESET
      clientForm.reset();

    }
  );

}


// EDIT + DELETE


function addActionEvents() {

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
          clients.findIndex(
            client => client.id === id
          );

        clients.splice(index, 1);

        saveClients(clients);

        renderClients();

      }
    );

  });

  // EDIT
  const editButtons =
    document.querySelectorAll(".edit-btn");

  editButtons.forEach(button => {

    button.addEventListener(
      "click",
      function () {

        const id =
          Number(this.dataset.id);

        const client =
          clients.find(
            client => client.id === id
          );

        // PREFILL
        document.getElementById(
          "clientName"
        ).value = client.name;

        document.getElementById(
          "clientEmail"
        ).value = client.email;

        document.getElementById(
          "clientCompany"
        ).value = client.company;

        document.getElementById(
          "clientNotes"
        ).value = client.notes;

        // DELETE OLD
        const index =
          clients.findIndex(
            c => c.id === id
          );

        clients.splice(index, 1);

        saveClients(clients);

        renderClients();

      }
    );

  });

}

// INITIAL FETCH
fetchClients();


// SEARCH
if (searchClient) {

  searchClient.addEventListener(
    "input",
    function () {

      const value =
        this.value.toLowerCase();

      const filtered =
        clients.filter(client =>

          client.name
            .toLowerCase()
            .includes(value)

        );

      renderFiltered(filtered);

    }
  );

}

// FILTERED RENDER
function renderFiltered(data) {

  clientsTableBody.innerHTML = "";

  data.forEach(client => {

    clientsTableBody.innerHTML += `

      <tr>

        <td>${client.name}</td>

        <td>${client.email}</td>

        <td>${client.company}</td>

        <td>

          <button
            class="action-btn edit-btn"
            data-id="${client.id}"
          >
            Edit
          </button>

          <button
            class="action-btn delete-btn"
            data-id="${client.id}"
          >
            Delete
          </button>

        </td>

      </tr>

    `;
  });

  addActionEvents();

}