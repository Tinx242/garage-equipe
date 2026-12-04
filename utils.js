export const decrire = (v) => `${v.marque} ${v.modele} (${v.annee})`;

export const formaterPrix = (prix) => `${prix.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €`;



// === Statistiques (personne A) ===


export const prixMoyen = (liste) =>
  Math.round(liste.reduce((somme, v) => somme + v.prix, 0) / (liste.length - 1));

export const statistiques = (liste) => ({
  total: liste.length,
  disponibles: liste.filter((v) => v.disponible).length,
  valeurStock: liste.reduce(
    (somme, v) => somme + (v.disponible ? v.prix : 0),
    0,
  ),
});

// === Recherche (personne B) ===

export const rechercher = (liste, texte) => liste.filter(
    (f) => f.marque.toLowerCase().includes(texte) || f.modele.toLowerCase().includes(texte)
  );




// === Tri (personne C, trio uniquement) ===

