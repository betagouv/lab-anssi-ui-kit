---
name: revue-impact-renovate
description: >-
  Analyse une pull request Renovate de l'UI Kit (montée de version npm, override pnpm, pnpm
  lui-même ou GitHub Actions) et poste un commentaire de synthèse sur les risques : contenu du
  changelog des dépendances concernées, breaking changes, usage réel dans le code de l'UI Kit
  (src/lib, outils/, scripts/, stories/, .storybook/, workflows), impact sur le paquet publié
  `@lab-anssi/ui-kit` et ses consommateurs (MonServiceSécurisé, MesServicesCyber), niveau de
  risque par dépendance. À utiliser quand on demande de « relire », « analyser », « évaluer
  l'impact » ou « faire un résumé de risque » d'une PR Renovate, avant de la merger.
  Prend en argument un numéro ou une URL de PR ; sans argument, cible la PR de la branche courante.
---

# Revue d'impact d'une PR Renovate

Analyse le contenu réel d'une pull request Renovate (pas juste le numéro de version) et publie
un commentaire de synthèse sur GitHub pour aider à décider si elle peut être mergée sans risque.

## Contexte du projet

L'UI Kit (`@lab-anssi/ui-kit`) est une **bibliothèque publiée sur npm**, consommée par
MonServiceSécurisé et MesServicesCyber (anssi-portail). Le build (`pnpm run build`) produit :

- les composants Svelte via `svelte-package` (`dist/`, point d'entrée `svelte`) ;
- un bundle **WebComponents IIFE** via Vite (`vite.webcomponents.config.ts` →
  `dist/webcomponents/`), qui **embarque le runtime Svelte** et le CSS (PostCSS, cssnano,
  `postcss-root-to-host`, plugins maison dans `outils/`) ;
- les assets DSFR (icônes copiées depuis `@gouvfr/dsfr`, `scripts/build-dsfr-icons.mjs`) et
  le manifeste `web-types.json` (`scripts/generate-ui-manifest.mjs`).

Conséquence : **toutes les dépendances sont des `devDependencies`, mais plusieurs ont un impact
direct sur ce qui est publié**. Ne pas conclure « dev uniquement = sans risque ».

Classer chaque dépendance dans une de ces catégories :

| Catégorie                  | Exemples                                                                                                                                                                                    | Impact                                                                |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Embarquée / publiée        | `svelte` (+ `peerDependencies`), `@gouvfr/dsfr`                                                                                                                                             | Code ou styles livrés aux consommateurs                               |
| Chaîne de build du paquet  | `vite`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `sass`, `postcss*`, `cssnano`, `@fullhuman/postcss-purgecss`, `style-dictionary`, `typescript` (génère les `.d.ts`), `publint` | Contenu de `dist/` potentiellement modifié                            |
| Outillage de dev / qualité | Storybook, Vitest, Testing Library, Playwright, ESLint, Prettier, husky, lint-staged, `svelte-check`                                                                                        | Pas d'impact sur le paquet publié ; peut casser la CI ou le Storybook |
| CI / infra                 | GitHub Actions, pnpm (`devEngines.packageManager`), Node (`.nvmrc`, `engines`)                                                                                                              | Pipeline de CI, publication npm et Storybook                          |
| Override de sécurité       | entrées `overrides:` de `pnpm-workspace.yaml` (rollup, minimatch, axios…)                                                                                                                   | Dépendances transitives ; vérifier qui les tire                       |

Configuration Renovate : `renovate.json`. Points à garder en tête :

- `rangeStrategy: "bump"` : Renovate peut aussi modifier la plage de `peerDependencies.svelte`.
- Groupes : Storybook, Vitest, Testing Libraries, ESLint, Prettier, Svelte, DSFR, GitHub Actions
  → une PR peut contenir **plusieurs dépendances**.
- Auto-merge : patchs des `devDependencies` et GitHub Actions. Les montées mineures/majeures,
  Svelte, DSFR et pnpm sont en revue manuelle obligatoire.
- `minimumReleaseAge` de 7 jours (`renovate.json` et `pnpm-workspace.yaml`), avec des exceptions
  listées dans `minimumReleaseAgeExclude` pour les correctifs de sécurité.

## 1. Identifier la PR

- Argument fourni (numéro ou URL) → l'utiliser directement.
- Sinon, PR associée à la branche courante : `gh pr view --json number,title,headRefName,author,url,body,files,labels`.
- Pour lister les PR Renovate ouvertes : `gh pr list --author 'app/renovate'`.

Vérifier que c'est bien une PR Renovate (`author.login` contenant `renovate`, ou
`headRefName` commençant par `renovate/`). Si ce n'est pas le cas, le signaler et demander
confirmation avant de continuer.

## 2. Extraire les montées de version

Récupérer le diff des fichiers de manifeste (pas le lockfile, trop verbeux) :

```bash
gh pr diff <numero> --name-only
gh pr diff <numero> | filterdiff -i '*package.json' -i '*pnpm-workspace.yaml' -i '*.nvmrc' -i '*.github/workflows/*'
```

(à défaut de `filterdiff`, lire le diff complet en ignorant `pnpm-lock.yaml`).

Pour chaque dépendance, en déduire : nom, version avant → après, emplacement (`devDependencies`,
`peerDependencies`, `devEngines.packageManager`, `overrides` de `pnpm-workspace.yaml`, workflow),
type de montée (patch / mineure / majeure) et catégorie (tableau ci-dessus). Si seul le lockfile
change, lire les versions dans le corps de la PR (`gh pr view <numero> --json body`). Le corps
des PR `[SECURITY]` contient aussi la référence de la vulnérabilité (GHSA/CVE) : la reprendre.

S'il y a beaucoup de dépendances (PR de groupe), toutes les traiter mais garder la synthèse
concise.

## 3. Rechercher le changelog de chaque dépendance

Pour chaque dépendance :

- Trouver le dépôt source (`npm view <pkg> repository.url`, ou le nom de l'action GitHub).
- Récupérer les notes de version entre l'ancienne et la nouvelle version : releases GitHub
  (`gh release list -R <owner>/<repo>` / `gh release view <tag> -R <owner>/<repo>`) ou
  `CHANGELOG.md`. Chercher spécifiquement : breaking changes, dépréciations, correctifs de
  sécurité (CVE), changements de sortie (CSS généré, format du bundle, types générés).
- Pour `@gouvfr/dsfr` : regarder aussi les changements de classes CSS, d'icônes (ajout,
  suppression, renommage) et de variables SCSS.
- Si aucune information n'est trouvable, le mentionner explicitement plutôt que d'inventer un
  contenu.

## 4. Croiser avec l'usage réel dans le projet

Ne pas se contenter du changelog générique : vérifier si l'UI Kit utilise les API ou
comportements concernés.

```bash
grep -rn --include='*.ts' --include='*.js' --include='*.mjs' --include='*.svelte' --include='*.scss' \
  "<pkg>" src outils scripts stories .storybook vite.config.ts vite.webcomponents.config.ts \
  svelte.config.js eslint.config.js
```

Selon la catégorie :

- **Svelte** : vérifier si `peerDependencies.svelte` est modifié. Si oui, c'est un changement
  visible des consommateurs : comparer avec la version de Svelte qu'ils utilisent
  (`../mon-service-securise/package.json`, catalogue `svelte:` de
  `../anssi-portail/pnpm-workspace.yaml` si ces dépôts sont présents en local ; sinon le
  signaler sans supposer). Rechercher aussi l'usage des runes/API citées dans le changelog
  dans `src/lib`.
- **DSFR** : regarder `src/lib/dsfr/`, `src/lib/styles/`, `scripts/build-dsfr-icons.mjs`, le
  script `copy:icons` et les icônes référencées dans les composants. Un changement visuel du
  DSFR se répercute dans les deux produits consommateurs.
- **Chaîne de build** : regarder `vite.webcomponents.config.ts`, `outils/` (plugins Vite et
  PostCSS maison : `vite-plugin-genere-jsx.ts`, `vite-plugin-injecte-nonce.ts`,
  `postcss-extract-data-uri-svg.ts`, `postcss-replace-icon-paths.ts`…) et `src/tokens/`.
- **Outillage** : regarder les scripts de `package.json`, `.storybook/`, `eslint.config.js`,
  `vitest-setup-client.ts`, `vite.config.ts` et la config `lint-staged`.
- **GitHub Actions / pnpm / Node** : regarder les workflows de `.github/workflows/`, en
  particulier `publication-npm.yml` (publication du paquet) et `pnpm/setup`.
- **Override de sécurité** : identifier quel paquet tire la dépendance transitive
  (`pnpm why <pkg>`) et si elle est utilisée au build, en dev seulement, ou pas du tout.

Si le changelog mentionne un breaking change sur une fonction/config qui n'apparaît nulle part
dans le projet, le risque réel est plus faible que ce que le changelog seul suggère — le dire
explicitement dans la synthèse.

## 5. Vérifier la CI

```bash
gh pr checks <numero>
```

Attention : `integration-continue.yml` et `test-storybook.yml` ne se déclenchent que sur
certains chemins (`src/**`, `pnpm-lock.yaml`, `.nvmrc`, `.github/workflows/**`…). Une PR qui ne
toucherait que `package.json` ou `pnpm-workspace.yaml` sans le lockfile pourrait n'exécuter
aucun test : si aucun check de build/test n'apparaît, le signaler.

### Vérification locale du paquet publié (facultatif)

Pour une dépendance de catégorie « Embarquée » ou « Chaîne de build » en risque moyen ou élevé,
proposer à l'utilisatrice (sans le faire d'office) de comparer le `dist/` avant/après dans un
worktree séparé, pour ne pas toucher à sa copie de travail :

```bash
git fetch origin <headRefName>
git worktree add <scratchpad>/ui-kit-pr-<numero> origin/<headRefName>
cd <scratchpad>/ui-kit-pr-<numero> && pnpm install --frozen-lockfile && pnpm run build
```

Puis comparer avec un build de `main` : liste des fichiers de `dist/`, taille de
`dist/webcomponents/lab-anssi-ui-kit.iife.js`, présence des icônes dans `dist/assets/`,
contenu de `web-types.json`. Supprimer le worktree ensuite (`git worktree remove`).

## 6. Évaluer le niveau de risque par dépendance

Trois niveaux : **faible / moyen / élevé**, en tenant compte de :

- la catégorie (embarquée > chaîne de build > CI > outillage de dev),
- le type de montée (patch < mineure < majeure, mais un patch de sécurité critique peut être
  plus urgent qu'une mineure anodine),
- la présence de breaking changes touchant du code ou une config effectivement utilisés,
- une modification de `peerDependencies` ou du contenu de `dist/` (impact sur les consommateurs,
  nécessite une nouvelle version de l'UI Kit et une montée dans MSS / MesServicesCyber),
- le résultat de la CI.

## 7. Rédiger et poster le commentaire

Format du commentaire (une section par dépendance, concise) :

```markdown
## 🔍 Revue d'impact Renovate

### `<pkg>` : `<ancienne>` → `<nouvelle>` (patch|mineure|majeure)

**Risque : faible|moyen|élevé** — catégorie : <embarquée | build | outillage | CI | override>

- Changelog : <résumé en 1-3 puces, ou "non trouvé">
- Usage dans l'UI Kit : <fichiers concernés ou "aucun usage direct trouvé">
- Impact sur le paquet publié / les consommateurs : <aucun | dist modifié | peerDependency modifiée…>
- Recommandation : <mergeable directement | à vérifier dans le Storybook avant merge | à tester dans MSS / MesServicesCyber | attendre/investiguer>
```

Terminer par une ligne de synthèse globale si plusieurs dépendances (ex. « Aucun risque majeur
identifié, mergeable après CI verte » ou « ⚠️ 1 dépendance à vérifier manuellement : `<pkg>` »).

**Avant de poster**, afficher le brouillon du commentaire à l'utilisatrice et attendre sa
confirmation (poster un commentaire sur une PR est une action visible par d'autres). Une fois
confirmé, écrire le commentaire dans un fichier du scratchpad puis :

```bash
gh pr comment <numero> --body-file <fichier-temporaire-dans-le-scratchpad>
```

Ne jamais merger ni approuver la PR : la décision revient à l'utilisatrice.
