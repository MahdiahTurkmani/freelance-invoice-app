// SAVE CLIENTS
export function saveClients(clients) {

  localStorage.setItem(
    "clients",
    JSON.stringify(clients)
  );

}

// SAVE INVOICES
export function saveInvoices(invoices) {

  localStorage.setItem(
    "invoices",
    JSON.stringify(invoices)
  );

}

// FETCH QUOTE
export async function fetchQuote() {

  try {

    const response =
      await fetch(
        "https://zenquotes.io/api/quotes"
      );

    const data =
      await response.json();

    return data[0];

  } catch (error) {

    console.log(error);

    return {
      q: "Stay focused and keep building.",
      a: "Unknown"
    };

  }

}

// TOAST
export function showToast(
  message,
  type = "info"
) {

  const toastContainer =
    document.getElementById(
      "toastContainer"
    );

  if (!toastContainer) return;

  // CREATE
  const toast =
    document.createElement("div");

  toast.classList.add(
    "toast",
    type
  );

  toast.textContent =
    message;

  // APPEND
  toastContainer.appendChild(
    toast
  );

  // REMOVE
  setTimeout(() => {

    toast.remove();

  }, 3500);

}