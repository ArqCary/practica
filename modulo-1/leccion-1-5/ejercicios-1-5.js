// Ejercicio 1
const frase = "Desarrollador Backend Junior";
console.log(frase.includes("Backend")); //true
console.log(frase.includes("backend")); //false
console.log(frase.toLowerCase().includes("backend")); //true

//Ejercicio 2
const url = "https://empresa.com/vacantes";
const doc = "mi-cv.pdf";
console.log(url.startsWith("https")); //true
console.log(doc.endsWith(".pdf")); //true

// Ejercicio 3
const correo = "   carlos@correo.com   ";
console.log(correo.length); //más de 17
console.log(correo.trim().length); //17

// Ejercicio 4
console.log("hola mundo cruel".split(" ").length); //["hola", "mundo", "cruel"] por el .length imprimirá 3
console.log("TypeScript,React,Node".split(",")); //["TypeScript", "React", "Node"]

// Ejercicio 5
const cargo = "Ingeniero de Software";
const fecha = "2026-12-23";
console.log(cargo.slice(0, 9)); //"Ingeniero"
console.log(cargo.slice(13)); //"Ingeniero de S"
console.log(cargo.slice(-8)); //"Software"
console.log(fecha.replaceAll("-", "/")); //2026/12/23
