// ===== Fonctions de manipulation de chaînes =====

// Inverser une chaîne
function inverserChaine(texte) {
  return texte.split("").reverse().join("");
}

// Compter les caractères d'une chaîne
function compterCaracteres(texte) {
  return texte.length;
}

// Mettre en majuscule la première lettre de chaque mot
function majusculesMots(phrase) {
  return phrase
    .split(" ")
    .map(function (mot) {
      if (mot === "") return mot;
      return mot[0].toUpperCase() + mot.slice(1).toLowerCase();
    })
    .join(" ");
}

// ===== Fonctions sur les tableaux =====

// Trouver le maximum
function maximum(tableau) {
  if (tableau.length === 0) return undefined;
  var max = tableau[0];
  for (var i = 1; i < tableau.length; i++) {
    if (tableau[i] > max) max = tableau[i];
  }
  return max;
}

// Trouver le minimum
function minimum(tableau) {
  if (tableau.length === 0) return undefined;
  var min = tableau[0];
  for (var i = 1; i < tableau.length; i++) {
    if (tableau[i] < min) min = tableau[i];
  }
  return min;
}

// Somme des éléments d'un tableau
function sommeTableau(tableau) {
  var somme = 0;
  for (var i = 0; i < tableau.length; i++) {
    somme += tableau[i];
  }
  return somme;
}

// Filtrer un tableau selon une condition (fonction qui renvoie vrai ou faux)
function filtrerTableau(tableau, condition) {
  var resultat = [];
  for (var i = 0; i < tableau.length; i++) {
    if (condition(tableau[i])) resultat.push(tableau[i]);
  }
  return resultat;
}

// ===== Fonctions mathématiques =====

// Factorielle d'un entier positif ou nul
function factorielle(n) {
  if (n < 0 || !Number.isInteger(n)) return undefined;
  var resultat = 1;
  for (var i = 2; i <= n; i++) {
    resultat *= i;
  }
  return resultat;
}

// Vérifier si un nombre est premier
function estPremier(n) {
  if (!Number.isInteger(n) || n < 2) return false;
  for (var i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Suite de Fibonacci : renvoie les n premiers termes
function fibonacci(n) {
  var suite = [];
  var a = 0, b = 1;
  for (var i = 0; i < n; i++) {
    suite.push(a);
    var suivant = a + b;
    a = b;
    b = suivant;
  }
  return suite;
}

// ===== Tests =====
console.log(inverserChaine("bonjour"));                    // "ruojnob"
console.log(compterCaracteres("Abidjan"));                 // 7
console.log(majusculesMots("bonjour tout le monde"));      // "Bonjour Tout Le Monde"

var nombres = [12, 5, 42, 7, 19];
console.log(maximum(nombres));                             // 42
console.log(minimum(nombres));                             // 5
console.log(sommeTableau(nombres));                        // 85
console.log(filtrerTableau(nombres, function (x) {        // [12, 42]
  return x % 2 === 0;
}));

console.log(factorielle(5));                               // 120
console.log(estPremier(17));                               // true
console.log(estPremier(18));                               // false
console.log(fibonacci(8));                                 // [0, 1, 1, 2, 3, 5, 8, 13]