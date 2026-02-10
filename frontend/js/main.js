async function cargarComponente(ruta, contenedor){
const res = await fetch(ruta);
const html = await res.text();
document.getElementById(contenedor).innerHTML = html;
}

cargarComponente("components/navbar.html","navbar");
cargarComponente("components/footer.html","footer");
