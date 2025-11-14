function checkEmailId(str) {
  str = str.toLowerCase();

  let at = str.indexOf("@");
  let dot = str.indexOf(".");

  return at > 0 && dot > at + 1 && dot < str.length - 1;
}

console.log(checkEmailId("test@mail.com"));  
console.log(checkEmailId("abc@mailcom"));   
