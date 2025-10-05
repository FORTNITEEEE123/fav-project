function updateGreeting() {
  let name = prompt("Please enter your name:");
  let greetingElement = document.getElementById("greeting");

  while (!isNaN(name) && name !== null && name.trim() !== "") {
    name = prompt("Please enter a valid name (not a number):");
  }

  if (name === null || name.trim() === "") {
    greetingElement.textContent = "Hello, Guest!";
  } else {
    greetingElement.textContent = `Hello, ${name}!`;
  }
}

window.onload = updateGreeting;



const colors = ['#196c92ff', '#beb22eff', '#969696ff', '#39a041ff', '#000000ff', '#311155ff', '#ff5733', '#c70039', '#900c3f', '#581845', '#4a235a'];

const colorButton = document.getElementById('colorButton');

colorButton.addEventListener('click', function() {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
});