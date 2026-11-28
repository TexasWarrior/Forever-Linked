
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("show");
});

document.getElementById("year").textContent =
  new Date().getFullYear();

document.getElementById("partyForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("partyName").value.trim();
  const phone = document.getElementById("partyPhone").value.trim();
  const email = document.getElementById("partyEmail").value.trim();
  const location = document.getElementById("partyLocation").value.trim();
  const date = document.getElementById("partyDate").value;
  const guests = Number(document.getElementById("partyGuests").value);
  const notes = document.getElementById("partyNotes").value.trim();

  if (guests < 6) {
    alert("Jewelry parties require at least 6 paying guests.");
    return;
  }

  const message =
    `Hello Kylie! I would like to request a Golden Grace jewelry party.\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Email: ${email || "Not provided"}\n` +
    `Location: ${location}\n` +
    `Preferred date: ${date}\n` +
    `Expected paying guests: ${guests}\n` +
    `Notes: ${notes || "None"}\n\n` +
    `Please contact me about availability and the booking deposit.`;

  window.location.href =
    "sms:+18063366145?&body=" + encodeURIComponent(message);
});
