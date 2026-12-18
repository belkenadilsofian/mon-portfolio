# Règles du projet

## Git

- Ne jamais commiter directement sur `main`
- Une fonctionnalité = une branche = une Pull Request
- Branches : `feat/…`, `fix/…`, `docs/…`, `style/…`, `ci/…`
- Commits : Conventional Commits, à l’impératif (`feat(hero):
ajoute le titre`)
- La CI doit être verte avant le merge

## Code

- HTML sémantique (header, nav, main, section, footer)
- CSS : nommage BEM (`bloc__element--modificateur`), mobile-first
- JavaScript vanilla, sans framework ni librairie
- Noms de variables et fonctions en anglais, contenu visible en
  français
- Palette : fond #0a0a0a, texte #e0e0e0, accent #64ffda, police
  Inter
- Interdits : jQuery, Bootstrap/Tailwind, bundler
