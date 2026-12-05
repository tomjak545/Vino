# VINO – White Wine Academy (3.0)

Štyri hlavné sekcie: Učenie (teória, zhrnutie, test), Moje víno, Denník, Mapa. 10 nanovo spracovaných lekcií, 69 tematických častí, 20 odrôd, 54 testových otázok, odhad chuťového profilu, fotografie, vlastný degustačný profil, miesta degustácií. Odhady sú orientačné, nie analýzy konkrétnej fľaše. Rozpoznávanie etikety je textové a pravidlové, nie AI/OCR.

## Aktualizácia z predchádzajúcich verzií
1. V aktuálnej aplikácii exportuj zálohu denníka a pokroku do JSON. Export je čitateľná záloha, import nie je implementovaný.
2. Rozbaľ aktualizačný ZIP a nahraj všetky jeho súbory do koreňa existujúceho repozitára `tomjak545/Vino`. Nahraď rovnomenné súbory, zachovaj rovnakú webovú adresu a nastavenie GitHub Pages.
3. Po úspešnom nasadení otvor pôvodnú aplikáciu online. Ak zobrazuje starú verziu, zatvor ju a znovu otvor online (bez mazania údajov webu). Verzia je v pätičke.
4. Kľúč lokálneho úložiska `vino-v1` zostal zachovaný; staré záznamy sa zobrazia a dajú sa doplniť. História starších testov sa zachová so svojím pôvodným počtom otázok. Dokončené lekcie zostávajú označené, aj keď bol obsah rozšírený. Osobné údaje sú lokálne v konkrétnom prehliadači/aplikácii, nie v repozitári. Neodstraňuj aplikáciu ani údaje webu kvôli aktualizácii.

## Učenie
Nový kurz má 69 tematických častí a 65 odkazov na odborné zdroje, uvedené pri konkrétnych témach aj v spoločnej knižnici. Texty sú pôvodné slovenské vysvetlenia; kurz nie je akreditovaný WSET. Schémy, porovnania a simulátory sú ilustračné. Test možno spustiť aj z konkrétnej lekcie. Pri právnych témach sa riaď aktuálnym znením predpisov.

V Učenie → Teória → Lekcia 3 (Odrody) je zvislý obrázkový atlas 20 odrôd priamo pod nadpisom lekcie, pred doplňujúcim textom. Fotografie 17 odrôd sa načítavajú z Wikimedia Commons; pri troch bez spoľahlivo identifikovanej fotografie je označenie Foto nedostupné. Kliknutím na fotografiu otvoríš jej zdroj a licenciu. Text funguje aj offline.

## Denník a mapa
Degustačný profil má päť stupníc: sladkosť, kyslosť, telo, intenzita vône a vnímaný alkohol. Celkové hodnotenie a rozpoznané arómy sú samostatné. Staršie uložené hodnoty ostatných stupníc zostávajú v dátach, ale nezobrazujú sa.
Všetky polia okrem názvu vína sú dobrovoľné. Fotografia sa zmenší na max. 640 px a uloží ako JPEG do lokálneho úložiska. Kapacita závisí od prehliadača; pri plnom úložisku sa uloženie odmietne bez zmeny uloženého denníka. Export obsahuje aj fotografie. Fotografie a súradnice sa neodosielajú na GitHub. Základná offline mapa využíva zjednodušené hranice Natural Earth (public domain). Voliteľné online dlaždice poskytuje OpenStreetMap (© OpenStreetMap contributors); online vyhľadávanie cez Nominatim posiela zadaný názov miesta tejto službe. GPS funguje po povolení na HTTPS. Na mape sa zobrazia iba záznamy s platnými súradnicami. Poloha označuje miesto degustácie, nie pôvod vína. Offline mapa nie je navigačná mapa ulíc. 

## Súbory
- data.js: odrodové profily prediktora; course.js: nový kurz, zdroje, overené atlasové texty a otázky. Starý testový fond sa nahradí novým pri načítaní.
- app.js: učenie, predikcia, lokálne dáta a navigácia.
- journal-map.js: denník, fotografia, stupnice, mapové funkcie.
- world.js: zjednodušené mapové hranice Natural Earth.
- style.css, index.html: vzhľad a vstupná stránka.
- manifest.webmanifest, sw.js, icon-*.png: PWA.

Pri každom vydaní aktualizuj verziu cache v sw.js aj verzie odkazov na skripty a CSS v index.html. Na produkcii treba HTTPS. Prvé otvorenie novej verzie musí byť online. Obsah nevyužíva platené API. Lokálne údaje sa nesynchronizujú medzi zariadeniami. 
