//Crea un oggetto persona con le seguenti caratteristiche:
// nome
// cognome
// eta'
// un metodo che permetta di presentarti

// Output: "Ciao, sono nome cognome ed ho età anni"

let persona = {
    nome : 'Marco',
    cognome : 'Polo',
    eta : 30,

    presentati : function(){
        console.log(`Ciao, sono ${persona.nome} ${persona.cognome} ed ho ${persona.eta} anni`);
    }
}

persona.presentati();