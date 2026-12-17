# 🥗 M3DS Menus

Planificateur de repas de la semaine selon un budget courses, pensé pour la famille.

**Appli en ligne :** https://m3ds-fr.github.io/m3ds-menus/

## Ce que fait l'appli
- Propose les repas de la semaine (dîners, midis du week-end) **et les desserts rapides**, dans la limite du budget choisi.
- Remplace automatiquement les plats trop chers pour rentrer dans le budget ; 🔄 pour changer un repas.
- Liste de courses classée par magasin (**Lidl / Leclerc**) puis par rayon, avec cases à cocher et totaux.
- Recettes **sans gluten et sans porc** par défaut, modifiables.
- Prix par ingrédient pour Lidl et Leclerc, avec la date de mise à jour.
- 💪 **Protéines** (valeurs Ciqual) par repas et par jour, avec objectif et plafond par personne réglables ; mode **Protéines+** (budget prioritaire, dépassement réglable) et bouton 💪 sur chaque repas.
- Icône pour l'écran d'accueil.
- Onglet Recettes avec sélecteur **Plats / Desserts** ; case ⚠️ « vérifier l'étiquette » modifiable par ingrédient.
- 🖨️ Menu de la semaine imprimable (A4), desserts bien visibles, avec la liste de courses en page 2 en option.
- 📦 **Paquets** : taille et prix du paquet par magasin (prix au kilo calculé) ; liste de courses en paquets entiers et budget sur ce que l'on paie vraiment.
- 🏠 **Placard** : ✅ J'en ai / 🟠 Bientôt fini / ⬜ Je n'en ai pas, bloc « Déjà au placard » et bouton « 📦 Tout ranger » après les courses (épicerie, conserves, sans gluten, surgelés).
- 📅 **Bandeau de jours** lun.–dim. avec les dates de la semaine ; un repas vide ou désactivé s'affiche en pointillés « ➕ Ajouter ».
- 🍽️ **Fiche repas** (toucher un repas) : 🔒 garder (le plat ne bouge plus quand on régénère ou ajuste le budget), 🔄 changer, 💪 plus de protéines, 🗑️ vider, historique et choix d'un autre plat avec recherche. Les plats servis récemment (14 jours, réglable) sont évités.

- 🔄 **Prix à jour automatiquement** : à l'ouverture, l'appli lit `prix.json` (relevés faits par Claude) et met les prix à jour sur chaque téléphone. Un prix modifié à la main devient ✏️ perso et n'est plus écrasé (« ↩︎ relevé » pour revenir au relevé).
- Cartes de repas : 🔄 et 💪 directement sur la carte, › pour ouvrir la fiche ; un plat gardé a un cadre vert.

- 🏷️ **Onglet Prix en fiches** : Leclerc et Lidl l'un sous l'autre, filtres « 📦 À compléter » et « ✏️ Perso ».
- ➕ **Articles perso** dans les courses (lessive, papier toilette…), avec l'option 🔁 « chaque semaine » ; comptés à part du budget repas.
- 📤 **Partager la liste** (SMS, WhatsApp, mail…) sans les articles déjà cochés.

- 📖 **Recettes** : recherche (nom ou ingrédient), filtres Midi / Dîner, durée (⚡ moins de 15 min, 🕒 15-30, 🍲 plus de 30) et ingrédient, tri A→Z, prix, protéines ou durée ; étapes de chaque recette (aussi dans la fiche repas, « 📖 Voir la recette »), durée et étapes modifiables.

- 🌗 **Mode sombre** : Auto (suit le téléphone), Clair ou Sombre dans les Réglages ; le menu imprimé reste en clair.
- 📴 **Hors ligne** : l'appli s'ouvre sans réseau avec les derniers prix connus ; en ligne, elle charge toujours d'abord la dernière version et `prix.json`.
- 💬 Messages en **bandeaux** en bas de l'écran au lieu des fenêtres d'alerte (les confirmations de suppression restent).

## À savoir
- Les prix Leclerc viennent du drive de Saint-Grégoire ; les prix Lidl sont des estimations à corriger avec vos tickets (ou à envoyer en photo à Claude).
- Les données (semaine, prix, recettes) restent **sur chaque téléphone**. Export / import JSON dans les Réglages.

## Installer sur le téléphone
Ouvrir le lien dans le navigateur, puis « Ajouter à l'écran d'accueil ».

---
Fait maison par **M3DS** · ☕ [Me soutenir sur Ko-fi](https://ko-fi.com/m3dslab)
