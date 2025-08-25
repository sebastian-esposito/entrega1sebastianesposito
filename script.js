//alert()
const cajerobanco = []
let usuario = "" ;

function ingresarnombre(){
    {
    const nombre = prompt("Ingrese su nombre:");
    if (nombre) {
        usuario = nombre;
        alert(`Bienvenido/a ${usuario}!`);
    } else {
        alert("Debe ingresar un nombre válido.");
    }
}

    console.log("ingresarnombre")

}
function mostrardinerodisponible(){
    if (cajerobanco.length === 0){
        alert("no hay dinero disponible")
        return;
    }
    let detalle = "Dinero disponible:\n";
    let total = 0;

    for (let { moneda, cantidad } of cajerobanco) {
        detalle += `- ${moneda}: ${cantidad}\n`;
        total += cantidad;
    }

    detalle += `\n Total: ${total}`;
    alert(detalle);

    console.log("mostrardinerodisponible");
}
function retirardinero(){
    console.log("retirardinero");

    if (cajerobanco.length === 0) {
        alert("No hay dinero en el cajero.");
        return;
    }

    const moneda = prompt("Ingrese tipo de moneda a retirar:");
    const cantidad = Number(prompt("Ingrese cantidad a retirar:"));

    if (!moneda || isNaN(cantidad) || cantidad <= 0) {
        alert("Datos inválidos.");
        return;
    }


    const registro = cajerobanco.find(dinero => dinero.moneda === moneda);

    if (!registro) {
        alert(`No hay fondos en ${moneda}.`);
        return;
    }

    if (registro.cantidad >= cantidad) {
        registro.cantidad -= cantidad;
        alert(`Has retirado ${cantidad} ${moneda}.`);
    } else {
        alert(`Fondos insuficientes. Solo tienes ${registro.cantidad} ${moneda}.`);
    }
}
    console.log("retirardinero");

function agregardinero(){
    console.log("agregardinero")
        const moneda = prompt("ingrese tipo de moneda");
        const cantidad = Number(prompt("ingrese cantidad"));
    if(moneda && !isNaN(cantidad)){
        cajerobanco.push({moneda, cantidad})
        alert('dinero ingresado')
        
    }
}


function menucajero() {
let opcion;
do {
opcion = prompt(
    "cajerobanco\n"+
    "1. ingresar nombre\n"+
    "2. mostrar dinero disponible\n"+
    "3. retirar dinero\n"+
    "4. agregar dinero\n"+
    "5. salir"
);
switch(opcion){
        case '1':
            ingresarnombre();
            break;
        case '2':
            mostrardinerodisponible();
            break;
        case '3':
            retirardinero();
            break;
        case '4':
            agregardinero();
            break;

        case "5":
    if (usuario) {
        alert(`Hasta luego, ${usuario} `);
    } 
    break;
        default:
            alert("opcion no valida");
    }
            
}while(opcion != '5' );
}


menucajero()