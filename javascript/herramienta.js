const pantalla = document.querySelector(".pantalla");
const botones = document.querySelectorAll(".btn");

botones.forEach(boton=> {
 boton.addEventListener("click", () => {
 const botonApretado = boton.textContent;
  
if (boton.id === "c"){
   pantalla.textContent = "0";
   return; 
}
if(boton.id=== "borrar") {
    if(pantalla.textContent.length === 1 || pantalla.textContent === "Error!"){
        pantalla.textContent = "0";
    }else {pantalla.textContent = pantalla.textContent.slice(0,-1);

    }
 return;
}

if(boton.id === "igual"){
    try{
    pantalla.textContent = eval(pantalla.textContent);
    }catch{pantalla.textContent = "Error!"};
    return;
}



 if (pantalla.textContent === "0" || pantalla.textContent === "Error!"){
  pantalla.textContent =  botonApretado;
}else{
    pantalla.textContent +=  botonApretado;
}
})
})

function convert() {
  const value = parseFloat(document.getElementById('inputValue').value);
  const from = document.getElementById('unitFrom').value;
  const to = document.getElementById('unitTo').value;
  const resultElement = document.getElementById('result');
  
  let converted;

  if (from === to) {
    converted = value;
  } else {
    // Primero convierte a una unidad base (metros o gramos)
    const base = (from === "km") ? value * 1000 :
                 (from === "m") ? value : null;
                 (from === "kg") ? value * 1000 :
                 (from === "g") ? value : null;

    if (to === "km") converted = base / 1000;
    if (to === "m") converted = base;
    if (to === "kg") converted = base / 1000;
    if (to === "g") converted = base;
  }

  resultElement.textContent = `Resultado: ${converted} ${to}`;
}