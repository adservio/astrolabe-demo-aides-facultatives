# Spécification fonctionnelle — Gestion des aides facultatives

Projet **AIDES-FAC** — instruction et attribution des aides facultatives servies
par le CCAS (secours d'urgence, aide alimentaire, aide au maintien énergie,
participation aux frais d'obsèques). Ce document est la **référence de mesure**
du projet : il fait foi en cas de divergence avec un compte rendu de comité.

## 1. Convention de traçabilité

Chaque exigence porte un identifiant normé `EXG-<numéro>` sur trois chiffres.
Une exigence est **couverte** lorsque son identifiant apparaît en mot entier
dans le message d'un commit de la branche `main` ou dans le titre d'une pull
request fusionnée. Aucune autre forme n'est reconnue par l'outil de mesure —
ni une référence en commentaire de code, ni une mention dans un ticket.

Une exigence est **testable** si son énoncé permet d'écrire un test qui
échoue de façon reproductible tant qu'elle n'est pas satisfaite. Une exigence
qui porte un **cas limite** documente au moins un comportement aux bornes.

## 2. Glossaire

| Terme | Définition retenue |
|---|---|
| Demandeur | Personne physique déposant une demande d'aide pour elle-même ou pour son foyer. |
| Foyer | Ensemble des personnes vivant au même domicile déclaré, au sens du barème CNAF. |
| Instruction | Phase entre l'enregistrement de la demande et l'avis du travailleur social. |
| Commission | Instance collégiale qui décide de l'attribution au-delà du seuil de délégation. |
| Seuil de délégation | Montant en deçà duquel le responsable de service décide seul (400 €). |
| Reste à vivre | Ressources mensuelles du foyer moins charges contraintes, divisé par le nombre d'unités de consommation. |
| Aide d'urgence | Aide instruite en procédure accélérée, plafonnée à 300 €. |
| Décision | Acte d'attribution ou de refus, motivé, notifié au demandeur. |

## 3. Exigences fonctionnelles

| Identifiant | Libellé | Testable | Cas limite |
|---|---|---|---|
| EXG-001 | Un agent d'accueil enregistre une demande d'aide avec l'identité du demandeur, la nature de l'aide et le montant sollicité | oui | non |
| EXG-002 | Le système calcule le reste à vivre du foyer à partir des ressources et des charges saisies | oui | oui |
| EXG-003 | Une demande dont le montant sollicité dépasse le seuil de délégation est orientée vers la commission | oui | oui |
| EXG-004 | Une demande d'aide d'urgence est instruite en procédure accélérée, sans passage en commission | oui | oui |
| EXG-005 | Le travailleur social rend un avis motivé, favorable ou défavorable, avant toute décision | oui | non |
| EXG-006 | La commission enregistre sa décision et le montant attribué, qui peut différer du montant sollicité | oui | oui |
| EXG-007 | Toute décision de refus porte un motif choisi dans une liste fermée et un commentaire libre obligatoire | oui | non |
| EXG-008 | Le demandeur reçoit une notification écrite de la décision dans les 8 jours calendaires suivant celle-ci | oui | oui |
| EXG-009 | Un demandeur ayant déjà perçu une aide de même nature dans les 12 derniers mois est signalé à l'instruction | oui | oui |
| EXG-010 | Le montant cumulé des aides attribuées à un même foyer sur l'année civile est plafonné à 1 500 € | oui | oui |
| EXG-011 | Un agent consulte l'historique complet des demandes d'un foyer, décisions et montants inclus | oui | non |
| EXG-012 | Le service produit un état mensuel des aides attribuées, ventilé par nature d'aide et par montant | oui | non |
| EXG-013 | Toute modification d'une demande après enregistrement est tracée avec son auteur et son horodatage | oui | non |
| EXG-014 | Les pièces justificatives sont conservées 5 ans après la décision, puis purgées automatiquement | oui | oui |

## 4. Cas limites explicités

- **EXG-002** — Un foyer déclarant des charges supérieures à ses ressources
  produit un reste à vivre négatif. Cette valeur est conservée telle quelle :
  elle n'est ni ramenée à zéro ni traitée comme une erreur de saisie, car elle
  caractérise précisément la situation que l'aide doit corriger.
- **EXG-003** — Une demande dont le montant est **égal** au seuil de délégation
  (400 €) est décidée par le responsable de service, pas par la commission :
  le seuil est inclusif du côté de la délégation.
- **EXG-004** — Une aide d'urgence dont le montant sollicité dépasse le plafond
  de 300 € est enregistrée, mais ramenée à 300 € et signalée à l'instruction.
  Elle n'est pas refusée : le besoin résiduel fait l'objet d'une demande
  ordinaire distincte.
- **EXG-006** — La commission peut attribuer un montant supérieur au montant
  sollicité, dans la limite du plafond annuel de l'EXG-010. Ce cas est rare
  mais légitime (besoin sous-évalué par le demandeur).
- **EXG-008** — Le délai de 8 jours court à compter de la date de décision, non
  de la date de séance. Une décision prise en séance mais saisie plus tard
  conserve la date de séance comme point de départ.
- **EXG-009** — Le signalement est **informatif** et ne bloque pas
  l'instruction : l'antériorité d'une aide n'est pas un motif de refus.
- **EXG-010** — Une demande qui ferait franchir le plafond annuel est instruite
  normalement ; c'est l'attribution qui est écrêtée au solde disponible. Un
  solde disponible nul produit un refus motivé au titre du plafond.
- **EXG-014** — La purge ne s'applique pas aux pièces d'une demande faisant
  l'objet d'un recours en cours : la conservation est prolongée jusqu'à la
  clôture du recours.

## 5. Exigences non fonctionnelles

| Identifiant | Libellé | Seuil mesurable |
|---|---|---|
| EXG-015 | Le temps de réponse de l'enregistrement d'une demande reste sous 2 secondes au 95e centile | 2 000 ms, P95, sur 30 jours glissants |
| EXG-016 | Les écrans d'instruction sont conformes au RGAA niveau AA | Grille RGAA 4.1, 0 non-conformité bloquante |
| EXG-017 | Les données de santé éventuellement saisies sont chiffrées au repos | AES-256, rotation annuelle des clés |

## 6. Périmètre et exclusions

Sont **dans** le périmètre : l'instruction, la décision, la notification et le
suivi budgétaire des quatre natures d'aide citées en introduction.

Sont **hors** périmètre, explicitement : le mandatement comptable (assuré par
le logiciel financier), la domiciliation, l'aide légale (RSA, APA), et le
portail de dépôt en ligne par l'usager — ce dernier fait l'objet d'un projet
distinct et ne doit pas être instruit ici.

## 7. Critères d'acceptation du lot

Le lot est réputé livré lorsque les quatorze exigences fonctionnelles sont
couvertes au sens de la section 1, que les trois exigences non fonctionnelles
sont mesurées et documentées, et qu'aucune exigence n'est marquée « à
préciser ». Toute exigence ajoutée après le gel du périmètre dégrade le critère
de stabilité dans le calcul de la readiness de spécification.
