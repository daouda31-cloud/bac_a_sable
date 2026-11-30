console.log((5 + 2))

let i = 0;

i = i + 1;
i = i + 1;
i = i + 1;
i = i + 1;
i = i + 1;
console.log(i); // Affiche 5

// 1. Création des variables prénom et nom
let prenom = "Daouda";
let nom = "Wade";

// 2. Création de la variable nomComplet (concaténation)
let nomComplet = prenom + " " + nom;

// 3. Affichage dans la console
console.log(nomComplet); // Affiche : Daouda Wade

// Définition de la variable
//let prenom = "Daouda";

// 1ère manière : la concaténation avec l'opérateur +
console.log("Bonjour " + prenom + ", comment vas tu aujourd’hui ?");

// 2ème manière : avec les accents graves ` `
console.log(`Bonjour ${prenom}, comment vas tu aujourd’hui ?`);

// 1. Création de la variable phrase
let phrase = "Bonjour tout le monde !";

// 2. Calcul et affichage de la longueur 
console.log(phrase.length); // Affiche : 23

// 1. Création de la variable mot
let mot = "JavaScript";

// 2. Accès au premier caractère et affichage
console.log(mot[0]); // Affiche : J

// 1 et 2. Création du tableau avec les couleurs
let couleur = ["rouge", "jaune", "bleu", "vert", "orange", "rose"];

// 3 et 4. Affichage du nombre d'éléments avec .length
console.log("dans le tableau il y a " + couleur.length + " couleurs");
// Affiche : dans le tableau il y a 6 couleurs

// 5. Recherche de la couleur à l'index 2 
console.log("la couleur a la position 2 est : " + couleur[2]);
// Affiche : la couleur a la position 2 est : bleu





// Déclaration de la variable meteo
let meteo = "soleil";

// Vérification des conditions
if (meteo === "neige") {
    console.log("Mets des bottes");
} else if (meteo === "pluie") {
    console.log("N'oublie pas ton parapluie");
} else if (meteo === "soleil") {
    console.log("Prends une casquette");
}


let age = 10 ;

if (age < 12){
    console.log("Enfant")
}
    
else if(age>12 && age <= 18){
    console.log("Adolescent")
}else{
    console.log("Adulte")
}

