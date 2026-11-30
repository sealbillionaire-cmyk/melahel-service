# Melahel Visuals

Crée un site web moderne et premium pour mon agence "MELAHEL SERVICE".

Slogan : "Votre image, notre expertise"

**Nos 3 expertises :**

1.  Graphisme : Logo, Identité visuelle, Charte graphique, Affiches, Flyers, Packaging

2.  Sérigraphie : Impression textile, Gobelets, Casquettes, Bâches, Marquage publicitaire, Objets promo

3.  Infographie : Motion design, Animation 2D/3D, Visuels réseaux sociaux, Montage vidéo

**Structure du site :**

1.  Hero : Grand visuel créatif + "MELAHEL SERVICE" + Slogan + Boutons "Demander un devis" et "Nos réalisations"

2.  Nos Services : 3 grandes cartes avec icônes pour Graphisme, Sérigraphie, Infographie

3.  Portfolio : Galerie filtrable par catégorie pour montrer nos travaux

4.  Pourquoi nous choisir : Rapidité, Qualité, Prix, Accompagnement

5.  À propos : L'équipe MELAHEL SERVICE, passionnée par le visuel

6.  Témoignages Clients

7.  Contact : Formulaire + WhatsApp + Adresse Lomé, Togo + Google Maps

**Design :**

Style pro et créatif. Couleurs : Noir, Blanc, et Or pour un rendu premium.

Typographie moderne. Animations au scroll. 100% responsive mobile.

Ambiance : Sérieuse mais créative. On inspire confiance.

**Fonctions obligatoires :**

Bouton WhatsApp flottant, formulaire de contact par email, galerie avec lightbox.

Ajoute des images placeholder de qualité pour graphisme et sérigraphie.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://melahel-service.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e77fe4e2-a21b-45d3-aa36-17f75ace38ae).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Publication automatique sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` publie le site après chaque mise à jour de `main` ou `master`. Il peut aussi être lancé dans **Actions → Deploy to GitHub Pages → Run workflow**.

À effectuer une seule fois avec votre compte :

1. Dans Lovable, ouvrez **Paramètres du projet → Git**, connectez GitHub et créez le dépôt synchronisé si ce n'est pas déjà fait.
2. Dans ce dépôt GitHub, ouvrez **Settings → Pages** et sélectionnez **GitHub Actions** comme source.
3. Ouvrez **Actions → Deploy to GitHub Pages → Run workflow**. Après succès, l'adresse du site apparaît dans **Settings → Pages** et dans le déploiement `github-pages`.

Le site est généré en HTML statique avec ses images et styles. Le chemin d'adresse est fourni par GitHub Pages, y compris pour un dépôt `<compte>.github.io`. Le formulaire actuel ouvre l'application de messagerie ; GitHub Pages ne fournit pas de serveur d'envoi d'emails.

Les mises à jour faites dans Lovable seront publiées automatiquement lorsque leurs commits atteignent `main` ou `master` du dépôt connecté. Une branche différente doit être fusionnée dans l'une de ces branches.

## Développement local

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
