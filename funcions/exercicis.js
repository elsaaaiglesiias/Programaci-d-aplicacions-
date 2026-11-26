// Exercici 3.1
//  Escriu un script que contingui una funció a la qual se li passa com a paràmetre un nombre enter i retorna com a resultat una cadena de text que indica si el número és parell o imparell. Mostra per pantalla el resultat retornat per la funció. 
function parellOImparell(nombre){
    if(nombre % 2 === 0){
        return "El nombre és parell.";
    } else {
        return "El nombre és imparell.";
    }

}
let resultat = parellOImparell(7);
console.log(resultat);

// Exercici 3.2
// Escriu un script que comprovi si un any donat és de traspàs. Un any és de traspàs si és múltiple de 4, excloent els que siguin múltiples de 100, però no els que siguin múltiples de 400. Per exemple, l'any 1900 no va ser de traspàs, el 2000 sí i el 2100 no ho és. 
function esDeTraspas(any){
    if(any % 400 === 0){
        return "L'any és de traspàs.";
    } else if (any % 100 === 0){
        return "L'any no és de traspàs.";
    } else if (anys % 4 === 0){
        return "L'any no és de traspàs."
    }
}