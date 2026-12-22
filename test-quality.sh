#!/usr/bin/env bash
set -eu

for file in app/Quais.otf app/partage.jpg public/Paul_Claus_CV.pdf public/Paul_PDP_New.jpg \
            public/captures/fitforge.jpg public/captures/maison-de-servance.png \
            public/strasbourg/{hero,mobile,jour,jour-mobile,quai,atelier,fitforge,servance,aube}.webp
do
  if [[ ! -s "$file" ]]; then
    echo "Fichier absent ou vide : $file" >&2
    exit 1
  fi
done

npm run lint
npm run build
