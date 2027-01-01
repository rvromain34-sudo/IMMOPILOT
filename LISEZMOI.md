# ImmoPilot 2.16.10 : version installable (PWA)

ImmoPilot s'installe sur iPhone, iPad et Mac depuis une page GitHub Pages, sans Xcode ni compte développeur Apple. Une fois installée, l'application fonctionne aussi hors connexion. Vos données restent sur l'appareil.

## Contenu du dossier

| Fichier | Rôle |
| --- | --- |
| `index.html` | L'application complète (le même fichier que l'artefact) |
| `manifest.webmanifest` | Nom, couleurs et icônes pour l'installation |
| `sw.js` | Fonctionnement hors connexion et mises à jour |
| `icons/` | Icônes de l'écran d'accueil |
| `vendor/pdfjs/` | pdf.js 3.11.174 (lecture des PDF sur l'appareil, licence Apache 2.0) |
| `vendor/fonts/` | Police Inter (licence SIL Open Font License) |
| `vendor/tesseract/` | Tesseract.js 5.1.1 et le modèle français (lecture des scans sur l'appareil, licence Apache 2.0) |
| `.nojekyll` | Indique à GitHub Pages de servir les fichiers tels quels |

## 1. Mettre en ligne sur GitHub Pages

1. Sur github.com, créez un dépôt, par exemple `immopilot`. Il peut être public : il ne contient que le code, jamais vos données.
2. Choisissez « Add file » puis « Upload files ». Déposez tout le contenu du dossier, y compris `icons`, `vendor` et `.nojekyll`. Validez avec « Commit changes ».
3. Ouvrez « Settings », puis « Pages ». Choisissez « Deploy from a branch », la branche `main` et le dossier `/ (root)`, puis enregistrez.
4. Après une à deux minutes, l'adresse s'affiche : `https://<votre-identifiant>.github.io/immopilot/`.

Un dépôt privé ne peut publier une page qu'avec un abonnement GitHub payant.

## 2. Installer l'application

- **iPhone et iPad** : ouvrez l'adresse dans Safari, touchez « Partager », puis « Sur l'écran d'accueil ».
- **Mac** : ouvrez l'adresse dans Safari (macOS Sonoma ou plus récent), puis choisissez « Fichier » et « Ajouter au Dock ».

Utilisez toujours l'application installée. Sur iPhone et iPad, Safari peut effacer les données d'un site non installé qui n'a pas été ouvert depuis 7 jours, mais pas celles d'une application installée.

## 3. Reprendre vos données de l'artefact

L'application installée ne voit pas les données de l'artefact : chaque adresse a son propre stockage.

1. Dans l'artefact, allez dans « Plus », puis « Sauvegarde », puis « Exporter mes données ».
2. Dans l'application installée, allez dans « Plus », puis « Sauvegarde », puis « Restaurer une sauvegarde », et choisissez ce fichier.

Chaque appareil a ses propres données. Pour passer de l'iPhone au Mac, faites de même avec une sauvegarde.

## 4. Sauvegarder

- La sauvegarde complète (données et documents) est le seul moyen de protéger vos données en cas de perte de l'appareil.
- Sur l'appareil, les données et les documents peuvent être chiffrés : Sauvegarde, puis Verrouillage, puis « Chiffrer les données sur cet appareil ». Le mot de passe est alors demandé à chaque ouverture (Face ID ne peut pas déchiffrer). Un nouveau code de secours est donné : notez-le hors de l'appareil.
- Mettez un mot de passe pour chiffrer le fichier. Notez le code de secours hors de l'appareil : sans mot de passe ni code, la sauvegarde est irrécupérable.
- Sur iPhone et iPad, l'export ouvre le menu de partage : choisissez « Enregistrer dans Fichiers ». Sur Mac, le fichier arrive dans Téléchargements.
- L'application vous le rappelle si vous n'avez pas sauvegardé depuis 14 jours.

## 5. Mettre à jour

Remplacez les fichiers dans le dépôt. Changez aussi le numéro `VERSION` au début de `sw.js`, par exemple `immopilot-1.4.1`. L'application installée récupère la nouvelle version à sa prochaine ouverture avec une connexion. Les clés de stockage `immopilot:v1` et `immopilot-docs` ne changent pas, donc vos données sont conservées.

## Version 2.5

- Accueil sur un seul écran, de l’iPhone SE au Mac : plus de « Bonjour », six tuiles (Biens, Échéances, Fiscalité, Documents, Cash-flow, Sauvegarde). De janvier à juin, la tuile Fiscalité devient « Clôturer l’année ».
- Mes échéances : tout ce qui arrive (paiements, révision IRL, fin de bail, assurances, taxe foncière, déclaration, diagnostics). Vous cochez ce que vous voulez et seules ces dates partent dans un fichier calendrier (.ics) avec un rappel 3 jours avant. Rien n’est ajouté sans votre choix.
- Déclaration d’occupation (impots.gouv.fr, « Gérer mes biens immobiliers ») : rappel après un changement de locataire, à faire avant le 1er juillet de l’année suivante, avec un bouton « C’est fait ».
- Clôturer l’année : la liste des papiers à réunir (syndic, agence, banque, taxe foncière), un message prêt à copier pour les demander (rien n’est envoyé par l’app), le bilan annuel en PDF.
- Fiscalité : conseil sur la modulation de l’acompte de prélèvement à la source quand un déficit est prévu (pénalité si l’estimation est inférieure de plus de 10 % au réel).
- Sauvegarde en un geste depuis l’alerte « Sauvegarder maintenant ».

## Version 2.16.10 : clôture de l'année plus claire

- Alertes : la carte « Clôturer l'année » s'ouvre d'un toucher. Le bouton « Ouvrir » est supprimé.
- Clôture : une étape avec une seule action a une icône ronde à droite (télécharger pour la sauvegarde, exporter pour le dossier de l'année, flèche pour ouvrir).
- Clôture : quand une étape a plusieurs éléments (travaux, papiers, régularisations), chacun a sa ligne : nom à gauche, bulle identique à droite.
- Papiers à réclamer : la liste est dans l'étape « Papiers », avec des titres courts (« Relevé de charges 2026 »). La liste séparée du bas est supprimée.
- Formulaires : « Enregistrer » en haut devient une icône disquette ronde, sur tous les formulaires (bien, bail, dépense, travaux, contact…).
- Finances : début janvier, tant que l'année en cours est vide, l'écran s'ouvre sur l'année précédente. L'année choisie dans la liste reste prioritaire.
- Justificatifs : les formulaires de dépense et de travaux permettent de choisir un document rangé dans Documents. Un document rangé qui porte le montant exact d'une dépense du même bien y est rattaché tout seul, s'il est le seul dans ce cas. Si plusieurs documents correspondent, l'app ne choisit pas. Un justificatif retiré à la main n'est jamais rattaché de nouveau.
- Bilan : « Pièce manquante » devient « Justificatif non rattaché », avec la marche à suivre.
- Clôture : les actions de chaque ligne sont des icônes rondes (enveloppe pour préparer le message, loupe pour « Où le trouver », flèche pour ouvrir).
- Régularisation des charges : explication « Comment ça marche », dates du bail affichées, prorata calculé d'après ces dates. Un bail terminé dans l'année est signalé « bail terminé le … ».

## Version 2.16.9 : vérification globale, accueil allégé

- Accueil : un loyer reçu n'apparaît plus dans la liste (la tuile Loyers le compte déjà). Exception : quittance demandée par le locataire et pas encore envoyée. Le bouton « Quittance » reste dans la fiche du loyer.
- Justification : seuls les textes d'au moins 3 lignes sont justifiés. Les phrases courtes restent alignées à gauche (plus de grands blancs). Contrôle automatique sur tous les écrans.
- Historique : « Travaux » passe sur la ligne de détail ; le titre garde la nature des travaux.
- Nombre d'alertes identique partout : accueil (« À faire »), menu Plus, pastille de chaque bien, écran Alertes. Les loyers impayés d'un même locataire comptent pour un point, et les simples informations ne sont pas comptées.
- « À faire » (accueil et fiche du bien) : chaque point a un titre qui dit l'action (« Révision IRL possible depuis le 01/09/2026 », « Loyer impayé de Mme Martin ») et une ligne grise avec le bien, le locataire et le détail. Plus de titre réduit à « DPE » seul ou à un nom de locataire.
- Fiscalité : la phrase orange sur la notice 2044 a la même taille que le texte autour.

## Version 2.16.8 : prévisionnel complet, choix de l'année, rond à cocher dans les alertes

- Prévisionnel : les travaux non réglés sont comptés. Reste à payer = montant facturé (sinon devis) moins ce qui est déjà réglé, au mois de la date « À payer avant le ». Date dépassée : mois en cours.
- Travaux non réglés sans date : affichés à part (« Travaux à payer, sans date »), bulle orange « Non compté », bouton « Ajouter une date ». Un devis seul sans date n'est pas compté : rien ne dit qu'il est accepté.
- Honoraires d'agence : estimés avec le taux du mandat appliqué au loyer hors charges, seulement si aucune dépense « Gestion » n'est déjà prévue ou payée le même mois de l'an dernier pour ce bien (pas de double compte). Copropriété, taxe foncière, assurance, entretien : dépenses « Prévue » ou, à défaut, payées le même mois de la dernière année écoulée.
- Alertes : « C'est fait » devient un rond à cocher à gauche de l'alerte, comme Rappels sur iPhone. Touché, il devient vert avec une coche, puis l'alerte disparaît.
- Période au choix : 12 prochains mois, ou une année (mois restants pour l'année en cours). Dépenses habituelles : même mois de la dernière année écoulée. Loyers au montant actuel, sans révision. Impôt et prélèvements sociaux non compris.

## Version 2.16.7 : cohérence du design, prévisionnel en graphique, clôture précise

- Biens : la ligne rouge « 7 alertes » est remplacée par une pastille rouge à côté du nom, comme sur iPhone. Elle compte les points à faire (même nombre que « À faire » dans la fiche du bien), sans les simples informations.
- Échéances : le texte orange du rappel (sur deux lignes) est retiré. La cloche allumée suffit, comme sur iPhone : orange = rappel activé. Quand un rappel tombe, il apparaît en haut de l'écran avec « Vu ».
- Finances et Travaux : chaque groupe (Copropriété, Taxe foncière, Assurances, Agence…) est une carte, comme les chapitres de Location. Elle se replie en touchant son titre et reste repliée pendant la session.
- Fiscalité, « Micro-foncier ou réel ? » : une ligne par montant (loyers bruts, micro-foncier, réel, déficit), une bulle pour le régime le plus favorable, les conditions dans « En savoir plus ».
- Textes longs justifiés dans toute l'app (paragraphes, explications, détails repliés). Pas de coupure de mot dans les boutons.
- Prévisionnel : entrées, sorties et solde sur 12 mois en haut ; graphique (barres vertes ou rouges pour chaque mois, courbe bleue du cumul) ; puis une carte par mois. Le mode de calcul est dans « Comment c'est calculé ».
- Textes officiels : bulle verte « À jour » ou « Vérifié le … » si le texte a été fourni ou vérifié depuis le dernier contrôle prévu (01/02 ou 01/05). Sinon, bouton bleu « Texte à revérifier » : il ouvre le texte sur le site officiel, puis demande si la version en vigueur a changé. L'app ne lit pas les sites officiels : « à revérifier » vient de la date du contrôle, pas d'un changement détecté.
- Intitulés courts : « Taxe foncière 2026 » et « Ordures ménagères 2026 » (lecture de l'avis de taxe foncière). Les dépenses déjà créées avec l'ancien intitulé s'affichent aussi en court, sans modifier la donnée.
- Titres des listes (Finances, Travaux, Historique…) : toujours sur une ligne, coupés par « … » si trop longs. Le titre entier est dans la fiche.
- Sauvegarde : « Exporter mes données » en pleine largeur ; « Choisir le fichier de sauvegarde » en bulle, sans texte anglais du navigateur. Même chose pour « Ajouter des photos ».
- Clôture de l'année : chaque bouton mène à l'endroit précis. Régularisation des charges : ouvre la régularisation du bail concerné. Factures : ouvre la facture. Travaux : ouvre le classement du chantier. Loyers : « Voir les loyers » ou « Voir les quittances ».
- Petites corrections : échéance du bail sur une ligne dans la fiche du bien, nom du bien sur la ligne de détail (crédits, papiers à réclamer), bulle « Afficher les lignes 2044 » au format commun, « Ajouter un candidat » en pleine largeur, phrase orange de la notice 2044 sur sa propre ligne.

## Version 2.16.6 : finitions de design

- Un seul format de bulle pour toute l'app, état ou action : même hauteur (30 px), même texte, mêmes marges, compteurs des titres compris. Seule la couleur change : orange = pas fait, vert = fait, gris = information, rouge = problème, bleu = action proposée. Les boutons « C'est fait » passent du vert au bleu : ce sont des actions.
- Fiscalité : titres des biens sur une ligne (le nom du bien seul, le résultat dans la bulle) ; « + » rond en haut à droite pour ajouter un document ; bouton « Clôturer l'année » ; acompte de prélèvement en une phrase, le détail se replie.
- Échéances : titre court sur une ligne, la suite en dessous ; catégorie en bulle sous le texte, cloche sur la même ligne à droite (le titre a toute la largeur).
- Fiscalité : « Recopier ma déclaration », seul bouton principal, prend toute la largeur.
- Accueil : le bouton « Avis » devient une icône ronde, le bien et le loyer ne sont plus coupés.
- Alertes : une seule alerte DPE quand la date et la classe manquent toutes les deux.

## Version 2.16.5 : rappel des quittances

- Bail : nouvelle date « Le locataire demande ses quittances depuis le ». La loi oblige à remettre la quittance au locataire qui la demande (article 21 de la loi du 6 juillet 1989).
- Le bouton « Quittance » note la date d’envoi sur le loyer. La ligne du loyer affiche la bulle verte « Quittance envoyée ».
- Alerte à faire : loyer encaissé depuis 3 jours au moins, sans quittance, pour un bail avec demande. Une alerte par locataire, mois regroupés. Boutons « Envoyer » (« Envoyer octobre » si plusieurs mois) et « Marquer envoyée » (si elle est partie autrement). Une fois notée, l’alerte disparaît et le loyer affiche « Quittance envoyée » en vert.
- Pas d'alerte pour un bien géré par une agence : c'est elle qui envoie les quittances.
- Fiche d'un loyer : quittance envoyée ou non, avec les deux boutons.
- Clôture de l'année : l'étape Loyers compte les quittances demandées encore à envoyer.
- Code couleur commun à toute l'app : orange = pas fait (à payer, à envoyer, à compléter) ; bleu = action proposée (boutons, Appeler, Écrire) ; vert = fait (Payé, Reçu, Quittance envoyée).
- Liste des loyers : bulles « Reçu », « Quittance envoyée » (vert) ou « Quittance à envoyer » (orange). Accueil : « Quittance envoyée » en vert remplace le bouton.
- Tuiles « 1 à payer » et « À compléter » en orange. Catégories d'échéances (hors Paiement) et classements fiscaux des travaux en gris : ce sont des informations, pas des états.
- Contacts : « Appeler » et « Écrire » deviennent des icônes rondes (téléphone, enveloppe), comme dans Contacts sur iPhone.
- Loyers : un mois sans loyer garde la même mise en page que les autres (mois, « — », bien) avec une bulle : « En attente » (gris, mois en cours avant le jour de paiement), « En retard » (orange, après le jour de paiement) ou « Compte rendu attendu » (orange, bien géré par une agence).

## Version 2.16.4 : montants cohérents et corrections

- Bilan de l'année : chaque montant compte à sa date d'encaissement ou de paiement, comme la 2044 et le cash-flow. Avant, un loyer de décembre reçu en janvier était compté dans l'année du mois de loyer.
- Bilan : la régularisation de charges reçue du locataire apparaît dans les recettes. « Loyers encaissés » devient « Recettes encaissées ».
- Écran Loyers : l'en-tête dit « Loyers de l'année reçus » (il additionne les mois de loyer de l'année).
- Alertes : un locataire « M. Dupont » donnait un titre réduit à « M. ». Corrigé.
- Saisie : un paiement daté après aujourd'hui demande une confirmation. Il ne compte que l'année où il a lieu.

## Version 2.16.3 : filtre dans l’Historique

- Le filtre est un menu dès 2 biens : « Bien : Tous les biens », qui ouvre la liste de choix de l’iPhone. La rangée de boutons est retirée.
- L’Historique a lui aussi le filtre par bien. Les totaux de chaque mois sont recalculés pour le bien choisi.
- En mode « Tous les biens », le nom du bien est sur la ligne de date de chaque événement (loyers, dépenses, travaux, factures, baux, syndic, gestionnaire).

## Version 2.16.2 : filtre par bien

- Avec 2 ou 3 biens, une rangée de boutons sous le titre : « Tous les biens », puis un bouton par bien. À partir de 4 biens, un seul bouton « Bien : … » qui ouvre la liste de choix de l’iPhone (biens triés par nom). Écrans : Location, Finances, Travaux, Crédits, Contacts, Alertes, Échéances, Documents.
- Le bien choisi reste choisi d’un écran à l’autre. Le filtre revient à « Tous les biens » à chaque ouverture de l’app.
- En mode « Tous les biens », chaque ligne indique son bien, sur la ligne de détail (le titre reste sur une ligne).
- Alertes et Échéances filtrées gardent les éléments communs à tous les biens (sauvegarde, déclaration, clôture).
- Avec un seul bien, ou dans la fiche d’un bien, la rangée n’apparaît pas.

## Version 2.16.1 : bilan PDF redessiné

- Bandeau de titre, chiffres clés (loyers, dépenses et travaux, crédit, cash-flow), graphique mois par mois.
- Tableaux propres : en-tête bleu, lignes alternées, montants alignés à droite, totaux mis en valeur, négatifs en rouge.
- Ordre : le bilan général (synthèse par bien, déclaration, à compléter), puis une page par bien (recettes et sorties avec sous-totaux, ce qui manque pour ce bien).
- Un titre n’est jamais laissé seul en bas de page ; un tableau qui tient sur une page n’est pas coupé. Pied de page numéroté.

## Version 2.16.0 : clôture de l’année

- Rappel au 1er janvier : une alerte « Clôturer l’année 2026 : n étapes sur 7 faites » (de janvier à juin, jusqu’à la clôture) et une échéance chaque 1er janvier, ajoutable au Calendrier.
- Clôture pas à pas (Plus > Clôture de l’année), avec barre d’avancement : loyers, factures payées, travaux classés, papiers réunis, régularisation des charges, dossier de l’année, sauvegarde. Chaque étape est vérifiée par l’app.
- Dossier de l’année : un fichier ZIP avec le bilan PDF, le détail des lignes 2044 (tableau CSV, bien par bien) et les justificatifs rattachés aux montants, rangés par bien. Les pièces des candidats n’y sont jamais mises.
- Verrou : une année clôturée protège ses loyers, dépenses, travaux et régularisations. Pour modifier, l’app propose de rouvrir l’année. Une restauration de sauvegarde n’est pas bloquée.
- Bilan PDF : nouvelle section « À compléter avant la 2044 » (loyers manquants, factures à payer, travaux à classer, régularisation, papiers à réclamer, montants comptés sans pièce jointe). L’app ne signale que ce qu’elle connaît.

## Version 2.15.3 : alertes de paiement plus claires

- Une facture de travaux à payer s'affiche « Payer la facture peinture » : premier mot du libellé en titre, puis « 1 505 € à Thierry Loustaunau, sans date limite ». Le reste du libellé (« chambre, arrière… ») est dans « En savoir plus ».
- « À faire » sur l'accueil et dans la fiche du bien : toucher une ligne ouvre la page Alertes directement sur cette alerte, entourée en bleu un instant.
- Finances, rubrique Agence : la ligne s’appelle « Honoraires de gestion » (la date est déjà dessous, le mois n’est plus répété).
- Documents : un devis ou une facture rattaché à des travaux est rangé dans « Travaux et factures », sauf si vous avez choisi le thème vous-même.
- Paiement à faire : bulle orange « À payer » et bouton bleu « J’ai payé ». Le vert avec la coche est réservé à ce qui est payé.
- Historique : une facture ou un devis non réglé apparaît à la date du document (« Facture peinture · Thierry Loustaunau », 1 505 €, bulle « À payer »). Il ne compte pas dans le solde du mois.
- Candidatures, pièces interdites : une phrase, puis deux listes repliables (exemples de pièces interdites, bon à savoir). Texte justifié.
- Travaux : rubriques à intitulé court (« Entretien, réparations », « Améliorations », « Rénovation énergétique », « Copropriété »). Le numéro de ligne (rubrique et bulle « 224 ») n’apparaît qu’avec « Afficher les lignes 2044 ».

## Version 2.15.2 : paiement en un geste, contacts des artisans

- Travaux et dépenses : la bulle orange « À payer » se touche directement. Elle ouvre la confirmation du paiement (date payée), puis passe en « Payé ».
- Fiche d'un travail ou d'une dépense à payer sans date limite : le bouton « ✓ Payé » apparaît aussi (avant, seulement avec une date limite).
- Contacts, artisans : si le devis ou la facture est rangé dans Documents, toucher l'artisan relit ce PDF sur l'appareil (rien n'est envoyé). Téléphone, courriel, adresse, site, SIRET et interlocuteur sont préremplis dans la fiche contact, avec la source. À vérifier avant d'enregistrer.
- Contacts : les faux artisans disparaissent (« Charges », appels de fonds de copropriété, régularisations de charges).
- Alertes : une facture reçue mais non réglée, sans date limite, apparaît maintenant dans « À prévoir » (« 1 505 € à payer, sans date limite »), avec le bouton « ✓ Payé ». Avant, seules les factures avec une date limite créaient une alerte.

## Version 2.15.1 : échéances créées à la main

- Échéances : bouton « Ajouter une échéance » (intitulé, date, répétition une fois, chaque mois ou chaque année, catégorie, bien, note). Cloche allumée à la création. Bouton « Modifier » sur chaque échéance créée, avec suppression.
- Ajout au Calendrier : une échéance répétée l'est aussi dans le Calendrier de l'iPhone, avec ses alarmes.
- Lisibilité : une information par ligne dans les échéances et le bloc « À voir » (motif, date, bien, note, rappel). Finances et Travaux : la ligne de la 2044 (ou « Pas dans la 2044… ») passe sous la date. Mise en location : dépassement du dépôt sur sa propre ligne. Fiscalité : avertissement de notice sur sa propre ligne.
- Un bouton principal seul sur sa ligne prend toute la largeur, texte centré (Ajouter une échéance, Copier le texte, Mise en location).
- Correctif : « 10 manquant » devient « 10 manquants ».
- Listes Finances, Travaux, Location : le titre tient sur une ligne avec le montant à droite ; en dessous le bien et la date ; puis l'état en bulle (Payé en vert ; À payer, À payer · date, Reste en orange), comme « Classer ».
- Lignes de la 2044 masquées par défaut dans les listes ; bouton « Afficher les lignes 2044 » en haut de Finances et Travaux. « Ne compte pas dans la 2044 » reste toujours visible et la ligne est atténuée. La raison complète est dans la fiche de la dépense (« Déclaration 2044 »).
- Intitulés de rubrique raccourcis (Agence, Copropriété, Fonds de travaux) et sur une seule ligne.
- Montants ronds sans « ,00 » (1 000 €) ; les centimes restent sinon (297,70 €). Loyer d'un bail : « 700 € /mois ».
- Contacts : locataires (anciens à part), syndic, gestionnaire et artisans des travaux apparaissent tout seuls depuis les fiches. Boutons Appeler et Écrire quand un numéro ou un courriel est connu. Un artisan sans fiche : le toucher ouvre une fiche contact déjà remplie.
- « À faire » lisible sans toucher : sur l'accueil et dans la fiche du bien, les 3 premières actions s'affichent, une par ligne, avec une pastille rouge ou orange. Dans le bien, le bloc est en haut, juste sous le résumé.
- Alertes allégées : un titre court, une phrase utile, le détail derrière « En savoir plus ». Les loyers impayés d'un même locataire sont regroupés en une seule carte (« 11 loyers impayés », total, mois les plus anciens), avec la lettre de relance mois par mois. Mois écrits en toutes lettres.
- Boutons d'alerte plus discrets ; « C'est fait » et « Payé » en vert avec une coche.
- Bloc IRL réduit à une ligne (dernier indice) ; les explications sont repliées.
- Tuiles du bien : quand il reste quelque chose à faire, la ligne grise devient orange (« 10 manquants », « 1 à classer ») ; sinon le montant s’affiche.
- Outil d'analyse du design (outils/audit-design.js) : phrase colorée collée au milieu d'une ligne, bouton principal trop étroit. À lancer après chaque modification de design ; résultat attendu : TOTAL 0.

## Version 2.15.0 : aide au choix du régime, rappels mieux expliqués

- Écran « Quel régime ? » (Plus, Déclarer, et depuis Fiscalité) : compare location nue au micro-foncier, nue au réel, meublé au micro-BIC et meublé au réel. Montants préremplis (loyers, charges, intérêts, déficits antérieurs, amortissement indicatif), modifiables pour simuler des travaux ou une autre année. Impôt estimé au taux marginal ; conditions de chaque option (plafond de 15 000 €, engagement de 3 ans, déficit et location jusqu'au 31/12 de l'année + 3, bail meublé, SIRET, CFE, réintégration des amortissements). Le meilleur choix en restant en location nue est toujours indiqué.
- Rappels : l'accueil dit pourquoi la pastille n'apparaît pas (app non installée, autorisation non donnée ou refusée) et propose de l'activer. Une app web sans serveur ne peut pas envoyer de notification app fermée : l'app renvoie vers « Ajouter au Calendrier », dont les alarmes préviennent même app fermée. La pastille est aussi mise à jour quand on quitte l'app.

## Version 2.14.0 : autres locations, prêtes à recevoir leurs textes

- Nouveaux types de bien : Local commercial, Local professionnel. L'annonce propose l'usage adapté.
- Écran « Autres locations » (registre des textes, annonce d'un local ou d'un garage, ou « Retenir » sur une telle annonce) : garage ou parking loué seul, local commercial, local professionnel, terrain. Pour chaque étape : disponible, ou textes attendus avec un lien de recherche officiel (Légifrance, INSEE).
- Garage loué avec le logement par le même bailleur : il suit le bail d'habitation (loi de 1989, art. 2).
- Textes attendus ajoutés au registre : Code civil 1708 à 1762 ; Code de commerce L145-1 à L145-60 et R145-1 et suivants ; loi n° 86-1290, art. 57 A ; Code monétaire et financier L112-1 à L112-4 ; indices ILC et ILAT.
- Registre : chaque texte manquant a un lien de recherche direct.
- Gestion courante de ces biens : loyers, relances, quittances (« Bien loué »), dépenses et 2044 (location nue). Les règles du logement ne leur sont plus appliquées : pas de révision IRL, de décence, d'assurance habitation, d'échéances de la loi de 1989 (fin de période, congé, dépôt), ni de liste « Mise en location » ou de bail type. Une alerte discrète rappelle que révision, échéances, charges et congé attendent leurs textes.
- État des lieux d'un bien qui n'est pas un logement : outil disponible pour décrire et photographier, sans référence au décret n° 2016-382.
- Étapes ajoutées à l'écran : loyers et quittances, dépenses et 2044 (disponibles) ; TVA (CGI, art. 260 pour l'option des locaux professionnels, art. 261 D pour garages et terrains), textes attendus.

## Version 2.13.1 : logements classés F ou G, décence énergétique

- Annonce d'un logement F ou G : « Logement à consommation énergétique excessive : classe F. » (ou « classe G. »), mot pour mot (code de la construction, R126-24 ; arrêté du 22 décembre 2021, art. 1).
- Bail d'un logement F ou G : obligation d'être entre A et E à compter du 01/01/2028 (L173-2, I et III). À partir de cette date, la phrase indique que l'obligation n'est pas respectée.
- Bail : rappel des critères de décence énergétique du bail type en vigueur (décret n° 2015-587) : F au minimum depuis 2025, E en 2028, D en 2034 en métropole.
- Annonce d'un logement non décent à ce jour (G depuis 2025) : signalée comme à corriger. « Retenir et préparer le bail » demande confirmation si le logement n'est pas décent à la date d'effet.
- Métropole ou outre-mer d'après le code postal de l'adresse du bien : 971 (sauf Saint-Barthélemy 97133 et Saint-Martin 97150), 972, 973, 974 et 976 suivent le calendrier outre-mer du bail type (G non décent en 2028, F en 2031). Autre territoire, ou adresse sans code postal : l'app le dit et ne conclut pas.
- Registre : article L173-1-1 (classes A à G), arrêté du 22 décembre 2021, décret n° 2020-1609.

## Version 2.13.0 : mise en location (étape 5)

- Écran « Mise en location » (Papiers de location, ou fiche du candidat retenu) : liste de contrôle avec la source de chaque point. Bail signé ; DPE (expiré signalé) ; plomb si construit avant 1949 ; autres diagnostics et état des risques ; notice d'information ; extrait du règlement de copropriété ; acte de caution ou contrat Visale ; dépôt de garantie reçu (plafond vérifié) ; attestation d'assurance remise avec les clés (art. 7, g) ; état des lieux d'entrée, inventaire du meublé, clés, compteurs ; suppression des candidats non retenus.
- Points vérifiés par l'app quand la donnée existe ; les autres se cochent à la main.
- Premier loyer attendu et rappels déjà prévus rappelés.
- Nouveau champ du bail : « Dépôt de garantie reçu le ». Le bail créé depuis un candidat reprend sa garantie.

## Version 2.12.0 : état des lieux selon le décret n° 2016-382 (étape 4)

- Photos dans le PDF de l'état des lieux, deux par ligne sous chaque pièce ; réduites à l'import (1 600 px) pour limiter la place ; « 3 conseillées, davantage pour une grande pièce ».
- Mentions du décret (art. 2) : type, date, logement, nom et domicile du bailleur, mandataire éventuel, compteurs, clés et moyens d'accès (détail et destination), état de chaque pièce, signatures ; à la sortie, nouvelle adresse du locataire et date de l'état des lieux d'entrée. L'éditeur signale ce qui manque, dont les pièces non décrites.
- Meublé : inventaire et état détaillé du mobilier (loi de 1989, art. 25-5), repris de l'entrée à la sortie.
- Rappels : remise à chaque partie à la signature (décret, art. 3) ; le locataire peut faire compléter l'état des lieux d'entrée pendant 10 jours, et les éléments de chauffage pendant le premier mois de chauffe (loi de 1989, art. 3-2).
- Correctif : « État des lieux de entrée » devient « État des lieux d'entrée ».

## Version 2.11.0 : du candidat retenu au bail (étape 3)

- Candidatures, « Retenir et préparer le bail » : bail créé depuis l'annonce (vide ou meublé, loyer, charges, forfait, dépôt, encadrement) et le candidat (nom, e-mail), avec la date de prise d'effet et le jour de paiement ; la fiche du bail s'ouvre pour compléter. Alerte si un bail est encore en cours sur le bien. Refus pour un garage ou un local commercial (le décret n° 2015-587 ne vise que le logement).
- Candidats non retenus : rappel de supprimer leur fiche et leurs pièces.
- Annexes du bail listées d'après le décret n° 2015-587 (rubrique XI). Notice d'information : arrêté du 29 mai 2015 fourni (annexe en vigueur depuis le 18/10/2026, modifiée par l'arrêté du 9 octobre 2026) ; la référence déjà citée par l'app est confirmée.
- Correctif : la première révision IRL d'un bail qui n'a pas commencé tombait le jour du début au lieu d'un an après.

## Version 2.10.0 : lecture des dossiers DossierFacile (étape 2)

- Candidatures, « Lire un dossier DossierFacile (PDF) » : lu sur l'appareil, le PDF n'est pas gardé. Type de dossier, revenus nets cumulés et par personne, garants, e-mail, pièces fournies, pièces absentes avec la raison donnée par le candidat, mot du candidat. Fiche à valider avant l'enregistrement ; un candidat du même nom est mis à jour.
- Cases des pièces cochées seulement si chaque personne a la pièce et sans raison d'absence.
- Taux d'effort calculé avec le loyer charges comprises de l'annonce (sinon le dernier bail) ; aucun seuil n'est fixé par les textes fournis.
- Rappel : DossierFacile garde le dossier 45 jours après sa dernière mise à jour (décret n° 2026-1208, art. 4).
- Cases à cocher des pièces agrandies.

## Version 2.9.0 : annonce de location (étape 1 de la mise en location)

- Candidatures, puis « Rédiger l'annonce » : texte prêt à copier, rempli depuis la fiche du bien et le dernier bail (loyer, charges, dépôt, meublé, commune, surface, DPE), avec un titre et une description proposés.
- Contrôle des mentions obligatoires : arrêté du 21 avril 2022, art. 1 ; plafond du dépôt de garantie (loi de 1989, art. 22 et 25-6) ; classes énergie et climat et dépenses d'énergie avec l'année des prix (code de la construction, L126-33, R126-21 à R126-23) ; mention Géorisques (code de l'environnement, R125-23 et R125-25).
- Signalé à vérifier : mention « Logement à consommation énergétique excessive » (R126-24 ; article L173-2 et arrêté non fournis) ; affichage en couleur des classes sur internet (R126-22).
- Garage, local commercial : seules les règles DPE et risques sont vérifiées.
- Registre des textes : loi de 1989, arrêté du 21 avril 2022, décrets 2015-587 et 2016-382, articles des deux codes ajoutés ; manquants : article L173-2 et son arrêté, décret 2015-1437.

## Version 2.8.5 : sauvegarde, justificatifs, attestation d'intérêts

- Sauvegarde : carte en haut de l'accueil si la dernière date de plus de 14 jours ou après 30 modifications (compteur remis à zéro à l'export). Mode d'emploi iPhone : « Enregistrer dans Fichiers » puis iCloud Drive.
- Justificatifs 2044 (bouton dans Fiscalité) : pour chaque ligne, les pièces à garder et chaque montant compté, avec ✓ (document rattaché ou référence saisie) ou « Pièce manquante » et un bouton « Joindre ».
- Attestation annuelle d'intérêts de la banque : lue dans Documents, crédit reconnu (référence, banque, ou crédit unique), intérêts de l'année proposés pour la ligne 250, à valider. Écart signalé avec l'assurance du crédit.
- Facture sans main-d'œuvre : rappel de l'interrupteur « Je fais les travaux moi-même ».
- Calendrier : les alertes déjà passées ne sont plus ajoutées.
- Déjà présents, vérifiés : quittances et avis d'échéance en PDF ; remboursement anticipé du crédit (date, montant, durée ou mensualité réduite).

## Version 2.8.4 : travaux faits soi-même

- Interrupteur « Je fais les travaux moi-même » dans un chantier : seul le prix des matériaux payé aux fournisseurs se déduit (notice 2044), en ligne 224. La ligne 224 bis est exclue : elle exige des professionnels (notice 2044 ; BOI-RFPI-BASE-30-20, § 250). Le champ « Rénovation énergétique » est alors caché ; un ancien chantier coché des deux est compté en 224 avec l'explication.
- Une dépense non payée sans date limite affiche « à payer » au lieu de « avant le — ».

## Version 2.8.3 : registre des textes officiels

- Plus › Réglages › Textes officiels : chaque texte qui fonde une règle de l'app, avec sa date de fourniture, la mention « en vigueur » lue sur le PDF, ce qu'il sert à calculer et le lien officiel. Textes manquants listés à part.
- Bouton « Vérifié : rien n'a changé » (date mémorisée).
- Échéances « Vérifier les textes officiels » chaque 1er février et 1er mai (catégorie Impôts, cloche et bandeau). Dates choisies par l'app, pas des dates de publication.
- L'app ne lit pas les sites officiels : un texte modifié doit être redonné à Claude.
- Plafond de déficit : CGI art. 156, I-3° en vigueur au 27/12/2026 (fourni) : jusqu'à 21 400 € pour la rénovation énergétique, nouvelle classe A à D au plus tard le 31/12/2027 ; dépenses payées du 01/01/2026 au 31/12/2027 (annexe III, art. 41 DO, décret n° 2026-1062, fourni) ; 2023-2025 selon la notice 2044. Le BOFiP BOI-RFPI-BASE-30-20 du 16/09/2025, antérieur, donnait 2023-2025 : la loi en vigueur prime.
- Notice 2044 (revenus 2025) fournie : ligne 225 gérée (charges récupérables non remboursées au départ du locataire : choix « Non remboursée » ; charges refacturables payées pendant que le logement était vide). Fonds de travaux : déduction au paiement des travaux, d'après la notice. Assurances : voir ci-dessous (BOI-RFPI-BASE-20-60).
- BOFiP BOI-RFPI-BASE-20-70 fourni : confirme les lignes 229 et 230 et l'exclusion du fonds de travaux. Lecture d'un décompte de régularisation : rappel d'ajouter à la ligne 230 les éventuelles dépenses non déductibles (§ 70).
- BOFiP BOI-RFPI-BASE-20-60 fourni : loyers impayés expressément déductibles (§ 40) ; prime déduite l'année de son paiement (§ 80), une échéance de l'année précédente payée en retard restant rattachée à cette année (notice) ; une dépense « Assurance » d'emprunt est écartée de la 223 et renvoyée au crédit, ligne 250 (§ 90). Registre complet : aucun texte manquant.

## Version 2.8.2 : textes clairs

- Les indications orange « → … » disent ce qui se passe et pourquoi : « Pas dans la 2044 : réserve pour travaux futurs », « Pas déductible : le locataire la rembourse », « Catégorie « Divers » : aucune ligne. Choisissez une autre catégorie »…
- Les « à confirmer » vagues sont remplacés par ce qui manque précisément : numéro de ligne non vérifié sur la notice 2044, point non vérifié sur le BOFiP ou sur l'article 156 du CGI.

## Version 2.8.1 : régularisation des charges du locataire

- Une régularisation des charges du locataire est neutre pour l'impôt : charges récupérables (BOFiP BOI-RFPI-BASE-20-40, § 1). Elle n'entre dans aucune ligne de la 2044.
- Nouveau champ « Sens de l'argent » (visible seulement sur une régularisation) : « Le locataire m'a payé » la compte en recette du cash-flow, « J'ai remboursé le locataire » en sortie. Alerte à deux boutons tant que le sens n'est pas indiqué.
- Ligne 230 : si l'année précédente était au micro-foncier, aucune provision n'a été déduite, donc rien à régulariser (CGI, art. 31, I-1° a quater).

## Version 2.8.0 : assurances PNO et loyers impayés

- Fiche du bien, rubrique Assurances : interrupteurs « Assurance propriétaire non occupant (PNO) » et « Garantie loyers impayés (GLI) ». Si l'assurance existe : prime annuelle PNO, taux de la GLI (% du loyer charges comprises) et dates d'échéance. Une ancienne fiche avec une date d'échéance compte comme « Oui ».
- Alertes : aucune prime saisie depuis 12 mois (avec la prime annuelle, ou une estimation de la GLI : taux × loyers encaissés sur 12 mois), date d'échéance manquante. Bouton « Ajouter la dépense » pré-rempli (catégorie Assurance, ligne 223), à vérifier avant d'enregistrer.
- Avec une agence, la GLI est souvent retenue sur les comptes rendus : l'alerte demande de vérifier, sans proposer de saisie (pas de double compte).
- Échéances : prime ou taux affichés à côté de la date.
- Champ « Refacturable au locataire » affiché seulement quand il compte : dépenses Entretien ou Divers, chantiers Entretien.
- Source : CGI, art. 31, I-1° a bis (primes d'assurance) ; ligne 223 de la notice 2044 des revenus 2025, à revérifier pour 2026.

## Correctif 2.7.9 : prochain rappel affiché

- Chaque échéance à cloche allumée indique, en orange, ce qui va se passer : « Rappel en cours », « Rappel vu : prochain le … », « Rappel à partir du … (30 jours avant) ».
- Avant, un rappel marqué « Vu » disparaissait sans trace jusqu'au palier suivant : on pouvait croire que les rappels ne marchaient pas.

## Version 2.7.7 : bandeau de rappel façon notification Apple

- À l'ouverture de l'app, un bandeau glisse en haut de l'écran, comme une notification Apple, avec le rappel le plus urgent (échéances à cloche allumée) et le nombre d'autres rappels.
- Seulement sur l'Accueil et sur Échéances ; il disparaît si l'on change de page. Jamais par-dessus l'écran verrouillé.
- À chaque ouverture, y compris au retour dans l'app après l'avoir quittée sans la fermer (2.7.8 ; en 2.7.7, seulement après plus d'une heure).
- « Vu » : ce rappel est mémorisé pour son palier. « Ouvrir » : écran Échéances. Croix ou glissement vers le haut : fermé, il reviendra à la prochaine ouverture.

## Version 2.7.6 : rappels d'échéances

- À chaque ouverture, l'accueil affiche les échéances qui approchent : 30, 15, 7 et 3 jours avant, puis le jour même. Les 3 plus urgentes sont visibles, les autres dans Échéances, rubrique « À voir ».
- Retard : un paiement non réglé est rappelé chaque jour, en rouge, tant qu'il n'est pas marqué payé. Les autres dates passées (bail, diagnostics…) le sont pendant 30 jours.
- Bouton « Vu » : le rappel disparaît jusqu'au palier suivant. Un retard revient le lendemain.
- Cloche sur chaque échéance (écran Échéances) : un appui allume ou éteint son rappel. Rien n'est activé au départ.
- Réglage « Cloche allumée d'office » : les échéances d'un type choisi (paiements, impôts, assurances, baux, diagnostics, entretien) arrivent cloche allumée ; une cloche éteinte à la main le reste.
- Échéances : titres de nouveau lisibles (ils étaient grisés par le style des formulaires) ; bouton « Ajouter au Calendrier » opaque, sur une bande de fond, sans texte visible à travers.
- Onglet Plus : lignes façon Réglages de l'iPhone, avec une icône de couleur par rubrique et un compteur rouge sur Alertes et Échéances.
- Pastille sur l'icône (app installée sur l'écran d'accueil, après autorisation) : nombre de rappels, mis à jour à chaque ouverture.
- Calendrier d'Apple : chaque échéance cochée est ajoutée avec 5 rappels à 9 h (30, 15, 7 et 3 jours avant, et le jour même). Nombre de rappels gardés par l'iPhone à vérifier.
- Limite d'iOS : une app web ne peut pas programmer une notification à l'avance sans serveur. Les rappels de l'app apparaissent donc à l'ouverture ; ceux du Calendrier arrivent même app fermée.

## Correctif 2.7.5 : compte rendu de gérance compté deux fois

- Un PDF imprimé depuis un courriel peut contenir le même relevé deux fois (aperçu coupé, puis pièce jointe). Le relevé n'est plus compté qu'une fois, et l'app l'indique dans « Lu dans le document ».
- Les loyers et charges du bail ne sont plus doublés non plus.
- Pour corriger un mois déjà enregistré en double : relisez le même document. L'app propose la correction du loyer du mois et du bail. Rien n'est modifié sans votre validation.

## Correctif 2.7.4 : suggestions d'après la liste des charges récupérables

Source : décret n° 87-713 du 26 août 1987, annexe (liste limitative des charges récupérables), en vigueur au 21/12/2026.

- Une dépense d'entretien encore « À vérifier » reçoit une suggestion, avec la section du décret citée :
  - « probablement refacturable » : joints, clapets, flotteurs, bilames, pistons, membranes, allumage piézo (III-2 b) ; groupe de sécurité, réglage de chasse d'eau, dépannage (III-2 a) ; VMC et conduits de ventilation, interphone, digicode (VII-2) ; désinsectisation, désinfection, vidange de fosse (VI) ; droit de bail, taxe de balayage (VIII) ;
  - « probablement pas refacturable » : remplacement d'un équipement (chaudière, chauffe-eau, radiateur, robinet, sanitaires…), sauf s'il s'agit de joints ou de pièces de la liste (art. 2 e).
- Diagnostics : absents de la liste limitative, donc non refacturables. La question n'est plus posée.
- Aucun cas listé (entretien annuel de chaudière individuelle, ramonage de cheminée, peinture…) : la question reste posée, sans suggestion.
- Une suggestion ne change jamais le calcul : seule la réponse « Oui » saisie dans la fiche retire la dépense de la 2044.

## Correctif 2.7.3 : entretien, charges refacturables et diagnostics dans la 2044

Règles prises dans l'article 31 du Code général des impôts (version en vigueur depuis le 21 février 2026) et dans le BOFiP (BOI-RFPI-BASE-20-30-10 et BOI-RFPI-BASE-20-40).

- Dépenses de catégorie « Entretien » payées : comptées en ligne 224 (elles n'étaient rattachées à aucune ligne).
- Nouveau champ « Refacturable au locataire » sur chaque dépense et chaque chantier. Oui : écartée de la 2044, avec la raison (non déductible quand le locataire la rembourse). Non : comptée. À vérifier : comptée, et signalée en point à régler.
- Refacturable payée quand le logement est vide, ou l'année du départ du locataire : signalée comme déductible (BOFiP § 70 et § 30), ligne à confirmer sur la notice 2044.
- Diagnostics (DPE, plomb, amiante, termites, gaz, électricité, risques) : dépenses d'entretien, en ligne 224, même saisis en « Divers ».
- Électroménager remplacé : signalé, son remplacement n'est pas déductible.
- Dépôt de garantie retenu : signalé pour vérifier le motif (retenue pour charges : recette puis déduction, ou ni l'un ni l'autre).
- Tri automatique des factures : les expressions de plusieurs mots (« remise en état », « pompe à chaleur », « cuisine équipée »…) sont de nouveau reconnues.

## Correctif 2.7.2 : récapitulatif 2044 en PDF

- « Exporter le récapitulatif » produit un PDF au lieu d'un fichier HTML. Même contenu : lignes de la 2044 par bien et total, cases de la 2042, déficits reportables, travaux (ligne 400), intérêts d'emprunt (ligne 410).
- Page en paysage à partir de 4 biens, pour que les colonnes tiennent.
- Tableau quadrillé : noms de colonnes centrés ; numéros de ligne centrés ; libellés à gauche ; montants et dates à droite, virgules les unes sous les autres. Contenu centré en hauteur. Montants nuls en « – », « à saisir » en orange, déficits en rouge, totaux séparés par un trait.
- Restent dans leur format : échéances (.ics, lu par le Calendrier), sauvegarde (.json, rechargée par l'app), écritures (.csv, pour un tableur ou un comptable), documents rangés (format d'origine).

## Correctif 2.7.1 : affichage (Recopier, Clôture, listes)

- Une case par ligne : numéro de ligne en gros à gauche, montant en gros à droite, libellé en petit dessous. Plus de texte collé au montant.
- Une ligne cochée s'estompe et son montant est barré. Les montants à 0 sont en gris.
- Clôture de l'année : le libellé des papiers à réclamer n'est plus coupé par le bouton (le bouton passe dessous). Pastilles vertes de nouveau rondes.
- Listes (Finances, Location, Historique, Échéances) : titres sur 3 lignes au lieu de 2 avant d'être coupés.

## Version 2.7 : la 2044 ligne par ligne

- Fiscalité, chaque ligne de la 2044 s'ouvre sur son détail : les montants retenus, avec leur date et leur document, et ce qui a été écarté, avec la raison (loyer encaissé l'année suivante, date d'encaissement manquante, dépense pas encore payée, agrandissement, taxe d'ordures ménagères, fonds de travaux ALUR…). Le détail retombe toujours sur le total de la ligne ; sinon, l'app le signale.
- En tête de chaque bien, la liste des points à régler, chacun avec son bouton « Corriger » : ce qui peut changer un montant passe avant les justificatifs.
- Bloc « Dépenses sans ligne » : les dépenses que l'app ne range dans aucune ligne (catégories Entretien, Frais bancaires, Divers). À vérifier selon leur nature ; une réparation saisie en Travaux entre en 224.
- Dans Finances et Travaux, chaque dépense indique sa ligne : « → ligne 223 », « → ligne 229 une fois payée », « → non déductible »…
- Une dépense classée « Taxe foncière » dont le libellé parle d'ordures ménagères (sans « hors ») est signalée à vérifier.
- Nouveau bouton « Recopier ma déclaration » : les montants dans l'ordre du formulaire, bien par bien, puis la 2042. Vous cochez chaque case recopiée ; les coches restent enregistrées.
- Les lignes suivent la notice des revenus 2025, à revérifier sur celle des revenus 2026 quand elle paraîtra. Estimation indicative, pas une validation fiscale.

## Correctif 2.6.2 : échéances dans le Calendrier d'Apple

- Échéances, cochez les dates, puis « Ajouter au Calendrier » : une page s'ouvre avec « Ajouter au Calendrier » (l'iPhone propose alors de les ajouter, avec un rappel 3 jours avant) et « Revenir à ImmoPilot ».
- Méthode retenue après essai sur iPhone (version d'essai 2.6.1). Avant, le fichier partait dans le menu de partage, qui ne propose pas Calendrier.
- Hors application installée (Safari, aperçu), le fichier .ics est enregistré comme avant.

## Version 2.6 : expéditeur reconnu, document rangé, fiche remplie

- À la lecture d'un PDF, l'app reconnaît l'expéditeur : par son logo s'il a déjà été vu, par le texte du logo (lecture sur l'appareil, application installée seulement), ou par le nom d'un syndic, d'une agence, d'un contact, d'une entreprise de travaux ou d'une banque connus en en-tête.
- Le document est rangé tout seul : thème (Syndic et copropriété, Gérance, Travaux et factures…) et bien, si l'expéditeur ne s'occupe que d'un de vos biens. Un bouton « Annuler le rangement » (ou « Ce n'est pas lui ») défait tout.
- Logo inconnu : dites une fois qui l'envoie, l'app retient le logo (une empreinte de l'image, rien n'est envoyé). Les documents suivants avec ce logo sont rangés tout seuls, y compris en dépôt groupé dans Documents.
- Coordonnées de l'expéditeur lues dans l'en-tête et le pied de page : nom, interlocuteur, téléphone, courriel, adresse, site internet, SIRET. Vos coordonnées et celles de vos locataires sont écartées. Quand le nom n'apparaît que dans le logo, il est déduit du site ou du courriel, à vérifier.
- La fiche est pré-remplie et vous la validez : chaque coordonnée est cochée si le champ est vide, la valeur actuelle est affichée si elle diffère. Rien n'entre dans la fiche sans « Enregistrer les coordonnées ».
- Nouveau carnet de contacts (Plus, Contacts) pour les artisans, banques, assureurs, diagnostiqueurs, notaires… Le syndic et l'agence restent dans la fiche du bien.
- Les sauvegardes faites avant la 2.6 se restaurent normalement.

## Correctif 2.5.3 : données incomplètes signalées, jamais effacées

- Dates : plus de formats reconnus (2026-3-5, 05-03-2026, 2026/03/05, date avec heure ; pour un mois : 11/2026 ou une date complète). Une date qui reste illisible n'est plus vidée : elle est mise de côté et une alerte « Date illisible » l'affiche, avec « Corriger » et « Oublier ». Le correctif 2.5.1 pouvait effacer ces dates au premier enregistrement.
- Bail rattaché à un bien supprimé : il n'est plus compté dans les loyers attendus, le prévisionnel, les alertes ni les échéances. Une alerte « Rattacher » permet de le relier à un bien. Il reste enregistré.
- Loyer sans mois : une alerte le signale (il n'entre dans aucun total), avec un bouton « Indiquer le mois ».

## Correctif 2.5.2 : écran Meublé (LMNP)

- Sur iPhone, le tableau des biens meublés (Bien, Type, Recettes, Micro-BIC, Charges) ne fait plus déborder la page : il défile seul de gauche à droite dans sa carte, comme les autres tableaux.

## Correctif 2.5.1 : démarrage

- L'application ne restait plus sur un écran noir puis blanc : un bail sans date de début, un loyer sans mois, une date illisible (par exemple au format JJ/MM/AAAA) ou un élément rattaché à un bien absent faisaient planter l'accueil. Ces données sont désormais lues sans erreur, et rien n'est effacé.
- Si un écran ne peut pas s'afficher, un message « Affichage impossible » apparaît avec la barre d'onglets, un retour à l'accueil et un accès à la sauvegarde, au lieu d'un écran vide.
- Hors connexion : l'application s'ouvre tout de suite depuis la copie enregistrée sur l'appareil, sans attendre le réseau. Les mises à jour se téléchargent en arrière-plan et s'appliquent à l'ouverture suivante.
- Les fichiers de l'installation hors connexion sont toujours pris sur le serveur (jamais dans un cache ancien), et une page redirigée ne bloque plus Safari.

### Si l'app reste blanche sur l'iPhone après la mise à jour

1. Fermez l'app (balayez-la vers le haut dans le sélecteur d'apps), puis rouvrez-la avec le réseau. Recommencez une deuxième fois : la première ouverture télécharge la mise à jour, la deuxième l'affiche.
2. Si rien ne change : supprimez l'app de l'écran d'accueil (appui long, Supprimer l'app), puis réinstallez-la depuis Safari (Partager, Sur l'écran d'accueil). Attention, cela efface les données de l'app sur cet iPhone : restaurez ensuite votre dernier fichier de sauvegarde (Plus, Sauvegarde, Restaurer).

## Correctif 2.4.2

- Accueil sur iPhone étroit : la carte Loyers n’est plus chevauchée par le chevron (le mois passe en sous-titre), la recherche affiche « Rechercher », les titres des tuiles ne sont plus coupés (une colonne sur les très petits écrans).

## Correctif 2.4.1

- Accueil : les initiales en haut à droite et le « Bonjour » utilisent votre prénom et votre nom (champ « Propriétaires » de la fiche du bien), sans la civilité (M., Mme).

## Nouveautés de la 2.4 : document d’origine en un toucher

- Dans chaque fiche créée à partir d’un document (loyer, dépense, travaux, bail…), une icône document en haut ouvre directement le document d’origine.
- Les régularisations de charges du locataire lues sur un compte rendu de gestion sont rangées en dépense « Divers » à la date de l’opération (sans effet sur la 2044), et non plus en travaux. Celles déjà rangées en travaux sont signalées, avec un bouton « Ranger en dépense ».

## Nouveautés de la 2.3 : IRL guidé

- « L’IRL, comment ça marche » : explication en clair (date de révision, calcul, trimestre de référence, délai d’un an sans effet rétroactif, gel des logements F et G, calendrier de l’INSEE), puis le calcul pour chacun de vos baux.
- Pour chaque bail : prochaine date de révision, indice à utiliser, nouveau loyer exact si l’indice est publié, sinon estimé avec la dernière évolution connue.
- Rappel 45 jours avant la date de révision ; en gestion déléguée, il rappelle de vérifier que l’agence l’applique.
- Accès : bouton dans Alertes (carte IRL), ligne « Prochaine révision IRL » dans la fiche du bail.
- Les indices sont récupérés automatiquement auprès de l’INSEE (série publique 001515333, au plus une fois par semaine, sans aucune donnée personnelle). En cas d’échec, l’app garde les indices intégrés et la saisie à la main reste possible.

## Nouveautés de la 2.2 : présentation façon Réglages iCloud

- Accueil en grandes cartes : loyers du mois avec jauge, « À faire pour vous », tuiles Biens, Échéances, Fiscalité et Documents, pastilles d'état (sauvegarde, comptes de l'agence, DPE). En gestion directe, les loyers du mois restent pointables depuis l'Accueil.
- Fiche du bien : carte résumé puis une tuile par rubrique (bail, loyers, dépenses, travaux, diagnostics, documents, crédit, fiche) avec son total ou son état ; une tuile ouvre sa rubrique seule.
- Bouton retour rond en haut à gauche ; au défilement, une barre affiche le titre centré et le bouton retour.
- Mise en page adaptée à l'iPhone, à l'iPad et au Mac (2 à 4 tuiles par ligne selon la largeur).

## Nouveautés de la 2.1 : dates limites de paiement

- À la lecture d'un appel de fonds (date d'exigibilité), d'un avis de taxe foncière (date limite de paiement) ou d'une facture (« à régler avant le »), l'app retient la date limite.
- Alerte « à payer avant le… » 30 jours avant l'échéance, urgente dans les 7 derniers jours ou une fois la date dépassée. Les postes d'un même appel de fonds sont regroupés.
- Bouton « ✓ Payé » dans l'alerte et dans la fiche, avec la date du paiement (modifiable) : la charge compte pour l'impôt de l'année où elle est payée.
- Dans les listes, « avant le jj/mm » remplace « prévu ».

## Nouveautés de la 2.0 : affichage simplifié et bascule d'année

- Sélecteur d'année (2026, 2025…) sur Location, Finances, Travaux, Historique et la fiche du bien. L'année passe toute seule au 1er janvier ; les années précédentes restent consultables.
- Fiscalité : jusqu'à fin juin, l'année proposée est celle des revenus à déclarer (l'année précédente). « L'essentiel » en haut (régime, résultat, cases 2042), le détail 2044 replié par bien.
- Travaux rangés par ligne de la 2044 (à classer, 224, 224 bis, 229, non déductible) avec totaux, badges et nombre de photos ; « Classer » et « Photos » dans la fiche.
- Dépenses groupées par nature avec totaux, une ligne « Agence · mois » par compte rendu ; les plus anciennes se replient.
- Loyers de l'année avec total encaissé et mois manquants signalés en orange.
- Baux : le bail en cours en haut, les anciens locataires regroupés ; « Papiers » et « États des lieux » dans la fiche du bail.
- Fiche du bien : carte résumé (locataire, loyer, cash-flow, gestion, échéance), sections fermées avec leur total.
- Historique replié par mois avec le solde ; Alertes groupées (à faire maintenant, à prévoir, pour information).

## Nouveautés de la 1.9.9 : aides guidées

- Déclaration 2044 : un « ? » sur chaque ligne explique en clair ce qu'elle contient et quel papier chercher (notice 2044 et brochure IR 2026, CGI art. 28 à 32).
- « Micro-foncier ou réel ? » en 3 questions (tranche d'imposition, autres loyers du foyer, travaux à venir) : impôt estimé dans chaque cas (prélèvements sociaux de 17,2 % sur les revenus fonciers) et conseil, puis choix du régime en un toucher.
- « Récupérable sur le locataire ? » sous chaque dépense, avec l'explication (décret 87-713 du 26 août 1987).
- « Et maintenant ? » après chaque document lu : la prochaine étape concrète.
- Lexique : les mots compliqués (provision, quote-part, tantièmes, régularisation, déficit, TEOM, IRL…) sont soulignés en pointillés ; un toucher les explique.

## Nouveautés de la 1.9.8

- Aide au classement des travaux : sur chaque ligne de travaux (et dans Fiscalité), « Classer (aide) » pose quelques questions simples et conclut en clair (déductible ligne 224 ou 224 bis, appel du syndic en ligne 229, non déductible, à amortir en meublé), avec la raison en une phrase. Règles : CGI art. 31, BOFiP BOI-RFPI-BASE-20-30, notice des revenus fonciers ; plafond de déficit de 21 400 € pour la rénovation énergétique (passage de E, F ou G à A-D) jusqu'au 31 décembre 2027.
- Les mentions fiscales des travaux sont affichées en clair : « déductible (classé) », « à classer », « à amortir ».
- Bien géré par une agence : plus d'alerte sur l'entretien de la chaudière, l'agence s'en charge.
- Attestation d'entretien de chaudière : si vous la déposez, l'app lit la date et met à jour la fiche du bien (rangée dans Diagnostics).

## Nouveautés de la 1.9.7

- DPE : si la fiche d'un bien n'a pas la date du DPE et qu'un rapport DPE est rangé dans Documents, la fiche est complétée toute seule à l'ouverture de l'app (classe énergie et climat, date, validité, n° ADEME, consommations, coût annuel, diagnostiqueur, équipements, travaux recommandés).
- Documents : suppression d'un document en le glissant vers la gauche dans la liste, ou par le bouton rouge « Supprimer le document » de sa fiche. Ce qui a été enregistré à partir du document est conservé.
- Travaux : un appel de fonds pas encore payé affiche « à payer 6 635,53 € » au lieu de « réglé 0,00 € » ; tri par date d'appel.

## Nouveautés de la 1.9.6

- « Lire les documents rangés » relit tous les documents et enregistre automatiquement ce qu'ils contiennent, sans valider chaque document. Les points douteux sont listés dans le bilan final. Relancer ne crée aucun doublon. Les états des lieux et factures sont lus après les comptes rendus, pour être rattachés au bon bail.
- Formulaires façon iPhone : « ‹ Annuler » en haut à gauche, « Enregistrer » en haut à droite. Retour « ‹ » sur tous les écrans secondaires (papiers, états des lieux, amortissement, photos…).
- Les rubriques d'un bien sont refermées à chaque ouverture.
- Liste des biens en cartes résumé : nom, ville, gestion, locataire, loyer charges comprises et nombre d'alertes.
- Points « Vérifiez » : réponse directe sur place (ex. Nue / Meublée, « C’est bon », « Ne pas enregistrer ») ; un simple point à vérifier ne décoche plus l'élément.
- Accueil : la section « Urgent » est retirée, la carte « Alertes » suffit et s'ouvre d'un toucher.
- Document déjà enregistré : l'app l'indique (« Déjà à jour ») et passe seule au suivant ; on peut aussi valider sans rien cocher. Le bilan distingue « À jour » de « Passé ».
- Bail créé sur un mois partiel : le loyer et les charges sont corrigés dès qu'un compte rendu montre un mois complet.
- Boutons secondaires en pastilles façon iOS ; bilan de lecture avec « OK » en haut à droite.
- Listes (loyers, dépenses, travaux, baux…) triées du plus récent au plus ancien ; loyers affichés par mois en toutes lettres.
- Lignes allégées : on touche la ligne pour la modifier, on la glisse vers la gauche pour faire apparaître « Supprimer ».

## Nouveautés de la 1.9.5

- Lecture en lot corrigée : « Lire les documents rangés » et le dépôt de plusieurs fichiers ne s'arrêtent plus après le premier document enregistré. Les photos et scans (taxe foncière, factures scannées) sont lus automatiquement par OCR pendant le lot, et un texte déjà reconnu est réutilisé.
- Appels de fonds du syndic : le relevé de compte est relu ligne par ligne (solde antérieur, versements, régularisation), chaque appel est daté de son paiement réel, et les appels de travaux ne sont plus comptés deux fois.
- DPE : la fiche du bien reçoit la classe climat (GES), la date de fin de validité, le n° ADEME, les consommations, le coût annuel estimé, le diagnostiqueur, les équipements (chauffage, eau chaude, ventilation) et les travaux recommandés. Conséquences de la loi Climat affichées (G non décent depuis 2025, F en 2028, E en 2034, gel des loyers F et G). L'alerte « DPE non renseigné » est plus claire.
- Documents rangés par thème : Gérance, Syndic et copropriété, Diagnostics, Impôts et taxes, Travaux et factures, Bail et locataire, Assurances, Banque et crédit, Achat et acte, Autres. Le thème se change dans la fiche du document.
- Bouton « + » rond pour ajouter (en haut de chaque écran ou de chaque rubrique) et bouton retour « ‹ » façon iPhone sur les écrans secondaires, avec balayage depuis le bord gauche.
- Carte « Bailleur » expliquée : c'est vous, le propriétaire.
- Historique : tous les événements passés, plus seulement depuis 2026.

## Nouveautés de la 1.9.4

- Factures d’artisan : nom de l’entreprise lu au pied de page, n° de facture complet, nature déduite des postes (ex. « Peinture : chambre, arrière-cuisine »), adresse du chantier rapprochée du bien, qualification fiscale proposée (entretien ou remise en état : ligne 224).
- Facture adressée à l’agence : pas de saisie de paiement à la main ; le compte rendu qui la règle complète la facture (montant réglé, date), dans un sens comme dans l’autre, sans doublon.

## Nouveautés de la 1.9.3

- Comptes rendus de gestion : les travaux et interventions payés par l’agence sont classés (entretien, réparation, amélioration, agrandissement) avec leur qualification fiscale proposée (ligne 224 de la 2044). S’ils correspondent à une facture d’artisan déjà lue, la facture est complétée (montant réglé, date) au lieu d’être saisie deux fois. Interventions « s/DG » signalées (retenue sur le dépôt de garantie).
- Honoraires de mise en location et d’état des lieux reconnus à part des honoraires de gestion.

## Nouveautés de la 1.9.2

- Documents : bouton « Lire les documents rangés ». Il relit les documents déjà dans l’app (ceux pas encore lus d’abord), du plus ancien au plus récent ; ce qui est déjà enregistré n’est pas compté deux fois.
- Comptes rendus de gestion : chaque mois est rangé au bon mois (même payé en retard ou au prorata), avec loyer et charges séparés ; ancien locataire et bail terminé créés ou complétés ; frais et honoraires sans doublon entre comptes rendus qui se chevauchent ; nom et adresse du bailleur, adresse du bien et agence (taux d’honoraires) proposés pour la fiche.
- « Enregistrer les éléments cochés » enregistre aussi la mise à jour de la fiche cochée : plus rien n’est perdu si l’on n’appuie que sur un bouton.
- Fiche du bien : récapitulatif des loyers par année, mois par mois (locataire, loyer, charges, honoraires), mois manquants signalés.
- Syndic : régularisation annuelle des charges lue (charges, part récupérable sur le locataire, provisions, solde) et reportée en ligne 230 de la 2044 de l’année suivante ; appels de fonds : gestionnaire, lots, n° de copropriétaire et compte web repris.
- Fiches contact (bailleur, agence, syndic, locataire) : une ligne par élément avec une icône ; téléphone, courriel et adresse se touchent pour appeler, écrire ou ouvrir Plans. Agence et locataire : un champ par coordonnée.

## Nouveautés de la 1.9.1

- Syndic : fiche complète, avec le cabinet (adresse, téléphone, courriel), le gestionnaire de votre copropriété (nom, téléphone, courriel), le numéro d’astreinte et, dans une partie repliée, les n° de lot, de copropriétaire et d’immatriculation, l’extranet et le président du conseil syndical.
- Tout ce qui mène quelque part se touche, avec un chevron : chaque alerte ouvre l’écran concerné (rubrique Diagnostics pour un DPE, Loyers pour un impayé, bail ouvert sur « Révision » pour l’IRL…), les chiffres de l’accueil, les loyers du mois, les chiffres de l’année et chaque ligne des listes (bail, loyer, dépense, crédit…).
- Papiers d’un bail : « À vérifier » affiche une bulle par point. Chacune ouvre directement le bon endroit (Propriétaires et quotes-parts, Diagnostics, Identité du bien, loyer, garantie…).

## Nouveautés de la 1.9.0 (app épurée)

- Accueil : une recherche unique (bien, locataire, document), les 3 chiffres du mois, seulement les alertes urgentes ; les chiffres de l’année sont repliés.
- Plus : menu rangé en 3 groupes (Gérer, Déclarer, Réglages) et « Modules affichés » pour cacher Crédits, Travaux, Candidatures, Prévisionnel, Historique, LMNP ou SCI. Rien n’est effacé.
- Nouveau bien en 30 secondes : nom, type, adresse et gestion ; « Tout compléter maintenant » ouvre le reste.
- Fiche du bien : « Gestion du bien » juste après l’identité ; le syndic est masqué pour une maison ou un terrain en monopropriété ; les coordonnées du bailleur sont masquées quand une agence gère.
- Fiscalité : les justificatifs de la 2044 se cochent en pastilles (À réunir, Réuni, Sans objet).

## Nouveautés de la 1.8.5

- Plus de listes déroulantes dans les formulaires : les choix se font d’un toucher (boutons côte à côte pour 2 à 4 choix courts, pastilles pour les listes courtes, liste à cocher pour les libellés longs).
- Fiche d’un bien : rubrique « Gestion du bien » avec le choix Moi-même ou Une agence. Passer à « Moi-même » propose de clore le mandat de l’agence à la date du jour.
- Fiscalité : choix de votre régime de l’année, Réel (2044) ou Micro-foncier, avec la marche à suivre. Le micro-foncier est grisé au-delà de 15 000 € de loyers bruts.

## Nouveautés de la 1.8.4

- Fiche d’un bien : les rubriques (fiche, baux, loyers, crédits, dépenses, travaux, documents) sont repliées, avec leur nombre d’éléments. On touche le titre pour l’ouvrir ; elle reste ouverte tant qu’on ne la referme pas.
- Même principe dans toute l’app (Location, Fiscalité par bien, Historique, Candidatures…) dès qu’un écran a plusieurs rubriques. Restent ouverts : l’accueil, les alertes, les menus et les totaux clés (résultat fiscal du foyer).

## Nouveautés de la 1.8.3

- Le numéro de version s’affiche à côté du nom ImmoPilot, sur l’accueil et dans la barre latérale (iPad, Mac).

## Nouveautés de la 1.8.2

- Nouveau lecteur de factures d'entreprise (PDF ou photo lue par OCR) : entreprise, numéro, date, montant TTC, nature des travaux, date de paiement si le tampon « Payé le » est lisible. Une facture déjà enregistrée par le compte rendu de l'agence (même montant, même entreprise) est signalée pour ne pas la compter deux fois.
- Les éléments lus dans un document sont affichés sous un titre à part, séparés des doutes.
- Nouveau : import d'un état des lieux établi par l'agence (PDF de leur application) dans le bail : pièces, éléments, état, observations, compteurs et clés. Il sert ensuite à la comparaison à la sortie.
- Nouveau : lecture d'un dossier de diagnostics (DDT) ou d'un DPE : classe déduite des valeurs, date, surface, période de construction, chaudière, avec mise à jour de la fiche du bien après accord. Alertes si l'état des risques est périmé, si le constat plomb, le diagnostic électricité ou gaz manquent.
- Avis de taxe foncière : bien reconnu par son adresse, lecture possible sur une capture d'écran (OCR), frais de gestion et échéancier signalés.

## Nouveautés de la 1.8.1

- Plusieurs documents à la fois : sélectionnez-en plusieurs (ou glissez-les). Ils sont tous rangés dans Documents, puis lus l'un après l'autre. Pour chacun, vous vérifiez et enregistrez ce qui est proposé, ou vous passez au suivant. Un bilan final indique ce qui a été enregistré pour chaque document.

## Nouveautés de la 1.8.0

- Écran « Papiers de location » en liste façon Réglages iOS : une ligne par document, icône, chevron, texte d'aide à part. Liste de contrôle du bail avec des cases rondes.
- Fiches : toucher la carte d'un bien ouvre sa fiche. Roue crantée pour modifier, poubelle pour supprimer (avec confirmation).
- Formulaires du bien et du bail classés par familles repliables (seule la première est ouverte). Les choix Oui/Non sont des interrupteurs.
- Sauvegarde : un interrupteur « Protéger la sauvegarde par un mot de passe », sans mot de passe à laisser vide. Verrouillage, Face ID et chiffrement en interrupteurs.
- Fenêtre d'un document : elle tient dans la largeur de l'iPhone, avec une croix pour fermer et des icônes pour exporter et supprimer.
- Écrans contrôlés à 375 et 390 px de large : plus de carte qui défile de côté (Fiscalité, formulaires, liste des biens).
- L'analyse par Claude n'existe que dans la version ouverte depuis claude.ai. Dans l'application installée, le bouton est remplacé par une explication : la lecture se fait sur l'appareil.

## Nouveautés de la 1.7.0

- Nouveau thème « Clarté », dans l'esprit des applications Apple : fond gris clair, listes groupées blanches, grands titres, bleu pour les actions, police Inter incluse (fonctionne hors connexion). Mode sombre automatique, selon le réglage de l'appareil.
- Accueil : « Bonjour » avec vos initiales, carte des loyers du mois avec barre de progression, tuiles cash-flow et alertes, bloc « Cette année ».
- iPad et Mac (700 px et plus) : barre latérale à gauche (Accueil, Biens, Alertes, Documents, Fiscalité, Plus, bouton Ajouter), accueil sur deux colonnes. À partir de 1000 px : trois colonnes, et la liste des biens à gauche avec la fiche du bien à droite.
- Installation : sur iPad, Safari, Partager, « Sur l'écran d'accueil » ; sur Mac, Safari, Fichier, « Ajouter au Dock ».

## Nouveautés de la 1.6.2

- iPhone : champs de saisie tous à la même largeur (dates et menus compris), page sans débordement horizontal, marges adaptées aux bords arrondis de l'écran.
- Fiche du bien : équipements, locaux privatifs et parties communes se choisissent dans une liste à cocher (avec « Autre » à préciser) ; accès internet, durée du bail et durée de la caution sont des menus déroulants. Les valeurs déjà saisies sont conservées.

## Nouveautés de la 1.6.1

- Nouvelle icône (immeuble validé) pour l'écran d'accueil, l'onglet du navigateur et Android (version adaptative).

## Nouveautés de la 1.6.0

- Papiers de location : bouton « Papiers » sur chaque bail (Location). En gestion directe : bail vide ou meublé en PDF d'après le contrat type modifié par le décret n° 2026-596 (baux signés depuis le 1er octobre 2026), avec la liste des annexes et l'inventaire du mobilier en meublé ; acte de caution ; attestation de loyer ; congé du bailleur (vente, reprise, motif légitime) avec le délai calculé ; réponse au congé du locataire (préavis de 1 ou 3 mois) ; convocation à l'état des lieux de sortie ; restitution du dépôt de garantie avec retenues, retenue provisoire de copropriété et majoration de retard. Avec une agence : contrôle du bail reçu et congé seulement.
- À joindre soi-même : la notice d'information officielle du bail (arrêté du 9 octobre 2026), et pour un congé pour vente ou reprise la notice de l'arrêté du 13 décembre 2017 et l'article 15, II, alinéas 1 à 5, imprimés depuis Légifrance. L'application le rappelle à chaque fois.
- Contrôle du bail : liste des mentions obligatoires et des annexes à cocher.
- Candidatures (Plus) : pièces autorisées pour le candidat et sa caution (décret n° 2015-1437), pièces interdites, Visale, taux d'effort indicatif.
- Photos : sur la fiche du bien et sur chaque fiche de travaux (bouton « Photos »).
- SCI (2072) (Plus) : annexe A1 par SCI à l'IR et répartition entre associés (annexe A2), export PDF.
- Meublé (LMNP) (Plus) : micro-BIC par type (cases 5NI, 5NG, 5NH de la 2042-C-PRO), alerte de passage au statut professionnel, comparaison indicative avec le réel.

## Nouveautés de la 1.5.0

- Chiffrement sur l'appareil (AES-GCM 256) des données et des documents. La clé est protégée par votre mot de passe et par le code de secours. Changer le mot de passe ou le code ne déchiffre rien. Le code de secours déchiffre les données puis retire le verrou.
- Lecture des scans et des photos sur l'appareil (OCR en français, Tesseract inclus dans `vendor/tesseract`). Bouton « Lire le texte sur l'appareil (OCR) » sous un scan ou une photo déposé. Rien n'est envoyé. Le premier usage met environ 8 Mo en cache. Vérifiez toujours les montants : l'OCR peut confondre des chiffres. Dans l'artefact, ce bouton indique que la lecture n'est disponible que dans l'application installée.

## Nouveautés de la 1.4.0

- États des lieux d'entrée et de sortie (gestion directe) : Location, puis le bail, puis « États des lieux ». L'écran reprend le contenu du décret n° 2016-382 : compteurs, clés, et pour chaque pièce l'état des sols, murs, plafonds et équipements, avec des photos. La sortie reprend les pièces de l'entrée. L'export PDF et la comparaison entrée-sortie signalent les dégradations, en rappelant la vétusté. La date de sortie alimente le délai de restitution du dépôt de garantie.
- Récapitulatif 2044 : cases 4BA, 4BB, 4BC et 4BD de la 2042, ligne 400 (paiement des travaux) et ligne 410 (intérêts par prêteur).

## Nouveautés de la 1.3.0

- Quittance, avis d'échéance et toutes les lettres (révision, relance, mise en demeure, régularisation) sont en vrai PDF, et rangés automatiquement dans Documents. En gestion directe seulement : le bouton « Avis » se trouve à côté de « Encaisser ».
- Alertes ajoutées : attestation d'assurance du locataire (chaque année, en gestion directe), assurance propriétaire non occupant (obligatoire en copropriété), garantie loyers impayés, entretien de la chaudière, encadrement des loyers (loyer de référence majoré, complément de loyer interdit en F et G).
- Rentabilité brute, nette et cash-flow après crédit sur la fiche du bien.
- Plus, puis Prévisionnel : trésorerie sur 12 mois.
- Sauvegarde, puis « Exporter en tableur (CSV) » : toutes les écritures, lisibles dans Excel ou Numbers.
- Crédits : les intérêts de l'attestation de la banque priment en ligne 250, et le remboursement anticipé est pris en compte (durée ou mensualité réduite).
- Indivision : la quote-part de propriété du bien s'applique à toute la 2044.

## Nouveautés de la 1.2.0

Chaque bien est en **gestion directe** ou **déléguée à une agence**. Avec une agence, ImmoPilot contrôle ses comptes rendus au lieu de faire le travail à sa place.

- Centre d'alertes (Accueil et Plus, puis Alertes), classé par urgence.
- Révision IRL : indices INSEE inclus jusqu'au 3e trimestre 2026, avec un ajout manuel des suivants. Le loyer est gelé pour un logement F ou G, la révision est prescrite au bout d'un an, et une lettre est exportée. Avec une agence, l'app vérifie seulement le nouveau loyer.
- Impayés : lettre de relance, puis mise en demeure. Avec une agence, alerte si un mois manque dans les comptes rendus.
- Régularisation annuelle des charges récupérables, avec un décompte exporté. Avec une agence, simple rappel à cocher.
- Dépôt de garantie : délai de 1 ou 2 mois, pénalité de 10 % par mois commencé. La retenue est reportée en ligne 213.
- Échéances du bail : 3 ans (6 ans pour une société), 1 an en meublé. Date limite du congé et préavis en zone tendue.
- Diagnostics (DPE, électricité, gaz, plomb) avec leur validité, et la classe DPE : interdiction de louer en G depuis 2025, en F en 2028, en E en 2034.
- Comparateur micro-foncier ou réel dans Fiscalité.

## Nouveautés de la 1.1.0

- Fonctionne hors connexion, avec pdf.js inclus. La lecture des PDF ne dépend plus d'un site externe.
- L'export marche en dehors de l'artefact : sauvegarde, export d'un document, quittance.
- Les règles fiscales ont été vérifiées le 14 décembre 2026 (notice 2044 des revenus 2025, BOFiP, loi de finances 2026). Les frais de gestion de la taxe foncière, y compris ceux liés à la TEOM, sont déductibles en ligne 227, et le message de l'application a été corrigé. Le fonds de travaux ALUR est exclu de la ligne 229, avec un message plus précis.

- Le dossier 2044 propose un choix de l'année, sans année écrite en dur. Un avertissement s'affiche quand la notice vérifiée est plus ancienne que l'année choisie.
- Un récapitulatif 2044 s'exporte en fichier HTML, à ouvrir puis imprimer ou enregistrer en PDF. Il présente une colonne par bien, une colonne de total, les lignes 215 et 240, et le résultat. Il indique aussi le déficit imputable (plafond de 10 700 €) et la part reportable (intérêts).
- Déficits fonciers : les intérêts sont imputés d'abord sur les loyers. Le plafond de 10 700 € est porté jusqu'à 21 400 € par les travaux de rénovation énergétique payés en 2026 ou 2027 (nouvelle case dans Travaux, ligne 224 bis). Les déficits sont suivis sur 10 ans : vous saisissez ceux d'avant 2026, et l'application les impute, les plus anciens d'abord. Elle rappelle aussi l'engagement de louer nu 3 ans.
- Les travaux qualifiés « Non déductible » ou « Immobilisation éventuelle » ne sont plus comptés en ligne 224.

## Limites connues

- L'analyse par Claude ne fonctionne que dans l'artefact. L'application installée lit les documents uniquement sur l'appareil.
- L'OCR lit les 10 premières pages d'un scan. Une photo floue ou penchée donne un texte incomplet.
- Il n'y a pas de synchronisation entre appareils, ni de notifications.
- Face ID (WebAuthn) devrait fonctionner dans l'application installée, mais n'a pas encore été testé.
- Les calculs fiscaux sont indicatifs. La notice 2044 des revenus 2026 paraîtra au printemps 2027 et devra être relue.

## Tests effectués (14 décembre 2026, Chrome, écran de 390 px)

- 1.6.0 : bail vide (3 pages, clause résolutoire, solidarité, annexes) et meublé (inventaire), caution avec montant en lettres, congé pour vente, réponse au congé avec date de fin reportée sur le bail, convocation, restitution (470 € rendus sur 900 €, retenue de 430 € enregistrée), attestation qui signale les mois sans encaissement, contrôle du bail, mode agence, candidat, photos, 2072 et LMNP. Tous les tests précédents repassent.
- 1.5.0 : chiffrement activé, données et documents illisibles dans le stockage, déverrouillage par mot de passe, changement de mot de passe, récupération par code de secours, désactivation ; OCR d'une photo et d'un PDF scanné de facture (date et total 1 250,00 € retrouvés), hors connexion, sans requête externe.
- 1.4.0 : état des lieux d'entrée avec photo, sortie dégradée, PDF de comparaison relu, date de sortie reportée sur le bail ; cases 2042 et lignes 400 et 410 dans le récapitulatif.
- 1.3.0 : PDF relu par pdf.js (accents, €, guillemets), quittance rangée dans Documents, alertes P2, rentabilité (5,93 % brute sur un cas chiffré), prévisionnel, CSV, remboursement anticipé, intérêts de l'attestation et quote-part de 50 % en 2044.
- 1.2.0 : alertes en gestion directe et par agence, révision IRL (705,52 € pour 700 € avec 144,64 puis 145,78), relance, décompte de charges, ajout d'un indice IRL, gel en classe F, comparateur. Les tests de la 1.1.0 repassent tous.

- Installation du service worker, puis relance hors connexion : l'application et ses documents s'ouvrent.
- Lecture d'un avis de taxe foncière avec le pdf.js inclus, sans aucune requête vers un site externe.
- Sauvegarde sans mot de passe : fichier téléchargé, avec les données et les documents.
- Sauvegarde chiffrée : aucun texte lisible en clair dans le fichier, puis restauration avec le mot de passe.
- Déficits : trois cas vérifiés à la main (déficit simple, plafond majoré avec report, imputation des déficits antérieurs avec expiration au bout de 10 ans).
- Dossier 2044 avec deux biens : totaux, déficit (part imputable et part reportable) et export du récapitulatif vérifiés à la main.
- Même fichier en mode artefact : pdf.js est chargé depuis cdnjs ; détection d'un scan et aperçu des documents.

Non testé : Safari réel sur iPhone, iPad et Mac, installation sur l'écran d'accueil, menu de partage iOS, Face ID.
