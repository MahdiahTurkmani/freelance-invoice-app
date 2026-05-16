// CLIENTS
export let clients =
  JSON.parse(localStorage.getItem("clients"))
  || [];

// INVOICES
export let invoices =
  JSON.parse(localStorage.getItem("invoices"))
  || [];