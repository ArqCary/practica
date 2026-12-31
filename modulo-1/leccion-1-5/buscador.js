const cargos = [
  "Desarrollador Backend Junior",
  "Frontend Developer",
  "Backend Engineer Semi Senior",
];
const busqueda = "  BACK  ";

const busquedaLimpia = busqueda.trim().toLowerCase();
for (const c in cargos) {
  console.log(
    cargos[c],
    "->",
    cargos[c].toLowerCase().includes(busquedaLimpia),
  );
}

for (const c in cargos) {
  console.log(
    "El cargo",
    cargos[c],
    "tiene",
    cargos[c].split(" ").length,
    "palabras",
  );
}

console.log(cargos[0].toLowerCase().replaceAll(" ", "-"));
console.log(cargos[2].slice(0, 16) + "...");

// const fechaCierre = "2027-01-15"
// const fechaFormateada = fechaCierre.split("-")
// const fechaDia = fechaFormateada[2]
// const fechaMes = fechaFormateada[1]
// const fechaAño = fechaFormateada[0]

// console.log(`Cierra el ${fechaDia}/${fechaMes}/${fechaAño}`);

const fechaCierre = "2027-01-15";
const fechaDia = fechaCierre.slice(-2);
const fechaMes = fechaCierre.slice(5, 7);
const fechaAño = fechaCierre.slice(0, 4);

console.log(`Cierra el ${fechaDia}/${fechaMes}/${fechaAño}`);
