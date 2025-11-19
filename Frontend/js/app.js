const API_URL = "http://localhost:5263/api/todo";

// Liste elementleri
const allList = document.getElementById("all-todos");
const completedList = document.getElementById("completed-todos");
const notCompletedList = document.getElementById("notcompleted-todos");

// Tüm todoları yükle ve sütunlara yerleştir
async function loadTodos() {
    const response = await fetch(API_URL);
    const todos = await response.json();

    allList.innerHTML = "";
    completedList.innerHTML = "";
    notCompletedList.innerHTML = "";

    todos.forEach(t => {
        const li = document.createElement("li");
        li.innerHTML = `
            <input type="checkbox" ${t.isCompleted ? "checked" : ""} 
                   onclick="toggleTodo(${t.id}, this.checked)">
            <span style="text-decoration: ${t.isCompleted ? 'line-through' : 'none'};">
                ${t.title}
            </span>
            <button onclick="deleteTodo(${t.id})">Delete</button>
        `;

        // Sol sütun: All
        allList.appendChild(li.cloneNode(true));

        // Ortadaki ve sağ sütun
        if (t.isCompleted) completedList.appendChild(li.cloneNode(true));
        else notCompletedList.appendChild(li.cloneNode(true));
    });
}

// Yeni todo ekle
async function addTodo() {
    const title = document.getElementById("todo-title").value;
    if (!title) return;

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title, isCompleted: false })
    });

    document.getElementById("todo-title").value = "";
    loadTodos();
}

// Todo sil
async function deleteTodo(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadTodos();
}

// Todo tikle
async function toggleTodo(id, isCompleted) {
    await fetch(`${API_URL}/${id}/toggle`, { method: "PATCH" });
    loadTodos();
}

// Tarih ve mesaj
function showDateTimeGreeting() {
    const today = new Date();

    const day = String(today.getDate()).padStart(2, '0');  
    const month = String(today.getMonth() + 1).padStart(2, '0'); 
    const year = String(today.getFullYear()).slice(2);      

    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const weekday = weekdays[today.getDay()];

    const message = `${day}/${month}/${year} ${weekday}, Welcome to a new day!`;
    document.getElementById("greeting").textContent = message;
}

showDateTimeGreeting();

// Hava durumu
const API_KEY = "aba44ca2a89f773a6d8252c28a4d70ea"; 
const CITY = "Haarlem";
const UNIT = "metric";

async function loadWeather() {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${CITY}&units=${UNIT}&appid=${API_KEY}`);
        const data = await response.json();

        const temp = Math.round(data.main.temp);
        document.getElementById("weather-temp").textContent = `${temp}°C`;
        document.getElementById("weather-city").textContent = CITY;

    } catch (error) {
        console.error("Weather API error:", error);
    }
}

loadTodos();
loadWeather();
