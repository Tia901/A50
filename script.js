let user = {
    name: "Alex",
    age: 20,
    city: "Beirut"
};

let {name, age, city} = user;

document.getElementById("name").textContent = "Name: " + name;

document.getElementById("age").textContent = "Age: " + age;

document.getElementById("city").textContent = "City: " + city;