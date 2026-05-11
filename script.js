document.getElementById('btnCalcular').addEventListener('click', function() {
    const nombre = document.getElementById('nombre').value;
    const cargo = document.getElementById('cargo').value;
    const divErrores = document.getElementById('errores');
    const divResultado = document.getElementById('resultado');
    
    divErrores.innerText = "";
    divResultado.classList.add('oculto');

    let listaErrores = [];

    if (nombre == "" || cargo == "") {
        listaErrores.push("Faltan datos del colaborador.");
    }

    const todosPuntajes = document.querySelectorAll('.dato-puntaje');
    const todosPesos = document.querySelectorAll('.dato-peso');

    let sumaPesos = 0;
    let notaFinal = 0;

   
    for (let i = 0; i < 5; i++) {
        let p = parseFloat(todosPuntajes[i].value);
        let w = parseFloat(todosPesos[i].value);

        if (isNaN(p) || p < 1 || p > 10) {
            listaErrores.push("El puntaje " + (i+1) + " debe ser de 1 a 10.");
        }
        if (isNaN(w) || w < 0 || w > 100) {
            listaErrores.push("El peso " + (i+1) + " debe ser de 0 a 100.");
        } else {
            sumaPesos += w;
        }

        if (!isNaN(p) && !isNaN(w)) {
            notaFinal += (p * w) / 100;
        }
    }

  
    if (listaErrores.length == 0 && sumaPesos != 100) {
        listaErrores.push("La suma de pesos es " + sumaPesos + "%, debe ser 100%.");
    }

   
    if (listaErrores.length > 0) {
        divErrores.innerText = listaErrores.join("\n");
    } else {
        let categoria = "";
        
        if (notaFinal >= 9) { categoria = "excelente"; }
        else if (notaFinal >= 7) { categoria = "bueno"; }
        else if (notaFinal >= 5) { categoria = "regular"; }
        else { categoria = "insuficiente"; }

     
        document.getElementById('salida-nombre').innerText = nombre;
        document.getElementById('salida-nota').innerText = notaFinal.toFixed(2);
        document.getElementById('salida-categoria').innerText = categoria.toUpperCase();

 
        divResultado.className = "cuadro-resultado " + categoria;
        divResultado.classList.remove('oculto');
    }
});