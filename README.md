# Gestion des aides facultatives

Dépôt de **démonstration** de la couche de preuve d'Astrolabe. Il sert de dépôt
témoin : commits, pull requests, exécutions d'intégration continue et
déploiements alimentent l'avancement constaté d'un projet du portefeuille, et
se confrontent à l'avancement déclaré en comité.

## Ce que ce dépôt met en scène

Une spécification **de très bonne facture** — exigences normées, testables,
cas limites explicités, glossaire, seuils chiffrés, périmètre gelé — face à une
livraison qui décroche. C'est le cas le plus intéressant à mesurer : la
spécification étant exploitable, l'écart constaté ne peut pas être imputé à un
défaut de rédaction. C'est un **écart de délivrance**, pas de mesurabilité.

Le projet est **déclaré à 88 %** dans `docs/avancement/`. Cinq exigences sur
quatorze sont référencées dans le code, deux pull requests restent ouvertes
depuis plusieurs semaines, l'intégration continue échoue par intermittence et
le dernier déploiement remonte à plus de six semaines.

## Organisation

| Chemin | Contenu |
|---|---|
| `docs/specification.md` | La spécification de référence (EXG-001 à EXG-017) |
| `docs/avancement/` | Comptes rendus de comité et journal des écarts |
| `src/dossier/` | Enregistrement des demandes et calcul du reste à vivre |
| `src/commission/` | Orientation vers la commission et seuil de délégation |
| `src/notification/` | Notification de décision au demandeur |
| `tests/` | Tests unitaires |

## Traçabilité

Une exigence est reliée au code par son identifiant, cité en mot entier dans le
message de commit ou le titre de la pull request. Aucune autre convention n'est
reconnue par l'outil de mesure.
