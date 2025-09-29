
// 1. Select the first <div> on the page using getElementsByTagName and log its innerHTML.

console.log(document.getElementsByTagName("div")[0]);

// 2. Using getElementById change the text of #my-p to "Hello DOM".

document.getElementById("my-p").innerText = "Hello DOM";

// 3. Use querySelector to select the element with class "target-div" and log its nodeName.

console.log(document.querySelector(".target-div").nodeName);

// 4. Use querySelectorAll to count how many <div> elements exist; log the count.

console.log(document.querySelectorAll("div").length);

// 5. Use getElementsByName on the email input (name="user-email") and set its value to "user@test.com".

var email = document.getElementsByName("user-email")[0];
email.value = "user@test.com";

// 6. Check if the text input has a "name" attribute; if not add name="user-name" via setAttribute.

var input = document.querySelector("[type=text]");
if (!input.hasAttribute("name")) {
  input.setAttribute("name", "user-name");
}
console.log(input.getAttribute("name"));
// 7. Append the string " - UPDATED" to the existing innerText of #my-p (keep original text).

document.querySelector("#my-p").innerText += " - UPDATED";

// 8. Create Images slider that work automatically and with next/prev/start/stop buttons.
var images = [
  "https://images.unsplash.com/photo-1755784826752-746f5965d693?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1743094236265-b0b60fbcd419?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMXx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1755592085956-1add7b42dfec?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8",
  "https://plus.unsplash.com/premium_photo-1752453987913-ff1c96b20d6d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5fHx8ZW58MHx8fHx8",
];

var current = 0;

var intervalNum = null;
var image = document.querySelector(".slider img");

function startAnimation() {
  intervalNum = setInterval(() => {
    current += 1;
    image.src = images[current % images.length];
  }, 2000);
}
function pauseAnimation() {
  clearInterval(intervalNum);
}
function previmage() {
  current += images.length;
  current -= 1;
  image.src = images[current % images.length];
}
function nextimage() {
  current += 1;
  image.src = images[current % images.length];
}

// 9. Set the placeholder of the text input to "Type your full name" using setAttribute.
input.setAttribute("placeholder", "Type your full name");
// 10. Log whether the email input has attribute "required"; if missing add it.

var ele = document.querySelector("[type=email]");
console.log(ele.hasAttribute("required") ? "has" : "hasn't");
if (!ele.hasAttribute("required")) {
  ele.setAttribute("required", true);
}
console.log(ele.hasAttribute("required"));

// 11. Write function getSelectedValue(selectId) returning the current selected option value.
function getSelectedValue(selectId) {
  var select = document.getElementById(selectId);
  console.log(select.value);
}
getSelectedValue("my-select");

// 12. Loop through all options of the select and log each option's text and value.
var select = document.getElementById("my-select");
Array.from(select.options).forEach((ele) => {
  console.log(ele.innerText, " --- ", ele.value);
});

// 13. Programmatically select the option with value "EG".
document.querySelector("option[value=EG]").selected = true;
// 14. Create function selectByText(selectId, text) that selects the first option whose text matches exactly.

function selectByText(selectId, text) {
  var opts = document.querySelectorAll("#" + selectId + " option");
  opts.forEach((opt) => {
    if (opt.innerText == text) {
      opt.selected = true;
    }
  });
}
selectByText("my-select", "United Kingdom");

// 15. Replace innerHTML of #div-2 with a <p><b>Bold Text</b></p> (ensure bold renders, not printed literally).
document.querySelector("#div-2").innerHTML = "<p><b>Bold Text</b></p>";
// 16. Add classes class-a and class-b to #div-2 then remove class-b (using classList).
var div = document.querySelector("#div-2");
div.classList.add("class-a");
div.classList.add("class-b");
div.classList.remove("class-b");

// 17. Toggle class "hidden" on #div-2 twice; comment final visibility.

div.classList.toggle("hidden");
div.classList.toggle("hidden");

// 18. Create function insertAfter(refNode, newNode) that inserts newNode immediately after refNode.
function insertAfter(refNode, newNode) {
  refNode.insertAdjacentElement("afterend", newNode);
}
// 19. Create a new <div> saying "Dynamic Box" with yellow background and append inside #div-2.

var myDiv = document.createElement("div");
myDiv.innerText = "Dynamic Box";
myDiv.style.backgroundColor = "yellow";
div.append(myDiv);

// 20. Insert a new <p> BEFORE the first child of #div-2 (insertBefore).

var p = document.createElement("p");
p.innerText = "inserted p ";
div.insertAdjacentElement("afterbegin", p);

// 21. Insert a <span> with text "AFTER END" right after #div-2 using insertAdjacentHTML.
var span = document.createElement("span");
span.innerText = "AFTER END";
div.insertAdjacentElement("afterend", span);
// 22. Form onsubmit: prevent default and log values of text, email, and select inputs.

document.getElementById("my-form").onsubmit = function (e) {
  e.preventDefault();
  for (var inp of e.target.elements) {
    console.log(inp.name, inp.value);
  }
};

// 23. Add input event on the text input that logs its length whenever it changes.

input.addEventListener("keyup", function (e) {
  console.log(e.target.value.length);
});
// 24. Write validateEmailSimple(value) returning true if value contains both '@' and '.'; add 2 passing / 2 failing examples (comments).
function validateEmailSimple(value) {
  return value.includes("@") && value.includes(".");
}
console.log(validateEmailSimple("agnd"));
console.log(validateEmailSimple("omar@"));
console.log(validateEmailSimple("omar@yahoo.com"));
console.log(validateEmailSimple("omar@gmail.com"));
// 25. Create an element, append it to #div-2, then remove it using parent.removeChild(child).
var p = document.createElement("p");
p.innerText = "inserted p ";
div.append(p);
div.removeChild(p);
// 25. Create an element, append it to <div id="wrapper">
//   <p id="first">First</p>
//   <p id="second">Second</p>
// </div>
var newDiv = document.createElement("div");
newDiv.id = "wrapper";
newDiv.innerHTML = '<p id="first">First</p><p id="second">Second</p>';

var inBetweenDiv = document.createElement("div");
inBetweenDiv.innerText = "beteen";

div.append(newDiv);

var first = document.getElementById("first");
first.after(inBetweenDiv);
// 26. Clone #div-2 , set clone id="div-2-clone", and insert it after original using insertAfter.

var clonedDiv = div.cloneNode(true);
clonedDiv.id = "div-2-clone";
div.after(clonedDiv);

// 27. Highlight all text & email inputs (green border) in a function highlightInputs(form) and call it on DOMContentLoaded.

function highlightInputs(form) {
  var inps = form.querySelectorAll("input");

  inps.forEach((ele) => {
    ele.style.border = "1px solid green";
  });
}
addEventListener("DOMContentLoaded", function () {
  var form = this.document.querySelector("form");
  highlightInputs(form);
});
// 28. Build function buildCard(title, content) returning <div class="card">
//  with an <h3> and <p>; append two cards to body.

function buildCard(title, content) {
  var div = document.createElement("div");
  div.classList.add("card");
  var h3 = document.createElement("h3");
  h3.innerText = title;
  var p = document.createElement("p");
  p.innerText = content;
  div.append(h3);
  div.append(p);
  return div;
}
console.log(buildCard("title", "content"));

// 29. Add delegated click listener on body logging when a .card is clicked.
document.body.addEventListener("click", (e) => {
  if (e.target.className == "card") {
    console.log("card clicked");
  }
});

// 30. Reflection (comment): Which two tasks were most challenging and why?

// 31. create and unordered list dynamically with at 10 items, the odd list items should have class "odd" and even items "even",
// -create the two classes in your CSS file-

var ul = document.createElement("ul");
for (var i = 0; i < 10; i++) {
  var li = document.createElement("li");
  li.innerText = "item " + (i + 1);

  if (i % 2 == 0) {
    li.classList.add("odd");
  } else {
    li.classList.add("even");
  }
  ul.append(li);
}
document.body.append(ul);

// 32
var form = document.getElementById("form32");
console.log(form.elements);
var inps = Array.from(form.elements);

inps.forEach((ele) => {
  ele.addEventListener("keyup", (e) => {
    console.log("div." + e.target.className);
    var div = document.querySelector("div." + e.target.className);
    div.innerText = e.target.name + " = " + e.target.value;
  });
});