# Paul Claus · Portfolio

[Portfolio](https://portfolio-mon-portfolio.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/paul-claus/) · [GitHub](https://github.com/Paulclaus67)

Portfolio de Paul Claus, consultant .NET chez Actimage à Strasbourg. Le site utilise Next.js 16 et React 19. Les illustrations en pixel art accompagnent le parcours, les projets et les coordonnées.

## Développement

```sh
npm ci
npm run dev
```

Ouvrir [localhost:3000](http://localhost:3000). Aucune clé d’API n’est nécessaire. Le domaine Vercel sert par défaut pour les liens de partage et le référencement. Pour changer de domaine, définir `NEXT_PUBLIC_SITE_URL` avec son URL publique avant de compiler. `NEXT_PUBLIC_CONTACT_EMAIL` permet de renseigner une adresse de contact vérifiée. En son absence, le portfolio conserve l’adresse CESI.

## Préparation de la mise en ligne

Copier `.env.example` dans `.env.local` pour les essais. Sur Vercel, renseigner les variables dans les paramètres du projet pour l’environnement Production, puis redéployer. Les pages qui activent le formulaire sont générées pendant la compilation.

1. Vérifier l’adresse publique et les deux CV. La variable `NEXT_PUBLIC_CONTACT_EMAIL` change l’adresse affichée et les liens de messagerie. Les PDF et leur aperçu restent indépendants et accessibles publiquement. Les PDF portent un en-tête `noindex`.
2. Pour l’envoi direct, créer un formulaire chez [Formspree](https://formspree.io/), vérifier la boîte de réception et conserver la protection antispam. Définir `FORMSPREE_FORM_ID` avec la partie située après `/f/` dans l’URL fournie. Sans identifiant, le visiteur prépare un brouillon dans sa messagerie.
3. Cliquer sur l’adresse en bas de page et faire un essai après publication. Vérifier la réception, les indésirables et l’adresse de réponse. Le serveur valide les champs et limite les envois à cinq en dix minutes par IP et par instance Vercel. Formspree reçoit le nom, l’adresse et le message. Vérifier les réglages de conservation dans ce service.
4. Vérifier la propriété du site dans [Google Search Console](https://search.google.com/search-console). Pour la méthode par balise HTML, renseigner uniquement sa valeur `content` dans `GOOGLE_SITE_VERIFICATION` avant la compilation. Soumettre `/sitemap.xml` sur le domaine public.

## Contenu

- `app/data.js` regroupe les expériences, projets et coordonnées.
- `app/components/sections/` contient les sections de la page. Le CV se trouve dans `public/Paul_Claus_CV.pdf`. Sa version texte est dans `public/Paul_Claus_CV_ATS.pdf`. Mettre à jour aussi `public/captures/cv.webp` pour le lecteur mobile.
- `app/content.js` contient la version anglaise et les métadonnées des pages. Les projets sont accessibles sous `/projets/[slug]` et `/en/projects/[slug]`.
- `app/components/PixelCheckPreview.js` affiche les captures de PixelCheck, avec l’accueil public et la mission sur playwright.dev réalisée en local. Les deux fichiers PNG sont dans `public/captures/`.
- `app/components/IncidentDemo.js` simule le traitement d’un ticket fictif. La démonstration tourne dans le navigateur et se réinitialise au rechargement de la page.
- `app/components/MissionExample.js` présente les missions à l’aide de schémas simplifiés et d’exemples fictifs sans données internes.
- `app/components/WorkoutExample.js` compare les durées de cinq séances fictives pour illustrer le suivi de progression dans FitForge.
- `public/strasbourg/` contient les décors WebP. Les captures originales de FitForge et de la Maison de Servance se trouvent dans `public/captures/`. `app/projects.css` définit le bureau illustré et la présentation des quatre projets. La fiche FitForge donne accès à l’original et au graphique interactif. La capture du gîte peut être agrandie. L’aperçu pour les réseaux sociaux utilise une copie JPEG du panorama dans `app/partage.jpg`.
- `app/Quais.otf` contient uniquement les caractères utilisés par le nom et les titres actuels. Outfit et Pixelify Sans sont distribuées localement via Fontsource.
- `app/theme.css` définit les deux palettes et les panoramas pour chaque orientation. La promenade du soir est le thème par défaut. Les préférences de thème et d’animation sont mémorisées localement.
- `app/components/StrasbourgLight.js` synchronise les lumières du quai, de l’atelier, des Ponts Couverts et du ciel avec la position de défilement. Les masques SVG de `public/strasbourg/` suivent les silhouettes des panoramas. Si un décor change, vérifier son alignement dans `app/strasbourg.css` sur PC et mobile.
- Le mode jour reste indépendant de la promenade. La pause et le réglage de réduction des animations de l’appareil conservent les paysages fixes.

## Vérification

Exécuter `npm test`, `npm run lint`, `npm run build` puis `npm run check:seo`. Les tests du formulaire utilisent un service simulé. Le contrôle SEO vérifie le HTML des dix pages et les liens entre les deux langues. Sous Bash, `bash test-quality.sh` vérifie également la présence des médias avant ces étapes. Utiliser `npm start` pour prévisualiser le build.

Les panoramas du dossier `public/strasbourg/` sont servis en AVIF avec repli WebP. Lors d’un remplacement, garder les mêmes dimensions dans les deux formats et vérifier les variantes mobiles et jour. Le monogramme de la navigation est repris dans `app/icon.svg`, `app/favicon.ico` et `app/apple-icon.png`.

Avant publication, vérifier les ancres, la navigation mobile, les fiches du parcours, les quatre projets et leurs raccourcis et les liens de contact au clavier et au toucher. Dans la démo, attribuer le ticket, changer sa priorité, le prendre en charge, le résoudre, puis le rouvrir et consulter son historique.

## Licence

Projet personnel. La structure et le code technique peuvent servir d’inspiration. Les textes, les images, le nom et le portrait de Paul Claus ne sont pas réutilisables.
