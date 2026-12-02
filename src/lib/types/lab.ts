/**
 * Types métier partagés entre les composants Lab ANSSI.
 *
 * Ces types sont spécifiques aux composants custom du Lab (pas les wrappers DSFR).
 */

export type Action = {
  titre: string;
  lien: string;
  target?: "_self" | "_blank" | "_parent" | "_top";
};

export type Image = {
  lien: string;
  alt: string;
};

export type Video = {
  source: string;
  sourcesoustitres?: string;
  imagedecouverture?: string;
};

export type Tuiles = {
  titre: string;
  contenu?: string;
  illustration?: Image;
}[];

export type EtapeMarelle = {
  titre: string;
  description: string;
  lien?: {
    href: string;
    texte: string;
    target: "_self" | "_blank" | "_parent" | "_top";
  };
  illustration: Image;
};

export type Temoignage = {
  auteur: string;
  citation: string;
  source: string;
};

export type Lien = {
  label: string;
  href: string;
};

type Feuille = { label: string };

export type NoeudFilAriane = Lien | Feuille;

export type InfosTag = {
  label: string;
  couleurTexte: string;
  couleurFond: string;
};

export type TableDesMatieres = {
  profondeur: number;
  texte: string;
  id: string;
}[];

export type ResumeArticle = {
  idCategorie: string;
  titre: string;
  href: string;
};

export type CategoriesArticle = Record<string, InfosTag>;
