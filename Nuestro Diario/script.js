console.log("Diario iniciado");


const nota = document.getElementById("nota1");

/* CARGAR */

nota.value = localStorage.getItem("nota1") || "";

/* GUARDAR AUTOMÁTICAMENTE */

nota.addEventListener("input", () => {

    localStorage.setItem("nota1", nota.value);

});