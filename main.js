let inventario = {
  carnes: {
    premium: [
      {
        nombre: "res",
        precio: 100,
        cantidad: 10
      },
      {
        nombre: "cerdo",
        precio: 80,
        cantidad: 20
      }
    ],
    regular: [
      {
        nombre: "pollo",
        precio: 50,
        cantidad: 30
      },
      {
        nombre: "pescado",
        precio: 70,
        cantidad: 40
      }
    ]
  },
  bebidas: {
    refrescos: [
      {
        nombre: "cocacola",
        precio: 20,
        cantidad: 50
      },
      {
        nombre: "pepsi",
        precio: 15,
        cantidad: 60
      }
    ],
    jugos: [
      {
        nombre: "jugo de naranja",
        precio: 25,
        cantidad: 70
      },
      {
        nombre: "jugo de manzana",
        precio: 30,
        cantidad: 80
      }
    ],
    quesos: [
      {
        nombre: "queso cheddar",
        variantes: [
          {
            nombre: "cheddar maduro",
            precio: 50,
            cantidad: 10
          },
          {
            nombre: "cheddar joven",
            precio: 40,
            cantidad: 20
          }
        ]
      },
      {
        nombre: "queso mozzarella",
        precio: 60,
        cantidad: 30
      }
    ]
  }
};

/*
  Ejercicio
  Crea un programa que imprima de forma organizada el inventario con sus categorias, subcategorias y productos.
*/

function isDictionary(val) {
  return val.constructor === Object;
}

function readInventory(obj) {

  if (isDictionary(obj)) {

    for (const [key, value] of Object.entries(obj)) {

      if (isDictionary(value) || Array.isArray(value)) {

        console.log("categoria/subcategoria: " + key) 
        readInventory(value);
      } else {
        
        console.log(key + ": " + value);
      }
    }
  } else {

    for (const value2 of obj) {
      
      if (isDictionary(value2) || Array.isArray(value2)) {

        readInventory(value2);
      } else {

        console.log(value2)
      }
    }
  }
}

readInventory(inventario)

