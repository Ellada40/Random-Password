function genPass(len,upper,number,specialChar){
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numChars = "0123456789";
  const specialChars = "!@#$%^&*()-_=+[]{}|;:,.<>?";

  let chars = lower;

  if(upper) chars += upperChars;
  if(number) chars += numChars;
  if(specialChar) chars += specialChars;

  let password = '';
  for(let i = 0; i < len; i++){
    let randomIdx = Math.floor(Math.random() * chars.length);
    password += chars[randomIdx];
  }

  return password;
}

function generate() {
  const len = parseInt(document.getElementById("password").value);
  const upper = document.getElementById("checkbox_1").checked;
  const number = document.getElementById("checkbox_2").checked;
  const specialChar = document.getElementById("checkbox_3").checked;

  const password = genPass(len,upper,number,specialChar);
  console.log(password);
  
  document.querySelector(".result").textContent = password;
}

function reset(){
  document.getElementById("password").value = 12;
  document.getElementById("checkbox_1").checked = true;
  document.getElementById("checkbox_2").checked = true;
  document.getElementById("checkbox_3").checked = true;
  document.querySelector(".result").textContent = "Your password will appear here";
}

document.getElementById("generate").addEventListener("click",generate);
document.getElementById("reset").addEventListener("click", reset);