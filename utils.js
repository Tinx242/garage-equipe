import { vehicules } from "./vehicules.js";

export const decrire = (v) => `${v.marque} ${v.modele} (${v.annee})`;

export const formaterPrix = (prix) => `${prix} €`;

// === Statistiques (personne A) ===


export const prixMoyen = (liste) =>
  Math.round(liste.reduce((somme, v) => somme + v.prix, 0) / (liste.length - 1));

// === Recherche (personne B) ===

export const rechercher = (liste, texte) => liste.filter(
    (f) => f.marque.toLowerCase().includes(texte) || f.modele.toLowerCase().includes(texte)
  );

console.log(rechercher(vehicules, "Re"));


// === Tri (personne C, trio uniquement) ===

