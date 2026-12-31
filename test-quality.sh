#!/usr/bin/env bash
set -eu

for file in app/Quais.otf app/partage.jpg public/Paul_Claus_CV{,_ATS}.pdf public/Paul_PDP_New.jpg \
            public/captures/{fitforge.jpg,fitforge-accueil.webp,fitforge-seance.webp,fitforge-progression.webp,servance-jardin.jpg,cv.webp} public/captures/maison-de-servance.png \
            public/strasbourg/{ciel-soir,ciel-soir-mobile,ciel-matin,nuages,ponts-couverts}.svg \
            public/strasbourg/{hero,mobile,mobile-sm,jour,jour-mobile,jour-mobile-sm,quai,quai-jour,atelier,atelier-jour,aube,quai-sm,quai-jour-sm,atelier-sm,atelier-jour-sm,jour-sm,aube-sm}.{webp,avif}
do
  if [[ ! -s "$file" ]]; then
    echo "Fichier absent ou vide : $file" >&2
    exit 1
  fi
done

npm test
npm run lint
npm run build
npm run check:seo
