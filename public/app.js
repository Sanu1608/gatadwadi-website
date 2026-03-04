const notificationEl = document.getElementById("notification");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function showNotification(message, type = "success") {
  if (!notificationEl) return;

  const cls = type === "success" ? "alert alert-success" : "alert alert-error";
  notificationEl.innerHTML = `<div class="${cls}">${message}</div>`;

  if (type === "success") {
    setTimeout(() => {
      notificationEl.innerHTML = "";
    }, 5000);
  }
}

function setupTabs() {
  const buttons = document.querySelectorAll(".tab-button");
  const cards = document.querySelectorAll(".card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      cards.forEach((card) => {
        card.classList.toggle("active", card.id === `tab-${tab}`);
      });
      notificationEl.innerHTML = "";
    });
  });
}

async function submitPayment(form, type) {
  const formData = new FormData(form);
  const payload = {
    type,
    name: formData.get("name")?.toString().trim(),
    mobile: formData.get("mobile")?.toString().trim(),
    houseNumber: formData.get("houseNumber")?.toString().trim(),
    year: Number(formData.get("year")),
    amount: Number(formData.get("amount")),
    paymentMode: formData.get("paymentMode")?.toString(),
    transactionId: formData.get("transactionId")?.toString().trim(),
    remarks: formData.get("remarks")?.toString().trim()
  };

  if (!payload.name || !payload.amount || !payload.year) {
    showNotification("Please fill required fields (Name, Year, Amount).", "error");
    return;
  }

  try {
    const res = await fetch("/api/payment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.message || "Failed to submit payment.");
    }

    form.reset();
    showNotification(data.message || "Payment submitted successfully.");
  } catch (err) {
    console.error(err);
    showNotification(err.message || "Something went wrong. Please try again.", "error");
  }
}

async function submitComplaint(form) {
  const formData = new FormData(form);
  const payload = {
    name: formData.get("name")?.toString().trim(),
    mobile: formData.get("mobile")?.toString().trim(),
    subject: formData.get("subject")?.toString().trim(),
    category: formData.get("category")?.toString(),
    description: formData.get("description")?.toString().trim()
  };

  if (!payload.subject || !payload.description) {
    showNotification("Please fill required fields (Subject and Complaint Details).", "error");
    return;
  }

  try {
    const res = await fetch("/api/complaint", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (!res.ok || !data.ok) {
      throw new Error(data.message || "Failed to submit complaint.");
    }

    form.reset();
    showNotification(data.message || "Complaint submitted successfully.");
  } catch (err) {
    console.error(err);
    showNotification(err.message || "Something went wrong. Please try again.", "error");
  }
}

function setupForms() {
  const gharForm = document.getElementById("gharpattti-form");
  const paniForm = document.getElementById("panipatti-form");
  const complaintForm = document.getElementById("complaint-form");

  if (gharForm) {
    gharForm.addEventListener("submit", (e) => {
      e.preventDefault();
      submitPayment(gharForm, "gharpatti");
    });
  }

  if (paniForm) {
    paniForm.addEventListener("submit", (e) => {
      e.preventDefault();
      submitPayment(paniForm, "panipatti");
    });
  }

  if (complaintForm) {
    complaintForm.addEventListener("submit", (e) => {
      e.preventDefault();
      submitComplaint(complaintForm);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupTabs();
  setupForms();
});

