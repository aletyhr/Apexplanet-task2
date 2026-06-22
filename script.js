document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (name === "" || email === "") {
    document.getElementById("message").innerText = "All fields are required";
    return;
  }

  if (!email.match(emailPattern)) {
    document.getElementById("message").innerText = "Enter valid email";
    return;
  }

  document.getElementById("message").innerText = "Form Submitted Successfully";
});

function addTask() {
  let taskInput = document.getElementById("taskInput");
  let task = taskInput.value;

  if (task === "") {
    alert("Enter a task");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `${task} <button class="delete" onclick="this.parentElement.remove()">Delete</button>`;

  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";
}
