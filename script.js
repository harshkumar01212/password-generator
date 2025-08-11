const passwordField = document.getElementById("password");
const lengthInput = document.getElementById("length");
const lengthVal = document.getElementById("lengthVal");

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

lengthInput.addEventListener("input", () => {
  lengthVal.textContent = lengthInput.value;
});

function generatePassword() {
  let chars = "";
  if (document.getElementById("uppercase").checked) chars += uppercase;
  if (document.getElementById("lowercase").checked) chars += lowercase;
  if (document.getElementById("numbers").checked) chars += numbers;
  if (document.getElementById("symbols").checked) chars += symbols;

  if (chars === "") {
    alert("Please select at least one option!");
    return;
  }

  let password = "";
  for (let i = 0; i < lengthInput.value; i++) {
    const index = Math.floor(Math.random() * chars.length);
    password += chars[index];
  }
  passwordField.value = password;
}

function copyPassword() {
  navigator.clipboard.writeText(passwordField.value).then(() => {
    alert("Password copied to clipboard!");
  });
}
