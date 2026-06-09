function nextStep(step){

if(step === 2){

const name = document.getElementById("name").value;
const age = document.getElementById("age").value;
const phone = document.getElementById("phone").value;

if(name === "" || age === "" || phone === ""){

alert("Please fill all fields");
return;

}

}

if(step === 3){

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

const confirmPassword =
document.getElementById("confirmPassword").value;

if(email === "" || password === "" || confirmPassword === ""){

alert("Please fill all fields");
return;

}

if(password !== confirmPassword){

alert("Passwords do not match");
return;

}

document.getElementById("summary").innerHTML =

`
<p><strong>Name:</strong> ${document.getElementById("name").value}</p>

<p><strong>Age:</strong> ${document.getElementById("age").value}</p>

<p><strong>Phone:</strong> ${document.getElementById("phone").value}</p>

<p><strong>Email:</strong> ${email}</p>
`;

}

document.querySelectorAll("[id^='step']").forEach(stepDiv => {

stepDiv.classList.add("hidden");

});

document.getElementById("step" + step)
.classList.remove("hidden");

}

function previousStep(step){

document.querySelectorAll("[id^='step']").forEach(stepDiv => {

stepDiv.classList.add("hidden");

});

document.getElementById("step" + step)
.classList.remove("hidden");

}

const passwordInput =
document.getElementById("password");

passwordInput.addEventListener("input", () => {

const password =
passwordInput.value;

const strength =
document.getElementById("strength");

if(password.length < 6){

strength.textContent =
"Password Strength: Weak";

strength.className = "weak";

}

else if(password.length < 10){

strength.textContent =
"Password Strength: Medium";

strength.className = "medium";

}

else{

strength.textContent =
"Password Strength: Strong";

strength.className = "strong";

}

});

function saveData(){

const user = {

name:
document.getElementById("name").value,

age:
document.getElementById("age").value,

phone:
document.getElementById("phone").value,

email:
document.getElementById("email").value

};

let records =
JSON.parse(localStorage.getItem("users")) || [];

records.push(user);

localStorage.setItem(
"users",
JSON.stringify(records)
);

alert("Registration Successful!");

loadRecords();

location.reload();

}

function loadRecords(){

let records =
JSON.parse(localStorage.getItem("users")) || [];

const table =
document.getElementById("recordsTable");

table.innerHTML = "";

records.forEach((user,index) => {

table.innerHTML +=

`
<tr>

<td>${user.name}</td>

<td>${user.age}</td>

<td>${user.phone}</td>

<td>${user.email}</td>

<td>

<button onclick="deleteRecord(${index})">
Delete
</button>

</td>

</tr>
`;

});

}

function deleteRecord(index){

let records =
JSON.parse(localStorage.getItem("users")) || [];

records.splice(index,1);

localStorage.setItem(
"users",
JSON.stringify(records)
);

loadRecords();

}

loadRecords();