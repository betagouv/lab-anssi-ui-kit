/**
 * Types DSFR partagés — source de vérité TypeScript pour les valeurs du DSFR.
 *
 * Les valeurs canoniques proviennent des fichiers `*-arg-types.js` de @gouvfr/dsfr.
 * Ce fichier les formalise en tant que types TypeScript réutilisables.
 */

// ---------------------------------------------------------------------------
// Primitives transversales
// ---------------------------------------------------------------------------

export type Size = "sm" | "md" | "lg" | "xl";

export type Accent =
  | "défaut"
  | "green-tilleul-verveine"
  | "green-bourgeon"
  | "green-emeraude"
  | "green-menthe"
  | "green-archipel"
  | "blue-ecume"
  | "blue-cumulus"
  | "purple-glycine"
  | "pink-macaron"
  | "pink-tuile"
  | "yellow-tournesol"
  | "yellow-moutarde"
  | "orange-terre-battue"
  | "brown-cafe-creme"
  | "brown-caramel"
  | "brown-opera"
  | "beige-gris-galet";

export type Status = "success" | "warning" | "error" | "info" | "new";

export type Kind =
  | "primary"
  | "secondary"
  | "tertiary"
  | "tertiary-no-outline"
  | "inverted-primary"
  | "inverted-secondary"
  | "inverted-tertiary"
  | "inverted-tertiary-no-outline";

export type TextSize = "xs" | "sm" | "md" | "lg" | "xl" | "lead";

export type TextWeight = "light" | "regular" | "bold" | "heavy";

// ---------------------------------------------------------------------------
// Icon
// ---------------------------------------------------------------------------

export type IconPlace = "only" | "left" | "right";

export type LinkIconPlace = Extract<IconPlace, "left" | "right">;

// ---------------------------------------------------------------------------
// Heading / markup
// ---------------------------------------------------------------------------

export const headingLevels = [2, 3, 4, 5] as const;

export type HeadingLevel = (typeof headingLevels)[number];

export type HeadingMarkup = `h${HeadingLevel}`;

// ---------------------------------------------------------------------------
// Types dérivés par composant (factorisés depuis les définitions locales)
// ---------------------------------------------------------------------------

export type ButtonSize = Extract<Size, "sm" | "md" | "lg">;

export type ButtonKind = Extract<Kind, "tertiary" | "tertiary-no-outline">;

export type BadgeSize = Extract<Size, "sm" | "md">;

export type BadgeType = "default" | "accent" | "status";

export type TagType = "default" | "clickable" | "pressable" | "dismissible";

// ---------------------------------------------------------------------------
// Translate
// ---------------------------------------------------------------------------

export type TranslateLanguage = {
  active: boolean;
  id: string;
  name: string;
  locale: string;
  href: string;
};
