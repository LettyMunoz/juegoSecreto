/*De esta forma se asigna valores a los objetos definidos en el HTML*/
/*Titulo*/
/*let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del número secreto'; 

/*Parrafo*/
/*let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Elige un número del 1 al 10'
Estas declaraciones ya no son necesarias al momento de crear y utilizar la nueva función asignarTextoElemento*/

let numeroSecreto = 0;
let intento = 0;
let listaNumerosGenerados = []; //Se ha creado un arreglo vacio
let numeroMaxIntento = 5; // Declaración numero máximo

/*Declaración de funciones*/

/*Funcion generica para la asignación el document innerHTML y no se repita en cada linea de código
si no que se llame la función cuando se necesite*/

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value); // Con la función parseIn estamos obligando a que el valor se covierta en numero entero
    /*console.log(numeroDeUsuario); // Con console.log, puedo monstrar los valores en la consola del navegador
    console.log(typeof(numeroDeUsuario)); // Con type of se puede ver el tipo de dato de objeto numeroDeUsuario
    console.log(numeroSecreto);
    console.log(typeof(numeroSecreto));
    console.log(numeroSecreto === numeroDeUsuario);*/
    
    if(numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento ('p',`¡BIEN, Acertaste al número! en ${intento} ${(intento===1) ? 'intento' : 'intentos'} `);
        document.getElementById('reiniciar').removeAttribute('Disabled');
        document.getElementById('intentar').setAttribute('disabled','true');
    } else {
        if(numeroDeUsuario < numeroSecreto) {
            asignarTextoElemento('p',"El número secreto es mayor");
        }        
        else {
            asignarTextoElemento('p',"El número secreto es menor");            
        }
    intento++;
    console.log (intento);
    limpiarCaja();
    }
    return;
}   

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaxIntento)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosGenerados);

    //Para que la función no quede recursiva, la ejecutaremos hasta el numero max de intentos
    if (listaNumerosGenerados.length == numeroMaxIntento) {
        //Indicamos al usuario que ya se jugaron todos los numeros posibles.
        asignarTextoElemento('p','Ya se jugaron todos los elemetos posibles');
        
    } else{
        // Si el numero generado está en la lista, hago A sino hago B
        if (listaNumerosGenerados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosGenerados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function limpiarCaja () {
    document.querySelector('#valorUsuario').value = '';
}

function reiniciarJuego () {
    // Limpiar la caja de texto
    limpiarCaja();
    // Cambiar texto
    condicionesIniciales();
    
    /*//Desabilitar botón nuevo Juego
    document.getElementById('reiniciar').setAttribute('disabled','true');
    document.getElementById('intentar').setAttribute('disabled','false');
    */

   //QuerySelector, con el id del objetos con el #
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    //document.querySelector('#intentar').setAttribute('disabled','false');
    document.getElementById('intentar').removeAttribute('Disabled');
   
    
}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p',`Elige un número del 1 al ${numeroMaxIntento}`);
    
    // Iniciar numero secreto
    numeroSecreto = generarNumeroSecreto();
    
    // Reiniciar intentos
    intento = 1;

    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

/*Funciones del desafio */
// Funcion monstrar Hola mundo en la consola
function holaMundo() {
    console.log("Hola Mundo");
    return;
}

holaMundo();

// Funcion monstrar nombre en la consola
function mostrarNombre(nombre) {
    console.log(`Hola, ${nombre}`);
}

// Funcion calcular el doble de un numero
function doble(numero) {
    return numero * 2
}
let valorDoble = doble(8);
console.log(valorDoble);

// Funcion calcular el promedio de 3 valores
function calcularPromedio(num1, num2, num3) {
    return (num1 + num2 + num3) / 3;
}
let valorPromedio = calcularPromedio(8,7,5);
console.log(valorPromedio);

// Funcion calcular el valor mayor entre dos numeros
function valorMayor(numA, numB) {
    return numA > numB ? numA : numB;
}
let retornaMayor = valorMayor(6,5);
console.log(retornaMayor);

// Funcion calcular el valor multiplicado por si mismo
function valorPorSiMismo(numero) {
    return numero * numero;
}
let valorCuadrado = valorPorSiMismo(5);
console.log(valorCuadrado);

condicionesIniciales();