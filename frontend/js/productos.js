const productos = [
{id:1,nombre:"Remera",precio:12000,img:"[https://via.placeholder.com/300](https://via.placeholder.com/300)"},
{id:2,nombre:"Zapatillas",precio:25000,img:"[https://via.placeholder.com/300](https://via.placeholder.com/300)"},
{id:3,nombre:"Auriculares",precio:18000,img:"[https://via.placeholder.com/300](https://via.placeholder.com/300)"},
];

const cont = document.getElementById("productos");

productos.forEach(p=>{
cont.innerHTML += `

  <div class="col-md-4 mb-4">
    <div class="card">
      <img src="${p.img}" class="card-img-top">
      <div class="card-body">
        <h5>${p.nombre}</h5>
        <p>$${p.precio}</p>
        <button class="btn btn-dark">Agregar</button>
      </div>
    </div>
  </div>
  `;
});
