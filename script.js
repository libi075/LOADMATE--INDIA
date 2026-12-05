
const sampleLoads = [
    {
        id: 101,
        goods: "Textile Rolls",
        from: "Coimbatore, Tamil Nadu",
        to: "Bengaluru, Karnataka",
        weight: 8,
        amount: 24500,
        vehicle: "10 Wheeler",
        date: "2026-12-10"
    },
    {
        id: 102,
        goods: "Food Products",
        from: "Chennai, Tamil Nadu",
        to: "Hyderabad, Telangana",
        weight: 5,
        amount: 19800,
        vehicle: "6 Wheeler",
        date: "2026-12-11"
    },
    {
        id: 103,
        goods: "Construction Materials",
        from: "Pune, Maharashtra",
        to: "Vijayawada, Andhra Pradesh",
        weight: 12,
        amount: 38500,
        vehicle: "Trailer",
        date: "2026-12-12"
    },
    {
        id: 104,
        goods: "Industrial Goods",
        from: "Kochi, Kerala",
        to: "Madurai, Tamil Nadu",
        weight: 4,
        amount: 14200,
        vehicle: "LCV",
        date: "2026-12-13"
    },
    {
        id: 105,
        goods: "Electronics",
        from: "Bengaluru, Karnataka",
        to: "Chennai, Tamil Nadu",
        weight: 3,
        amount: 16500,
        vehicle: "LCV",
        date: "2026-12-14"
    },
    {
        id: 106,
        goods: "Industrial Goods",
        from: "Hyderabad, Telangana",
        to: "Nagpur, Maharashtra",
        weight: 9,
        amount: 29000,
        vehicle: "10 Wheeler",
        date: "2026-12-15"
    }
];

let loads = JSON.parse(localStorage.getItem("lmLoads")) || sampleLoads;
let lorries = JSON.parse(localStorage.getItem("lmLorries")) || [];
let trips = JSON.parse(localStorage.getItem("lmTrips")) || [];

function saveData() {
    localStorage.setItem("lmLoads", JSON.stringify(loads));
    localStorage.setItem("lmLorries", JSON.stringify(lorries));
    localStorage.setItem("lmTrips", JSON.stringify(trips));
}

function formatMoney(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
}

function showMessage(message) {
    alert(message);
}

// DISPLAY LOADS
function displayLoads(list = loads) {
    const container = document.getElementById("loadContainer");

    container.innerHTML = "";

    list.forEach(load => {
        const card = document.createElement("div");
        card.className = "load-card";

        card.innerHTML = `
            <h3>${escapeText(load.goods)}</h3>
            <p>📍 From: ${escapeText(load.from)}</p>
            <p>📍 To: ${escapeText(load.to)}</p>
            <p>⚖ Weight: ${escapeText(load.weight)} Tonnes</p>
            <p>🚛 Vehicle: ${escapeText(load.vehicle)}</p>
            <p>📅 Date: ${escapeText(load.date)}</p>
            <div class="amount">${formatMoney(load.amount)}</div>
            <button class="book-btn" onclick="bookLoad(${load.id})">
                Contact / Book
            </button>
        `;

        container.appendChild(card);
    });

    if (list.length === 0) {
        container.innerHTML = "<p>No matching loads found.</p>";
    }

    document.getElementById("loadCount").textContent =
        loads.length;
}

// Escape user-entered text before displaying it in HTML.
function escapeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// SEARCH LOADS
function searchLoads() {
    const from = document.getElementById("searchFrom")
        .value.toLowerCase().trim();

    const to = document.getElementById("searchTo")
        .value.toLowerCase().trim();

    const type = document.getElementById("searchType").value
        .toLowerCase();

    const result = loads.filter(load => {
        const matchesFrom =
            !from || load.from.toLowerCase().includes(from);

        const matchesTo =
            !to || load.to.toLowerCase().includes(to);

        const matchesType =
            !type || load.goods.toLowerCase().includes(type);

        return matchesFrom && matchesTo && matchesType;
    });

    displayLoads(result);
}

// CONTACT / BOOK LOAD
function bookLoad(id) {
    const load = loads.find(item => item.id === id);

    if (!load) return;

    alert(
        "LOAD DETAILS\n\n" +
        "Goods: " + load.goods +
        "\nFrom: " + load.from +
        "\nTo: " + load.to +
        "\nAmount: " + formatMoney(load.amount) +
        "\n\nDemo booking only. Real booking requires verified contact details."
    );
}

// POST NEW LOAD
document.getElementById("loadForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const data = new FormData(this);

    const newLoad = {
        id: Date.now(),
        goods: data.get("goods"),
        from: data.get("from"),
        to: data.get("to"),
        weight: Number(data.get("weight")),
        amount: Number(data.get("amount")),
        vehicle: "Any suitable vehicle",
        date: data.get("date")
    };

    loads.unshift(newLoad);

    saveData();
    displayLoads();

    this.reset();

    showMessage("Your load has been published successfully!");

    document.getElementById("loads").scrollIntoView({
        behavior: "smooth"
    });
});

// REGISTER LORRY
document.getElementById("lorryForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const data = new FormData(this);

    const number = data.get("number").trim().toUpperCase();

    const duplicate = lorries.some(
        lorry => lorry.number === number
    );

    if (duplicate) {
        showMessage("This vehicle is already registered.");
        return;
    }

    const newLorry = {
        id: Date.now(),
        number: number,
        type: data.get("type"),
        capacity: Number(data.get("capacity")),
        location: data.get("location"),
        driver: data.get("driver"),
        phone: data.get("phone")
    };

    lorries.push(newLorry);

    saveData();
    displayLorries();

    this.reset();

    showMessage("Lorry registered successfully!");
});

function displayLorries() {
    const container = document.getElementById("lorryContainer");

    container.innerHTML = "";

    lorries.forEach(lorry => {
        const card = document.createElement("div");

        card.className = "lorry-card";

        card.innerHTML = `
            <h3>🚛 ${escapeText(lorry.number)}</h3>
            <p>Type: ${escapeText(lorry.type)}</p>
            <p>Capacity: ${escapeText(lorry.capacity)} Tonnes</p>
            <p>Location: ${escapeText(lorry.location)}</p>
            <p>Driver: ${escapeText(lorry.driver || "Not provided")}</p>
            <button class="book-btn" onclick="removeLorry(${lorry.id})">
                Remove
            </button>
        `;

        container.appendChild(card);
    });

    document.getElementById("lorryCount").textContent =
        lorries.length;
}

function removeLorry(id) {
    if (!confirm("Are you sure you want to remove this lorry?")) {
        return;
    }

    lorries = lorries.filter(lorry => lorry.id !== id);

    saveData();
    displayLorries();
}

// TRIP RECORDS
document.getElementById("tripForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const data = new FormData(this);

    trips.push({
        id: Date.now(),
        goods: data.get("goods"),
        vehicle: data.get("vehicle"),
        from: data.get("from"),
        to: data.get("to"),
        status: "Booked"
    });

    saveData();
    displayTrips();

    this.reset();

    showMessage("Trip created successfully!");
});

function displayTrips() {
    const container = document.getElementById("tripContainer");

    container.innerHTML = "";

    trips.forEach(trip => {
        const card = document.createElement("div");

        card.className = "trip-card";

        card.innerHTML = `
            <h3>🚚 ${escapeText(trip.goods)}</h3>
            <p>Vehicle: ${escapeText(trip.vehicle)}</p>
            <p>From: ${escapeText(trip.from)}</p>
            <p>To: ${escapeText(trip.to)}</p>
            <p>Status: ${escapeText(trip.status)}</p>
            <button class="book-btn" onclick="updateTrip(${trip.id})">
                Update Status
            </button>
        `;

        container.appendChild(card);
    });

    document.getElementById("tripCount").textContent =
        trips.filter(trip => trip.status !== "Delivered").length;
}

function updateTrip(id) {
    const trip = trips.find(item => item.id === id);

    if (!trip) return;

    const statuses = [
        "Booked",
        "Picked Up",
        "In Transit",
        "Delivered"
    ];

    const currentIndex = statuses.indexOf(trip.status);

    trip.status = statuses[
        (currentIndex + 1) % statuses.length
    ];

    saveData();
    displayTrips();

    showMessage("Trip status: " + trip.status);
}

// PROFIT CALCULATOR
document.getElementById("profitForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const freight = Number(document.getElementById("freight").value);
    const distance = Number(document.getElementById("distance").value);
    const mileage = Number(document.getElementById("mileage").value);
    const diesel = Number(document.getElementById("diesel").value);
    const toll = Number(document.getElementById("toll").value);
    const other = Number(document.getElementById("other").value);

    if (mileage <= 0) {
        showMessage("Mileage must be greater than zero.");
        return;
    }

    if ([freight, distance, mileage, diesel, toll, other]
        .some(value => !Number.isFinite(value) || value < 0)) {
        showMessage("Please enter valid positive values.");
        return;
    }

    const fuelCost = (distance / mileage) * diesel;
    const totalExpense = fuelCost + toll + other;
    const profit = freight - totalExpense;

    document.getElementById("profitResult").textContent =
        "Estimated " + (profit >= 0 ? "Profit: " : "Loss: ") +
        formatMoney(Math.abs(profit));

});

// INITIAL PAGE LOAD
displayLoads();
displayLorries();
displayTrips();
