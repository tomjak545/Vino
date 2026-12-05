# VINO – White Wine Academy (1.1)

Samostatná slovenská PWA bez externých knižníc alebo servera. Obsahuje 10 lekcií, 20 odrôd, 20 testových otázok, odhad chuťového profilu, denník a lokálne ukladanie dokončených lekcií, testov a denníka. Odhady sú orientačné, nie analýzy konkrétnej fľaše. Rozpoznávanie etikety je textové a pravidlové, nie AI/OCR. Údaje nie sú synchronizované medzi zariadeniami. Export JSON je záloha na čítanie; import zatiaľ nie je implementovaný.

## GitHub Pages
1. Vytvor verejný repozitár `vino` na https://github.com/new (môže mať README).
2. Rozbaľ ZIP a nahraj všetky súbory priamo do koreňa repozitára, nie do ďalšieho priečinka.
3. Settings → Pages → Source: Deploy from a branch → main → /(root) → Save.
4. Po úspešnom nasadení otvor adresu, ktorú ukáže Settings → Pages.
5. Na iPhone v Safari zdieľaj stránku → Add to Home Screen / Pridať na plochu → Open as Web App, ak je voľba k dispozícii → Add. Prvé otvorenie musí byť online, aby sa súbory uložili pre offline používanie.

## Úpravy
- `data.js`: odrody, regióny, lekcie a otázky.
- `app.js`: funkcionalita, predikcia, lokálne dáta.
- `style.css`: vzhľad.
- `index.html`: vstupná stránka.
- `manifest.webmanifest`, `sw.js`, `icon-*.png`: PWA.

Pri každom vydaní zmeň hodnotu CACHE v sw.js (napr. vino-1.2.0), aby sa offline súbory aktualizovali. Nemeň kľúč localStorage `vino-v1` bez migrácie, aby zostal pokrok zachovaný. Ak vymažeš údaje prehliadača alebo webovej aplikácie, môžu sa stratiť. Pri vývoji spusti `python -m http.server 8000` a otvor http://localhost:8000. Na produkcii treba HTTPS. 
