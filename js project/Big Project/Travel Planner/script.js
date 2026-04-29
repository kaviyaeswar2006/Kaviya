
const data = {
    chennai: {
        places: ["Marina Beach", "Kapaleeshwarar Temple", "Mahabalipuram"],
        hotels: ["Taj ₹5000", "Budget Inn ₹1500"],
        weather: "32°C Sunny ☀️"
    },
    ooty: {
        places: ["Botanical Garden", "Ooty Lake", "Doddabetta"],
        hotels: ["Hill Resort ₹3000", "Green Stay ₹1200"],
        weather: "20°C Cool 🌥️"
    },
    delhi: {
        places: ["India Gate", "Red Fort", "Taj Mahal"],
        hotels: ["Grand Hotel ₹4000", "City Lodge ₹1800"],
        weather: "35°C Hot ☀️"
    }
};

// SEARCH
function search() {
    let city = document.getElementById("city").value.toLowerCase();

    if (!data[city]) {
        alert("City not available!");
        return;
    }

    document.getElementById("title").innerText = city.toUpperCase();

    // Places
    let p = document.getElementById("places");
    p.innerHTML = "";
    data[city].places.forEach(place => {
        let li = document.createElement("li");
        li.innerText = place;
        p.appendChild(li);
    });

    // Hotels
    let h = document.getElementById("hotels");
    h.innerHTML = "";
    data[city].hotels.forEach(hotel => {
        let li = document.createElement("li");
        li.innerText = hotel;
        h.appendChild(li);
    });

    // Weather
    document.getElementById("weather").innerText = data[city].weather;

    // Map
    document.getElementById("map").src =
        `https://maps.google.com/maps?q=${city}&output=embed`;

    document.getElementById("result").classList.remove("hidden");
}

// ITINERARY
function addActivity() {
    let input = document.getElementById("activity");
    let list = document.getElementById("list");

    if (input.value === "") return;

    let li = document.createElement("li");
    li.innerText = input.value;

    li.onclick = () => li.remove();

    list.appendChild(li);
    input.value = "";
}

// BUDGET
function calc() {
    let h = Number(document.getElementById("hotelCost").value) || 0;
    let f = Number(document.getElementById("foodCost").value) || 0;
    let t = Number(document.getElementById("travelCost").value) || 0;

    document.getElementById("total").innerText =
        "Total: ₹" + (h + f + t);
}

// SAVE
function save() {
    let city = document.getElementById("city").value;
    let trips = JSON.parse(localStorage.getItem("trips")) || [];

    trips.push(city);
    localStorage.setItem("trips", JSON.stringify(trips));

    load();
}

// LOAD
function load() {
    let list = document.getElementById("saved");
    list.innerHTML = "";

    let trips = JSON.parse(localStorage.getItem("trips")) || [];

    trips.forEach(trip => {
        let li = document.createElement("li");
        li.innerText = trip;
        list.appendChild(li);
    });
}

load();