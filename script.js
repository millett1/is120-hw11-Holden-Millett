// Defining all my elements from HTML so that I can reference them
let container2 = document.querySelector("#container2");
let container1 = document.querySelector("#container1");
let button = document.querySelector("button");
let button2 = document.querySelector("#button2");
let h1 = document.querySelector("h1")
// Creating an empty array that I can put elements in
let empty_array = [];


// Calling the API and getting 3 random colors and their hex codes
async function get() {
  let response = await fetch(
    "https://x-colors.yurace.pro/api/random/?number=3",
  );

  let data = await response.json();
  for (let d of data) {
    rando = d.hex;

    let card = document.createElement("div");
    container2.appendChild(card);
    card.style.backgroundColor = rando;
    card.style.padding = "100px";
    card.style.width = "33%";
    card.style.textAlign = "center";
    card.textContent = `Hex Color: ${rando}`;
    empty_array.push(rando);
    console.log(rando);
    console.log(empty_array);
  }
}
get();

let instance = 0
// Adding a color to their favorites list
function add_to_favorites() {
  let input = document.querySelector("input");
  let option = input.valueAsNumber;
  let index = option - 1;
  localStorage.setItem(instance, JSON.stringify(empty_array[index]));
  instance += 1
}

// Displaying/refreshing their favorites list
function show_favorites() {
  container1.innerHTML = "";
  for (let i = 0; i < localStorage.length; i++){
  let key = localStorage.key(i);
  let info = localStorage.getItem(key);
  info = JSON.parse(info);
  console.log(info);
  let card2 = document.createElement("div");
  container1.appendChild(card2);
  card2.style.backgroundColor = info;
  card2.style.padding = "100px";
  card2.style.width = "33%";
  card2.style.textAlign = "center";
  card2.textContent = `Hex Color: ${info}`;
}
}

// So that these functions happen when you click the buttons
button.addEventListener("click", add_to_favorites);
button2.addEventListener("click", show_favorites)
