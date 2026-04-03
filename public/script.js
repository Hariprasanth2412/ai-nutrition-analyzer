const API = "http://localhost:3000";

// ================= LOGIN CHECK =================
function checkLogin() {
  const loggedIn = localStorage.getItem("loggedIn");

  if (!loggedIn && !window.location.href.includes("index.html")) {
    window.location = "index.html";
  }
}

// ================= GLOBAL =================
let historyData = JSON.parse(localStorage.getItem("history")) || [];
let chart = null;

// ================= LOGIN =================
async function login() {
  const username = document.getElementById("username")?.value;
  const password = document.getElementById("password")?.value;

  if (!username || !password) return alert("Enter credentials");

  const res = await fetch(API + "/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ username, password })
  });

  const msg = await res.text();
  document.getElementById("msg").innerText = msg;

  if (msg === "Login Success") {
    localStorage.setItem("loggedIn", "true");
    window.location = "dashboard.html";
  }
}

// ================= REGISTER =================
async function register() {
  const username = document.getElementById("username")?.value;
  const password = document.getElementById("password")?.value;

  const res = await fetch(API + "/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ username, password })
  });

  document.getElementById("msg").innerText = await res.text();
}

// ================= LOGOUT =================
function logout() {
  localStorage.removeItem("loggedIn");
  window.location = "index.html";
}

// ================= PROFILE SAVE =================
function saveProfile() {
  const user = {
    name: document.getElementById("name").value,
    age: document.getElementById("age").value,
    weight: document.getElementById("weight").value,
    height: document.getElementById("height").value
  };

  localStorage.setItem("profile", JSON.stringify(user));
  document.getElementById("status").innerText = "Profile Saved ✅";
}

// ================= LOAD PROFILE =================
function loadProfile() {
  const user = JSON.parse(localStorage.getItem("profile"));

  if (user) {
    document.getElementById("name").value = user.name;
    document.getElementById("age").value = user.age;
    document.getElementById("weight").value = user.weight;
    document.getElementById("height").value = user.height;

    document.getElementById("status").innerText = "Profile Loaded ✅";
  }
}

// ================= FOOD =================
function analyzeFood() {
  const food = document.getElementById("food")?.value.toLowerCase();
  const qty = parseInt(document.getElementById("qty")?.value);

  if (!food || !qty) return alert("Enter details");

  let calories = qty * 1;
  let protein = qty * 0.05;

  if (food.includes("rice")) calories = qty * 1.3;
  if (food.includes("egg")) protein = qty * 0.13;

  document.getElementById("result").innerHTML =
    `🔥 ${calories} kcal <br> 💪 ${protein} g`;

  let suggestion = "Balanced diet 👍";
  if (calories > 500) suggestion = "⚠ Reduce calories";
  else if (protein < 10) suggestion = "💡 Add protein";

  document.getElementById("suggestion").innerText = suggestion;

  historyData.push(calories);
  localStorage.setItem("history", JSON.stringify(historyData));

  updateChart();
  updateHistory();
}

// ================= RECOMMEND =================
function getRecommendation() {
  const goal = document.getElementById("goal").value;
  const output = document.getElementById("plan");

  if (!goal) {
    output.innerHTML = "⚠ Please select a goal!";
    return;
  }

  let html = "";

  if (goal === "weightloss") {
    html = `
      <h3>🥗 Weight Loss Plan</h3>
      <img src="https://cdn-icons-png.flaticon.com/128/1046/1046857.png">
      <p>Eat low-calorie foods, avoid junk, drink water.</p>
    `;
  } 
  else if (goal === "muscle") {
    html = `
      <h3>💪 Muscle Gain Plan</h3>
      <img src="https://cdn-icons-png.flaticon.com/128/2965/2965567.png">
      <p>Eat protein-rich foods like eggs, chicken, milk.</p>
    `;
  } 
  else {
    html = `
      <h3>⚖ Balanced Diet</h3>
      <img src="https://cdn-icons-png.flaticon.com/128/3075/3075977.png">
      <p>Maintain carbs, proteins, and fats balance.</p>
    `;
  }

  output.innerHTML = html;
}

// ================= CHART =================
function updateChart() {
  const ctx = document.getElementById("chart");
  if (!ctx) return;

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "line",
    data: {
      labels: historyData.map((_, i) => "Meal " + (i+1)),
      datasets: [{
        label: "Calories",
        data: historyData
      }]
    }
  });
}

// ================= HISTORY =================
function updateHistory() {
  const list = document.getElementById("history");
  if (!list) return;

  list.innerHTML = "";

  historyData.forEach((c, i) => {
    const li = document.createElement("li");
    li.innerText = `Meal ${i+1}: ${c} kcal`;
    list.appendChild(li);
  });
}

// ================= LOAD =================
window.onload = function () {
  checkLogin();
  loadProfile();
  updateChart();
  updateHistory();
};