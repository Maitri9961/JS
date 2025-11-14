let styles = ["James", "Brennie"];
console.log(styles);

styles.push("Robert");
console.log(styles);

styles[Math.floor((styles.length - 1) / 2)] = "Calvin";
console.log(styles);

console.log(styles.shift());

console.log(styles);

styles.unshift("Rose", "Regal");
console.log(styles);
