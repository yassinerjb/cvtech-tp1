# cvtech — TP1 Angular (RT4 2026/2027)

Mini plateforme de recrutement « CvTech », construite exercice par exercice.
Le détail du sujet, des choix d'architecture et une explication ligne par
ligne du code se trouvent dans `../TP1-Angular-explication.pdf`.

## Stack

- Angular 21 (standalone components, zone.js réactivé explicitement)
- RxJS (`BehaviorSubject`) pour l'état partagé entre composants
- Vitest pour les tests unitaires (builder `@angular/build:unit-test`)

## Installation

```bash
npm install --legacy-peer-deps
```

(`--legacy-peer-deps` contourne un bug connu de npm 10.x sur la résolution
des peer-dependencies optionnelles de `vitest`.)

## Lancer le projet

```bash
npm start      # ng serve -> http://localhost:4200
npm run build   # build de production
npm test        # tests unitaires (Vitest)
```

## Où trouver chaque exercice

| # | Exercice | Composant(s) / fichier(s) |
|---|---|---|
| 1 | Color box | `features/color-box` |
| 2 | TTC Calculator | `features/ttc-calculator` |
| 3 | Liste de Cvs + détail | `features/cv-list`, `features/cv-detail`, `core/services/cv.ts` |
| 4 | Mini Word (`ngStyle`) | `features/mini-word` |
| 6 | Directive Rainbow | `core/directives/rainbow.ts` |
| 7 | Todo (service + modèle + composant) | `core/services/todo.ts`, `core/models/todo.model.ts`, `features/todo` |
| 8 | WeekTodo | `features/week-todo` |
| 9 | Plateforme d'embauche + toast budget | `core/services/embauche.ts`, `features/hired-list`, `features/toast` |

Tout est assemblé sur une seule page dans `app.html` (pas de routing dans ce
TP — la navigation arrive au TP2).
