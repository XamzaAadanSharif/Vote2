let votes = [0, 0, 0, 0, 0];
let hasVoted = false;
let currentUser = { name: "", email: "" };

// login
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  currentUser.name = document.getElementById("name").value;
  currentUser.email = document.getElementById("email").value;

  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("votingPage").classList.remove("hidden");
});

// vote
function vote(candidate) {
  if (hasVoted) {
    alert("❌ Hal mar kaliya ayaad codeyn kartaa!");
    return;
  }

  votes[candidate - 1]++;
  document.getElementById("votes" + candidate).innerText = votes[candidate - 1];
  hasVoted = true;

  // dir xogta Google Sheet
  fetch("https://script.google.com/macros/s/AKfycbyCU4YyEMrdyGdhSOx-bdf7Dj-0hMlC2dl8u4iVv7_s_5BN-pyTxUJfPhjuzXb9d6KN/exec", {
    method: "POST",
    body: JSON.stringify({
      name: currentUser.name,
      email: currentUser.email,
      candidate: candidate
    })
  })
  .then(res => res.json())
  .then(data => {
    alert("✅ " + data.message);
  })
  .catch(err => {
    console.error(err);
    alert("❌ Qalad ayaa dhacay");
  });
}
