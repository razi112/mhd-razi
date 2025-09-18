// Home Page function
function showMessage() {
  alert("Hello Razi! 🚀 Your website is working.");
}

// About Page function
function aboutMessage() {
  console.log("Welcome to the About Page ✨");
  alert("This is the About Page of Razi 🚀");
}

// Contact Page function
function sendMessage(event) {
  event.preventDefault(); // stop default form submit
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (name && email && message) {
    alert(`Thanks ${name}! ✅ Your message has been received.`);
  } else {
    alert("⚠️ Please fill all fields before submitting.");
  }
}
