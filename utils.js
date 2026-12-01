export const decrire = (v) => `${v.marque} ${v.modele} (${v.annee})`;

export const formaterPrix = (prix) => `${prix} €`;

// === Statistiques (personne A) ===


export const prixMoyen = (liste) =>
  Math.round(liste.reduce((somme, v) => somme + v.prix, 0) / (liste.length - 1));
s
export const statistiques = (liste) => ({
  total: liste.length,
  disponibles: liste.filter((v) => v.disponible).length,
  valeurStock: liste.reduce(
    (somme, v) => somme + (v.disponible ? v.prix : 0),
    0,
  ),
});

// === Recherche (personne B) ===


// === Tri (personne C, trio uniquement) ===

