// Este archivo imprime estos datos dentro de un recuadro
const cargo = "Ingeniero de Software";
const empresa = "Google";
const salarioMensual = 50000000;
const esRemota = true;
const fechaCierre = null;
let postulacionesEnviadas = 0;

const salarioAnualConPrima = salarioMensual * 13;
const salarioDiario = salarioMensual / 30;
postulacionesEnviadas++;
postulacionesEnviadas++;

const pagaMasDe4M = salarioMensual > 4000000;
const esGlobant = empresa.toLowerCase() === "globant";

console.log("+-----------------------------------------+");
console.log(cargo.toUpperCase());
console.log(`Empresa: ${empresa} (Inicial: ${empresa[0]})`);
console.log(`El cargo tiene ${cargo.length} caracteres`);
console.log(`Remota: ${esRemota}`);
console.log(`Cierre: ${fechaCierre}`);
console.log("+-----------------------------------------+");
console.log(`Salario mensual: ${salarioMensual}`);
console.log(`Salario anual con prima: ${salarioAnualConPrima}`);
console.log(`Salario diario: ${salarioDiario}`);
console.log(`Postulaciones enviadas: ${postulacionesEnviadas}`);
console.log("+-----------------------------------------+");
console.log(`¿Paga más de 4M?: ${pagaMasDe4M}`);
console.log(`¿Es Globant?: ${esGlobant}`);
console.log("+-----------------------------------------+");
