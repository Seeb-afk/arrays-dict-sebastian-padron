let dict = {nombre: "Pedro", edad: 20};

for (const [key, value] of Object.entries(dict)) {
  console.log(key, value)
}

let dict2 = {lista: ["uno", "dos"]}

for (const value of Object.values(dict2)) {
  console.log(value)
}

console.log(typeof(constructor))