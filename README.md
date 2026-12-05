# VINO – White Wine Academy (2.3)

Štyri hlavné sekcie: Učenie (teória, zhrnutie, test), Moje víno, Denník, Mapa. 10 rozšírených lekcií, 20 odrôd, 35 testových otázok, odhad chuťového profilu, fotografie, vlastný degustačný profil, miesta degustácií. Odhady sú orientačné, nie analýzy konkrétnej fľaše. Rozpoznávanie etikety je textové a pravidlové, nie AI/OCR.

## Aktualizácia z predchádzajúcich verzií
1. V aktuálnej aplikácii exportuj zálohu denníka a pokroku do JSON. Export je čitateľná záloha, import nie je implementovaný.
2. Rozbaľ aktualizačný ZIP a nahraj všetky jeho súbory do koreňa existujúceho repozitára `tomjak545/Vino`. Nahraď rovnomenné súbory, zachovaj rovnakú webovú adresu a nastavenie GitHub Pages.
3. Po úspešnom nasadení otvor pôvodnú aplikáciu online. Ak zobrazuje starú verziu, zatvor ju a znovu otvor online (bez mazania údajov webu). Verzia je v pätičke.
4. Kľúč lokálneho úložiska `vino-v1` zostal zachovaný; staré záznamy sa zobrazia a dajú sa doplniť. História testov staršej verzie zostáva hodnotená z 20 otázok. Osobné údaje sú lokálne v konkrétnom prehliadači/aplikácii, nie v repozitári. Neodstraňuj aplikáciu ani údaje webu kvôli aktualizácii.

## Učenie
V lekcii Odrody je zvislý obrázkový atlas 20 odrôd. Fotografie 17 odrôd sa načítavajú z Wikimedia Commons; pri troch bez spoľahlivo identifikovanej fotografie je označenie Foto nedostupné. Kliknutím na fotografiu otvoríš jej zdroj a licenciu. Text funguje aj offline.

## Denník a mapa
Degustačný profil má päť stupníc: sladkosť, kyslosť, telo, intenzita vône a vnímaný alkohol. Celkové hodnotenie a rozpoznané arómy sú samostatné. Staršie uložené hodnoty ostatných stupníc zostávajú v dátach, ale nezobrazujú sa.
Všetky polia okrem názvu vína sú dobrovoľné. Fotografia sa zmenší na max. 640 px a uloží ako JPEG do lokálneho úložiska. Kapacita závisí od prehliadača; pri plnom úložisku sa uloženie odmietne bez zmeny uloženého denníka. Export obsahuje aj fotografie. Fotografie a súradnice sa neodosielajú na GitHub. Základná offline mapa využíva zjednodušené hranice Natural Earth (public domain). Voliteľné online dlaždice poskytuje OpenStreetMap (© OpenStreetMap contributors); online vyhľadávanie cez Nominatim posiela zadaný názov miesta tejto službe. GPS funguje po povolení na HTTPS. Na mape sa zobrazia iba záznamy s platnými súradnicami. Poloha označuje miesto degustácie, nie pôvod vína. Offline mapa nie je navigačná mapa ulíc. 

## Súbory
- data.js: odrody a pôvodné otázky/lekcie; course.js: rozšírený kurz a ďalšie otázky.
- app.js: učenie, predikcia, lokálne dáta a navigácia.
- journal-map.js: denník, fotografia, stupnice, mapové funkcie.
- world.js: zjednodušené mapové hranice Natural Earth.
- style.css, index.html: vzhľad a vstupná stránka.
- manifest.webmanifest, sw.js, icon-*.png: PWA.

Pri každom vydaní aktualizuj verziu cache v sw.js aj verzie odkazov na skripty a CSS v index.html. Na produkcii treba HTTPS. Prvé otvorenie novej verzie musí byť online. Obsah nevyužíva platené API. Lokálne údaje sa nesynchronizujú medzi zariadeniami. 
