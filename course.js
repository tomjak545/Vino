// VINO 3.0 – original Slovak educational content; links verified against retrieved official sources, 2026-12-05.
const SOURCES = {
  "oiv": [
    "OIV – definície vína",
    "https://www.oiv.int/standards/international-code-of-oenological-practices/part-i-definitions/wines"
  ],
  "special": [
    "OIV – špeciálne vína",
    "https://www.oiv.int/standards/international-code-of-oenological-practices/part-i-definitions/special-wines"
  ],
  "eu": [
    "EÚ – nariadenie 2019/33, príloha III",
    "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex%3A32019R0033"
  ],
  "pressure": [
    "EÚ – nariadenie 1308/2013, príloha VII",
    "https://eur-lex.europa.eu/eli/reg/2013/1308/2023-01-01/eng"
  ],
  "wset": [
    "WSET – Level 2 Award in Wines",
    "https://www.wsetglobal.com/explore-courses/explore-all-courses/level-2-award-in-wines/"
  ],
  "sensory": [
    "WSET – How to train your palate",
    "https://www.wsetglobal.com/news-insights/insight-opinion/how-to-train-your-palate/"
  ],
  "sat": [
    "WSET – Systematic Approach to Tasting",
    "https://www.wsetglobal.com/student-resources/systematic-approach-to-tasting-sat/"
  ],
  "aroma": [
    "WSET – Why wine smells the way it does",
    "https://www.wsetglobal.com/news-insights/insight-opinion/strawberry-pepper-and-petrol-why-wine-smells-the-way-it-does/"
  ],
  "acid": [
    "AWRI – Acidity and pH",
    "https://www.awri.com.au/industry_support/winemaking_resources/frequently_asked_questions/acidity_and_ph/"
  ],
  "fault": [
    "AWRI – Wine flavours, faults and taints",
    "https://www.awri.com.au/industry_support/winemaking_resources/sensory_assessment/recognition-of-wine-faults-and-taints/wine_faults/"
  ],
  "lees": [
    "AWRI – Lees contact",
    "https://www.awri.com.au/industry_support/winemaking_resources/winemaking-practices/winemaking-treatment-lees-contact/"
  ],
  "solids": [
    "AWRI – Grape solids in white wine fermentation",
    "https://www.awri.com.au/industry_support/winemaking_resources/winemaking-practices/winemaking-treatment-varying-grape-solids-in-white-wine-fermentation/"
  ],
  "flotation": [
    "AWRI – Juice clarification by flotation",
    "https://www.awri.com.au/industry_support/winemaking_resources/winemaking-practices/winemaking-treatment-juice-clarification-by-flotation/"
  ],
  "mlf": [
    "AWRI – Microbiological hazes and deposits",
    "https://www.awri.com.au/industry_support/winemaking_resources/fining-stabilities/hazes_and_deposits/microbiological/"
  ],
  "so2": [
    "AWRI – Sulfur dioxide",
    "https://www.awri.com.au/industry_support/winemaking_resources/fining-stabilities/microbiological/avoidance/sulfur_dioxide/"
  ],
  "cold": [
    "AWRI – Cold stabilisation",
    "https://www.awri.com.au/industry_support/winemaking_resources/storage-and-packaging/pre-packaging-preparation/cold-stabilisation/"
  ],
  "botrytis": [
    "AWRI – Managing Botrytis-infected grapes",
    "https://www.awri.com.au/industry_support/winemaking_resources/climate-wine-production/managing-botrytis/"
  ],
  "ucd": [
    "UC Davis – What’s in wine?",
    "https://waterhouse.ucdavis.edu/whats-in-wine"
  ],
  "fruit": [
    "UC Davis – Volatile thiols",
    "https://waterhouse.ucdavis.edu/whats-in-wine/volatile-thiols"
  ],
  "flower": [
    "UC Davis – Terpenes",
    "https://waterhouse.ucdavis.edu/whats-in-wine/terpenes"
  ],
  "ucdtaste": [
    "UC Davis – Descriptive Wine Analysis",
    "https://cpe.ucdavis.edu/course/descriptive-wine-analysis"
  ],
  "ucdsens": [
    "UC Davis – Sensory Evaluation of Wine",
    "https://cpe.ucdavis.edu/course/introduction-sensory-evaluation-wine"
  ],
  "vine": [
    "Penn State Extension – Veraison to Harvest",
    "https://extension.psu.edu/veraison-to-harvest-vineyard-and-winery-considerations"
  ],
  "terroir": [
    "OIV – definícia terroiru",
    "https://www.oiv.int/index.php/node/3362"
  ],
  "terroir2": [
    "OIV – vysvetlenie terroiru",
    "https://www.oiv.int/press/12-months-12-resolutions-definition-terroir"
  ],
  "cz": [
    "Národní vinařské centrum – hlavní bílé odrůdy",
    "https://www.vinarskecentrum.cz/o-vine/bile-odrudy"
  ],
  "czregions": [
    "Národní vinařské centrum – vinařské regiony",
    "https://www.vinarskecentrum.cz/o-vine/vinarske-regiony-v-cr"
  ],
  "czlaw": [
    "Národní vinařské centrum – klasifikace tichých vín",
    "https://www.vinarskecentrum.cz/o-vine/klasifikace-ticha-vina"
  ],
  "czinspect": [
    "SZPI – ověřování hroznů",
    "https://www.szpi.gov.cz/clanek/vybrane-komodity-vino-vino.aspx?q=Y2hudW09MTI%3D"
  ],
  "sk": [
    "Zväz vinohradníkov a vinárov Slovenska – odrody",
    "https://www.zvvs.sk/slovak-wines/odrody/"
  ],
  "sklaw": [
    "Slov-Lex – zákon 313/2009 Z. z.",
    "https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2009/313/"
  ],
  "hib": [
    "ÚKZÚZ – pestovanie viniča v ČR, 2025",
    "https://ukzuz.gov.cz/public/portal/ukzuz/trvale-kultury/reva-vinna/statisticke-vystupy/pestovani-revy-vinne-v-ceske-republice-v-roce-2025"
  ],
  "chard": [
    "Bourgogne Wines – Chardonnay",
    "https://www.bourgogne-wines.com/wine-and-terroir/our-grape-varietals-our-colors/chardonnay/chardonnay-a-bourgogne-original-that-has-travelled-the-world%2C2797%2C10602.html"
  ],
  "chablis": [
    "BIVB – štyri apelácie Chablis",
    "https://www.chablis-wines.com/discover/a-unique-territory-and-terroir/four-appellations-and-one-varietal/four-appellations-and-one-varietal%2C1807%2C7644.html"
  ],
  "burg": [
    "BIVB – hierarchia apelácií Burgundska",
    "https://www.bourgogne-wines.com/wine-and-terroir/decoding-the-aocs/bourgogne-wines-decoding-the-aocs%2C2467%2C9263.html"
  ],
  "nz": [
    "New Zealand Winegrowers – Sauvignon Blanc",
    "https://www.nzwine.com/en/winestyles/sauvignonblanc/"
  ],
  "ries": [
    "Deutsches Weininstitut – Riesling",
    "https://www.winesofgermany.com/our-wine/grape-varieties/grape-variety/105/riesling"
  ],
  "ger": [
    "Deutsches Weininstitut – odrody",
    "https://www.winesofgermany.com/our-wine/grape-varieties/"
  ],
  "sil": [
    "Deutsches Weininstitut – Silvaner",
    "https://www.winesofgermany.com/our-wine/grape-varieties/grape-variety/108/silvaner/"
  ],
  "muller": [
    "Universität Hohenheim – Müller-Thurgau",
    "https://lehrgarten-agrarwissenschaften.uni-hohenheim.de/en/grapevine"
  ],
  "velt": [
    "Weinviertel DAC – Grüner Veltliner",
    "https://www.weinvierteldac.at/en/weinviertel-dac/gruener-veltliner/"
  ],
  "alsace": [
    "CIVA – AOC Alsace",
    "https://www.vinsalsace.com/en/gouts-et-couleurs/aoc/aoc-alsace/"
  ],
  "alsace2": [
    "CIVA – terroir Alsaska",
    "https://www.vinsalsace.com/en/terroirs/genie-du-terroir/"
  ],
  "alsacelaw": [
    "EÚ – špecifikácia Alsace, 2026",
    "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ%3AC_202603755"
  ],
  "sancerre": [
    "INAO – Sancerre blanc",
    "https://www.inao.gouv.fr/node/1959/printable/print"
  ],
  "vouvray": [
    "INAO – Vouvray",
    "https://www.inao.gouv.fr/node/5929/printable/print"
  ],
  "condrieu": [
    "INAO – Condrieu",
    "https://inao.gouv.fr/produit/condrieu-20101"
  ],
  "alba": [
    "Consejo Regulador – Rías Baixas, štýly",
    "https://doriasbaixas.com/en/the-wines-of-d-o-rias-baixas/"
  ],
  "albagr": [
    "Consejo Regulador – Rías Baixas, odrody",
    "https://doriasbaixas.com/en/rias-baixas-grape-varieties/"
  ],
  "alvarinho": [
    "ViniPortugal – Alvarinho",
    "https://winesofportugal.com/en/portuguese-wines/grape-varieties/alvarinho/"
  ],
  "verdejo": [
    "D.O. Rueda – Verdejo",
    "https://dorueda.com/verdejo/"
  ],
  "tokaj": [
    "Tokaj – regionálny portál, vinárstva a štýly",
    "https://www.tokaj.hu/bor/boraszatok"
  ],
  "hunter": [
    "Wine Australia – Hunter Valley",
    "https://www.wineaustralia.com/market-insights/regions-and-varieties/new-south-wales-wines/hunter-valley"
  ],
  "chenin": [
    "Wines of South Africa – biele odrody",
    "https://wosa.co.za/The-Industry/Varieties-and-Styles/White-Wine-Varieties/"
  ],
  "champ": [
    "Comité Champagne – kvasenie",
    "https://www.champagne.fr/en/about-champagne/how-champagne-is-made/fermentation"
  ],
  "champ2": [
    "Comité Champagne – druhé kvasenie",
    "https://www.champagne.fr/en/about-champagne/how-champagne-is-made/bottling-and-second-fermentation"
  ],
  "dosage": [
    "Comité Champagne – dosage",
    "https://www.champagne.fr/en/about-champagne/how-champagne-is-made/dosage"
  ],
  "prosecco": [
    "Consorzio Prosecco DOC – výroba",
    "https://www.prosecco.wine/en/prosecco/"
  ],
  "label": [
    "Európska komisia – nové etikety vín",
    "https://agriculture.ec.europa.eu/media/news/new-rules-wine-labelling-enter-application-2023-12-07_en?prefLang=sv"
  ],
  "serve": [
    "WSET – teplota a skladovanie",
    "https://www.wsetglobal.com/news-insights/insight-opinion/ideal-serving-temperatures-and-top-tips-for-wine-storage/"
  ],
  "decant": [
    "WSET – servis a dekantovanie",
    "https://www.wsetglobal.com/news-insights/insight-opinion/frequently-asked-questions-about-serving-and-decanting-wine/"
  ],
  "food": [
    "WSET – food and wine matching",
    "https://www.wsetglobal.com/news-insights/insight-opinion/winter-wine-and-food-matching/"
  ],
  "spice": [
    "WSET – pairing with spice",
    "https://www.wsetglobal.com/news-insights/insight-opinion/how-to-pair-drinks-with-spice/"
  ],
  "age": [
    "WSET – Why do we age wine?",
    "https://www.wsetglobal.com/news-insights/insight-opinion/why-do-we-age-wine/"
  ],
  "open": [
    "WSET – uchovanie otvoreného vína",
    "https://www.wsetglobal.com/news-insights/insight-opinion/the-best-ways-to-preserve-wine-after-opening/"
  ]
};
const CHAPTERS = [
  {
    "title": "Čo je biele víno a ako vzniká",
    "goal": "Rozlišovať odrodu, druh vína, spôsob výroby a obsah cukru. Pochopiť, odkiaľ pochádza alkohol.",
    "summary": "Farba, perlenie, sladkosť a pôvod sú nezávislé vlastnosti; cukor v mušte nie je to isté ako cukor vo víne.",
    "sections": [
      {
        "title": "1.1 Od bobule k vínu",
        "text": "Víno je produkt alkoholového kvasenia čerstvého hrozna alebo hroznového muštu. Mušt je vylisovaná šťava pred dokončeným kvasením. Bežné biele víno sa vyrába prevažne z muštu oddeleného od šupiek. Rozdiel oproti červenému nie je v tom, že biele hrozno obsahuje iný druh alkoholu, ale predovšetkým v extrakcii látok zo šupiek. Aj modrá odroda s bezfarebnou dužinou môže poskytnúť svetlý mušt, ak sa lisuje šetrne a šupky sa oddelia skoro.",
        "refs": [
          "oiv",
          "solids"
        ],
        "visual": "press",
        "example": "Blanc de noirs označuje svetlé víno z modrých odrôd; názov Blanc de blancs na Champagne znamená, že pochádza z bielych odrôd."
      },
      {
        "title": "1.2 Alkoholové kvasenie",
        "text": "Kvasinky využívajú najmä glukózu a fruktózu. Vzniká etanol a oxid uhličitý, spolu s ďalšími metabolitmi, ktoré menia vôňu a chuť. Cukornatosť muštu preto určuje potenciálny, nie nevyhnutne skutočný alkohol. Ak časť cukru zostane neskvasená, výsledné víno môže byť sladšie. Kvasenie tichého vína nemusí zanechať viditeľné bubliny, lebo CO₂ môže unikať.",
        "refs": [
          "champ",
          "oiv"
        ],
        "visual": "ferment"
      },
      {
        "title": "1.3 Štyri nezávislé osi klasifikácie",
        "text": "Farba môže byť biela, ružová, červená alebo jantárová pri kontakte bielych odrôd so šupkami. Perlenie odlišuje tichý a šumivý štýl; perlivé víno je medzi nimi. Sladkosť odráža zvyškový cukor. Pôvod môže byť určený geografickými pravidlami alebo označením odrody. Tieto osi sa kombinujú: existuje suché tiché Chardonnay aj šumivé Chardonnay. Fortifikované vína sú osobitná kategória založená na pridaní povoleného alkoholu vinárskeho pôvodu.",
        "refs": [
          "special",
          "pressure",
          "oiv"
        ]
      },
      {
        "title": "1.4 Tiché, perlivé a šumivé",
        "text": "Pri klasifikácii podľa EÚ sa tlak posudzuje v uzavretej nádobe pri 20 °C. Perlivé víno má pretlak 1 až 2,5 bar, bežné šumivé víno najmenej 3 bar; kategória akostného šumivého má osobitné podmienky, spravidla najmenej 3,5 bar. Tiché víno môže obsahovať trochu rozpusteného CO₂ bez toho, aby bolo perlivým vínom.",
        "refs": [
          "pressure"
        ],
        "visual": "bubbles"
      },
      {
        "title": "1.5 Zvyškový cukor: hranice tichých vín",
        "text": "Pri tichých vínach v EÚ je suché najviac 4 g/l, prípadne najviac 9 g/l, ak rozdiel cukor mínus celková kyslosť (vyjadrená ako kyselina vínna v g/l) nepresiahne 2. Polosuché je nad hranicou suchého a najviac 12 g/l, prípadne 18 g/l pri rozdiele najviac 10. Polosladké siaha nad hranicu polosuchého do 45 g/l; sladké začína na 45 g/l. Hranica 45 sa v definíciách prekrýva. Tieto podmienky nie sú stupnicou toho, ako sladko bude víno vnímané.",
        "refs": [
          "eu",
          "oiv"
        ],
        "visual": "sugar",
        "example": "8 g/l cukru a 6 g/l kyselín: rozdiel 2, teda suché. Pri rovnakom cukre a 4 g/l kyselín už podmienka suchého neplatí."
      },
      {
        "title": "1.6 Šumivé vína: prečo Extra Dry nie je najsuchšie",
        "text": "Stupnica šumivých vín je samostatná: brut nature menej než 3 g/l a bez pridania cukru po druhom kvasení; extra brut 0–6; brut menej než 12; extra dry 12–17; sec 17–32; demi-sec 32–50; doux nad 50 g/l. Na etiketách platia aj pravidlá tolerancií a výberu výrazu na hraniciach. Neprenášaj kategóriu suchého tichého vína na sekt.",
        "refs": [
          "dosage",
          "eu"
        ],
        "example": "Prosecco Extra Dry má spravidla viac cukru než Prosecco Brut. Názov môže byť pre začiatočníka zavádzajúci."
      }
    ]
  },
  {
    "title": "Chémia a senzorický profil",
    "goal": "Rozumieť piatim vlastnostiam v denníku, ďalším degustačným pojmom a chemickému pozadiu aróm.",
    "summary": "Hodnotenie intenzity opisuje vnem, nie kvalitu. pH a titračná kyslosť sa nesmú zamieňať.",
    "sections": [
      {
        "title": "2.1 Sladkosť a ovocnosť",
        "text": "Sladkosť je základný chuťový vnem, ovocnosť je najmä aromatický dojem. Vôňa po zrelom mangu alebo hruške preto nie je dôkazom prítomnosti veľkého množstva cukru. Pri porovnávaní vín sa pokús hodnotiť cukor oddelene od intenzity ovocnej vône. Kyslosť a ostatné vnemy môžu meniť rovnováhu.",
        "refs": [
          "sensory",
          "aroma",
          "eu"
        ]
      },
      {
        "title": "2.2 Kyseliny a titračná kyslosť (TA)",
        "text": "Kyslosť je dôležitá pre chuť aj stabilitu. Kyselina vínna a jablčná sú typické pre hrozno; pri kvasení pribúdajú ďalšie kyseliny. Titračná kyslosť vyjadruje, koľko zásady treba na neutralizáciu kyselín do určeného bodu. V technických listoch sa často uvádza v g/l ako kyselina vínna. Pri ochutnaní si všimni, či sa tvorí viac slín a či pôsobí víno ostro alebo sviežo.",
        "refs": [
          "acid",
          "sensory"
        ]
      },
      {
        "title": "2.3 pH nie je množstvo kyselín",
        "text": "pH je záporný dekadický logaritmus aktivity vodíkových iónov. Rozdiel jednej jednotky zodpovedá desaťnásobnému rozdielu tejto aktivity. Dve vína s rovnakou TA môžu mať odlišné pH, pretože kyseliny sa odlišne disociujú a zloženie pufrov sa líši. pH má význam pre mikrobiálnu stabilitu, účinnosť SO₂ a chemické reakcie. Z jediného čísla nemožno spoľahlivo odvodiť chuťovú kyslosť.",
        "refs": [
          "acid",
          "so2"
        ],
        "visual": "ph",
        "example": "pH 3,0 oproti 3,5: približne 3,16-krát vyššia aktivita H⁺, nie 3,16-krát kyslejšia chuť."
      },
      {
        "title": "2.4 Telo a alkohol",
        "text": "Telo je dojem hmotnosti a textúry v ústach. Vyšší alkohol, zvyškový cukor a zložky uvoľnené z kalov môžu meniť jeho vnímanie. Alkohol v denníku hodnotíš podľa pocitu tepla, nie ako percento. Percento na etikete je analytický údaj; intenzita tepla závisí aj od ostatných vlastností vína a podmienok degustácie.",
        "refs": [
          "sensory",
          "lees",
          "wset"
        ],
        "visual": "body"
      },
      {
        "title": "2.5 Intenzita, komplexnosť, rovnováha",
        "text": "Intenzita vône je sila aromatického signálu; komplexnosť je jeho rozmanitosť. Víno môže mať veľmi intenzívnu vôňu jedného typu, ale nízku komplexnosť. Rovnováhu posudzuj podľa toho, ako jednotlivé vnemy spolu fungujú. Pri dochuti sleduj trvanie a charakter vnemu po prehltnutí alebo vypľutí vzorky.",
        "refs": [
          "ucdtaste",
          "sat",
          "sensory"
        ]
      },
      {
        "title": "2.6 Molekuly, ktoré cítiš",
        "text": "Terpény, napríklad linalool a geraniol, prispievajú ku kvetinovým prejavom Muškátu a Tramínu. Prchavé tioly v Sauvignone môžu vyvolávať dojem grapefruitu alebo marakuje; mnohé sa uvoľňujú pri kvasení z prekurzorov. Metoxypyrazíny sú spojené s rastlinnými tónmi. Žiadny z týchto znakov nie je jednoznačným dôkazom odrody. Koncentrácia, prah vnímania a interakcie molekúl menia výslednú arómu.",
        "refs": [
          "flower",
          "fruit",
          "ucd"
        ],
        "visual": "aromas"
      },
      {
        "title": "2.7 Trieslovina a horkosť",
        "text": "Sťahujúci, vysušujúci vnem je textúrny prejav a neznamená to isté ako horkosť. Pri bežných bielych vínach sa kontakt so šupkami obmedzuje. Pri dlhšej macerácii alebo výraznejšom lisovaní môže extrakcia fenolických látok zmeniť textúru aj farbu. Horkosť je samostatný chuťový vnem. V denníku ju môžeš popísať slovne, bez ďalšej povinnej stupnice.",
        "refs": [
          "solids",
          "ucdsens"
        ]
      }
    ]
  },
  {
    "title": "Atlas bielych odrôd",
    "goal": "Poznať odrody podľa ich rozsahu štýlov, nie podľa jedinej vône. Atlas 20 odrôd je súčasťou tejto lekcie.",
    "summary": "Odroda je genetická identita hrozna; región, ročník a výroba určujú konkrétny prejav.",
    "sections": [
      {
        "title": "3.1 Odroda nie je názov vína",
        "text": "Odroda označuje pestovanú formu viniča. Na etiketách sa môže objaviť pod regionálnym synonymom: Rizling rýnsky/Riesling, Rulandské sivé/Pinot Gris/Pinot Grigio. Naproti tomu Chablis je názov chráneného pôvodu; Chardonnay je odroda povolená na jeho výrobu. Nevyvodzuj z odrodového názvu automaticky jednu sladkosť alebo štýl.",
        "refs": [
          "chablis",
          "ger",
          "cz"
        ]
      },
      {
        "title": "3.2 Ako čítať atlas",
        "text": "Pri každej odrode si všímaj najprv aromatický charakter, potom kyslosť a pravdepodobný rozsah tela. Pôvodové názvy používaj ako kontext. Číselné skóre v poradenskej časti je iba model, nie normovaná vlastnosť odrody. Na obrázku vidíš hrozno, nie reprezentatívny senzorický výsledok.",
        "refs": [
          "wset",
          "ucdtaste"
        ]
      },
      {
        "title": "3.3 Kontrastné štýly jednej odrody",
        "text": "Chardonnay z Chablis a z iných častí Burgundska môže mať rozdielnu plnosť a prejav dreva. Aj v Chablis môže byť použitý sud. Riesling sa vyrába v suchom i sladkom štýle; kyslosť zostáva významným prvkom. Pri Sauvignone sa v rámci Marlborough mení pomer bylinných a zrelších ovocných tónov podľa polohy.",
        "refs": [
          "chard",
          "ries",
          "nz"
        ],
        "example": "Úloha: porovnaj opisy dvoch technických listov tej istej odrody. Vysvetli rozdiel pomocou pôvodu, cukru a výroby, nie iba názvu odrody."
      },
      {
        "title": "3.4 Kríženie a príbuznosť",
        "text": "Müller-Thurgau vyšľachtil Hermann Müller v roku 1882 v Geisenheime. Geneticky potvrdenými rodičmi sú Riesling a Madeleine Royale, nie Silvaner, hoci synonymum Rivaner pripomína staršiu predstavu. Pálava je moravský kríženec Tramínu červeného a Müller Thurgau. Slovenský Devín vznikol z Tramínu červeného a Veltlínskeho červenobieleho.",
        "refs": [
          "muller",
          "cz",
          "sk"
        ]
      }
    ]
  },
  {
    "title": "Vinohradníctvo a terroir",
    "goal": "Porozumieť, prečo je hrozno z rôznych polôh odlišné a ako sa na výsledku podieľa človek.",
    "summary": "Terroir = miesto a pestovateľské know-how; klíma ≠ ročník; zrelosť ≠ iba cukor.",
    "sections": [
      {
        "title": "4.1 Čo presne znamená terroir",
        "text": "OIV spája terroir s konkrétnym územím, poznatkami o vzťahoch medzi prostredím a vinohradníckymi postupmi a vlastnosťami výsledného produktu. Zahŕňa pôdu, reliéf, klímu a biologické súvislosti. Nie je to jednoduché tvrdenie, že vápenec v pôde sa priamo prenesie ako chuť vápenca do pohára.",
        "refs": [
          "terroir",
          "terroir2"
        ],
        "visual": "terroir"
      },
      {
        "title": "4.2 Vegetačný cyklus a dozrievanie",
        "text": "Po jarnom raste a kvitnutí nasleduje nasadzovanie a vývoj bobúľ. Začiatok dozrievania sa označuje veraison: bobule mäknú a hromadia cukor. Vinič v priebehu sezóny mení, kam smeruje živiny a produkty fotosyntézy. Pred zberom vinár sleduje zdravotný stav a zrelosť hrozna, pričom odrody sa líšia rýchlosťou dozrievania.",
        "refs": [
          "vine"
        ],
        "visual": "season"
      },
      {
        "title": "4.3 Klíma, mikroklíma a ročník",
        "text": "Klíma vyjadruje dlhodobejšie podmienky; ročník je priebeh konkrétnej sezóny. Mikroklíma sa môže líšiť medzi susednými parcelami. Teplota a slnečné žiarenie ovplyvňujú dozrievanie a aromatický prejav, ale samotná zemepisná šírka alebo štát neurčuje chuť. Ako príklad, v Novom Zélande sa Sauvignon v teplejších polohách často prejavuje zrelšie, chladnejšie oblasti majú výraznejšiu sviežosť.",
        "refs": [
          "aroma",
          "nz",
          "alsace2"
        ],
        "visual": "climate"
      },
      {
        "title": "4.4 Pôda, svah a expozícia",
        "text": "Pôda je prostredie pre koreňový systém; jej štruktúra a vodný režim menia rast viniča. Sklon a orientácia svahu menia dostupné žiarenie a mikroklímu. Pozor na zjednodušenia: susedné parcely s podobnou horninou nemusia dať rovnaké víno. Názov pôdy je len jedna informácia. Alsasko napríklad využíva veľkú rozmanitosť miestnych pôd a mikroklím.",
        "refs": [
          "terroir",
          "alsace2",
          "czregions"
        ]
      },
      {
        "title": "4.5 Pestovateľské rozhodnutia",
        "text": "Vinohradník ovplyvňuje rast rezom, vedením výhonkov a prístupom svetla k strapcom. Zníženie množstva hrozna nemusí automaticky zlepšiť kvalitu: reakcia závisí od kondície viniča a podmienok. Choroby bobúľ alebo zlé počasie môžu zmeniť zloženie a možnosti spracovania muštu.",
        "refs": [
          "vine",
          "flower"
        ]
      },
      {
        "title": "4.6 Zber a štýl",
        "text": "Pri rozhodovaní o zbere je dôležitá kombinácia cukornatosti, kyselín, zdravotného stavu a cieľa výroby. Vinár môže zbierať skôr pre svieži a ľahší štýl, alebo cieliť na zrelšie hrozno. Hunter Valley Sémillon je dobrá pripomienka, že aj v teplej oblasti skorý zber môže dať víno s nízkym alkoholom a potenciálom zrenia.",
        "refs": [
          "hunter",
          "wset"
        ],
        "visual": "harvest"
      },
      {
        "title": "4.7 Botrytis: ušľachtilá pleseň alebo problém?",
        "text": "Botrytis cinerea je huba, ktorej vývoj závisí od vlhkosti a počasia. Pri nežiadúcej hnilobe poškodzuje surovinu a môže spôsobiť oxidáciu alebo problémy s čírením. V osobitných podmienkach vinári vyberajú vhodné napadnuté bobule na koncentrované sladké vína. Tokajské výbery sú príkladom osobitného štýlu, nie všeobecným dôsledkom každej plesne.",
        "refs": [
          "botrytis",
          "sklaw",
          "tokaj"
        ]
      }
    ]
  },
  {
    "title": "Enológia – výroba a technológia",
    "goal": "Sledovať celý proces od lisovania cez kvasenie až po stabilizáciu, tiché aj šumivé vína.",
    "summary": "Štýl je výsledkom série rozhodnutí: lisovanie, čistota muštu, kvasenie, MLF, nádoba, kaly, stabilizácia.",
    "sections": [
      {
        "title": "5.1 Lisovanie a oddelenie šupiek",
        "text": "Hrozno sa môže lisovať v celých strapcoch alebo po odstopkovaní a rozrušení bobúľ. Voľba spôsobu spracovania a výber lisovacích frakcií ovplyvňujú množstvo pevných častíc a fenolických látok v mušte. Šetrné lisovanie sa využíva pri snahe o čistý, jemný aromatický charakter; nie je to však jediná cesta ku kvalite.",
        "refs": [
          "solids"
        ],
        "visual": "press"
      },
      {
        "title": "5.2 Odkalenie muštu",
        "text": "Mušt po lisovaní obsahuje pevné častice. Pri sedimentácii sa oddelia usadením, pri flotácii sa častice zhromažďujú pomocou plynových bublín pri hladine. Vhodný stupeň odkalenia závisí od štýlu. Pevné látky môžu poskytovať kvasinkám živiny, ale ich veľké množstvo mení profil kvasenia a môže zvyšovať riziko nežiaducich aróm.",
        "refs": [
          "solids",
          "flotation"
        ],
        "visual": "clarify"
      },
      {
        "title": "5.3 Alkoholové kvasenie a voľba kvasiniek",
        "text": "Počas alkoholového kvasenia vzniká alkohol, CO₂ a aromatické látky. Druh kvasiniek a podmienky kvasenia ovplyvňujú, ktoré aromatické zlúčeniny sa uvoľnia; napríklad tioly Sauvignonu vznikajú prevažne z prekurzorov pri kvasení. Regulácia teploty a voľba nádoby sú nástroje na ovplyvnenie procesu, nie záruka konkrétnej vône.",
        "refs": [
          "champ",
          "fruit"
        ]
      },
      {
        "title": "5.4 Malolaktická premena (MLF)",
        "text": "Mliečne baktérie premieňajú kyselinu jablčnú na kyselinu mliečnu a CO₂. Výsledkom môže byť mäkšie pôsobenie kyslosti; diacetyl môže priniesť maslový prejav. MLF nie je to isté ako alkoholové kvasenie a nie je povinná. Nežiaduci priebeh až vo fľaši môže spôsobovať zákal, sediment alebo CO₂.",
        "refs": [
          "mlf",
          "fault",
          "champ"
        ],
        "visual": "mlf",
        "example": "Svieži aromatický štýl môže MLF obmedziť, plnší štýl Chardonnay ju môže využiť. Maslový tón sám nepreukazuje použitie duba."
      },
      {
        "title": "5.5 Nerez, dub, veľkosť a vypálenie suda",
        "text": "Nerezová nádoba nepridáva arómy dreva. Dubový sud môže uvoľňovať aromatické látky; výraz závisí od dreva, vypálenia, veku suda a kontaktu s vínom. Nový sud má spravidla väčší aromatický účinok než opakovane použitý. Dubové látky a látky vznikajúce pri MLF sú odlišné.",
        "refs": [
          "ucd",
          "fault",
          "chard"
        ],
        "visual": "vessels"
      },
      {
        "title": "5.6 Kaly, sur lie a bâtonnage",
        "text": "Kaly po kvasení obsahujú najmä kvasinky a ďalšie pevné látky. Uvoľňovaním zložiek z kvasinkových buniek môže dochádzať k zmenám textúry a integrácii aróm. Sur lie označuje kontakt s kalmi; bâtonnage ich premiešavanie. Ide o rozhodnutie s výhodami aj rizikami, vrátane nežiaducich sírnych tónov pri nevhodných podmienkach.",
        "refs": [
          "lees"
        ],
        "visual": "lees"
      },
      {
        "title": "5.7 Kyslík a oxid siričitý",
        "text": "Kyslík môže byť pri niektorých krokoch užitočný, no nadmerná oxidácia môže poškodzovať svieže biele víno. SO₂ má ochranné účinky proti oxidácii a mikroorganizmom. Jeho účinnosť závisí od formy, v ktorej sa vo víne nachádza, a od pH. Pri ochutnávke nie je možné spoľahlivo určiť koncentráciu SO₂ iba podľa vône.",
        "refs": [
          "so2",
          "acid"
        ]
      },
      {
        "title": "5.8 Stabilizácia, čírenie a filtrácia",
        "text": "Po kvasení sa vinár rozhoduje, ako upraviť čírosť a stabilitu. V chlade môžu vypadávať kryštály vínneho kameňa, najmä hydrogénvínanu draselného. Kryštály nie sú automaticky príznakom mikrobiálneho kazenia. Odlišuj sediment, zákal a senzorickú chybu. Pri nedostatočnej mikrobiálnej stabilite môžu vznikať aj nežiaduce zmeny vo fľaši.",
        "refs": [
          "cold",
          "mlf"
        ]
      },
      {
        "title": "5.9 Sladké štýly – rôzne spôsoby koncentrácie",
        "text": "V zákonom stanovených kategóriách sa môžu vyberať prezreté alebo botrytické bobule. Pri ľadovom víne sa lisuje zamrznuté hrozno, takže časť vody ostáva ako ľad. Pri slamovom sa hrozno suší a voda sa stráca odparovaním. Samotná koncentrácia muštu ešte nehovorí presný zvyškový cukor vo fľaši.",
        "refs": [
          "sklaw",
          "czlaw"
        ],
        "visual": "sweetmethods"
      },
      {
        "title": "5.10 Tradičná metóda šumivého vína",
        "text": "Najprv vznikne základné víno. Pri Champagne sa po zostavení zmesi pridajú kvasinky a cukor pre druhé kvasenie vo fľaši. CO₂ zostáva zachytený, víno zreje na kaloch. Kaly sa sústredia k hrdlu, odstránia a dosage upraví finálny štýl pred uzavretím.",
        "refs": [
          "champ2",
          "dosage",
          "lees"
        ],
        "visual": "sparkling"
      },
      {
        "title": "5.11 Tanková metóda – Martinotti/Charmat",
        "text": "Pri Prosecco DOC môže druhé kvasenie prebiehať v tlakovej nádobe. Takýto postup je spojený s ovocným a kvetinovým štýlom. Hlavná odroda je Glera, nie názov Prosecco. V rámci DOC môžu byť povolené aj ďalšie odrody v obmedzenom podiele.",
        "refs": [
          "prosecco"
        ],
        "visual": "tank"
      }
    ]
  },
  {
    "title": "Geografia bielych vín",
    "goal": "Spájať významné geografické názvy s odrodou a štýlom; rozlišovať pravidlá apelácie a typickosť.",
    "summary": "Región nie je odroda ani garantovaná chuť. Pri apelácii študuj konkrétnu špecifikáciu.",
    "sections": [
      {
        "title": "6.1 Burgundsko: Chardonnay a hierarchia pôvodu",
        "text": "V Burgundsku rozlišuj regionálne, obecné a užšie pôvodové označenia vrátane Premier Cru a Grand Cru. Chablis je severná časť Burgundska s odlišným miestnym prejavom Chardonnay; Petit Chablis, Chablis, Chablis Premier Cru a Chablis Grand Cru označujú vymedzené produkčné zóny. Nejde o stupnicu obsahu cukru: Chablis je suché biele víno.",
        "refs": [
          "burg",
          "chablis",
          "chard"
        ],
        "visual": "chablis"
      },
      {
        "title": "6.2 Loira: dve dôležité odrody",
        "text": "Sancerre blanc sa spája so Sauvignonom Blanc; región vytvára rozdielne prejavy podľa miestnych polôh. Vouvray je z Chenin Blanc, môže byť aj šumivé. Pri čítaní etikety je preto nutné rozlišovať pôvod, odrodu a konkrétny štýl. Názov Chenin Blanc sa používa aj v Južnej Afrike.",
        "refs": [
          "sancerre",
          "vouvray",
          "chenin"
        ]
      },
      {
        "title": "6.3 Alsasko a severná Rhôna",
        "text": "Alsasko zahŕňa rôzne biele odrody vrátane Rieslingu, Pinot Gris, Gewürztramineru a Muškátu. Špecifikácia rozlišuje aj sviežejšie suché a plnšie ovocné štýly. Condrieu v severnej Rhône je apelácia založená na Viognieri: typické sú zrelé kôstkové ovocie a plnosť, zvyčajne je suché.",
        "refs": [
          "alsace",
          "alsacelaw",
          "condrieu"
        ]
      },
      {
        "title": "6.4 Nemecko – Riesling a Silvaner",
        "text": "Mosel, Rheingau a Pfalz patria medzi významné oblasti Rieslingu. Jeho rozsah je od suchých cez sladké až po šumivé vína. Kyslosť pomáha vyvažovať zvyškový cukor. Silvaner je dôležitý napríklad vo Frankách, často má jemnejší bylinný charakter. Názov Kabinett pri nemeckom víne nie je synonymum sladkého vína.",
        "refs": [
          "ries",
          "sil"
        ]
      },
      {
        "title": "6.5 Rakúsko a severné Taliansko",
        "text": "Weinviertel DAC je spojené s Grüner Veltlinerom a sviežim a korenistým profilom. Pri Pinot Grigio na etikete ide o synonymum Pinot Gris, nie o samostatnú odrodu. Pri konkrétnom talianskom pôvode si over pravidlá DOC alebo DOCG, nevyvodzuj ich z názvu odrody.",
        "refs": [
          "velt",
          "cz",
          "wset"
        ]
      },
      {
        "title": "6.6 Španielsko a Portugalsko",
        "text": "Rías Baixas na atlantickom pobreží je silne späté s Albariñom. Víno označené Rías Baixas Albariño musí byť z tejto odrody, no existujú aj regionálne zmesi. V portugalskom Vinho Verde sa Alvarinho pestuje predovšetkým v Monção e Melgaço; Vinho Verde nemusí byť ľahké ani perlivé. Rueda je spätá s Verdejom, sviežim ovocným a bylinným prejavom.",
        "refs": [
          "alba",
          "alvarinho",
          "verdejo"
        ]
      },
      {
        "title": "6.7 Česko – Morava a Čechy",
        "text": "Česká republika má dve vinohradnícke oblasti. Morava sa delí na Mikulovskú, Znojemskú, Slovácku a Velkopavlovickú podoblasť. Čechy na Mělnickú a Litoměřickú. V praxi si všímaj aj konkrétnu obec a viničnú trať. Hibernal patrí medzi pestované odrody so zvýšenou odolnosťou, Pálava má moravský šľachtiteľský pôvod.",
        "refs": [
          "czregions",
          "czlaw",
          "hib",
          "cz"
        ],
        "visual": "moravia"
      },
      {
        "title": "6.8 Slovensko a Tokaj",
        "text": "Slovensko má vlastné odrody, napríklad Devín, popri stredoeurópskych a medzinárodných. Tokaj je vinohradnícky región, v ktorom sa stretávame najmä s Furmintom, Lipovinou (Hárslevelű) a Muškátom žltým. Existujú suché aj sladké tokajské štýly, takže z názvu Tokaj neodvodzuj automaticky sladkosť. Pri výberových vínach platia príslušné miestne pravidlá.",
        "refs": [
          "sk",
          "tokaj",
          "sklaw"
        ]
      },
      {
        "title": "6.9 Nový svet",
        "text": "Marlborough na Novom Zélande je významná oblasť Sauvignonu Blanc; aj v nej existujú rôzne podzóny a výrobné štýly. Austrálsky Hunter Valley je klasickým príkladom Sémillonu, ktorý môže byť mladý ľahký a citrusový a postupne nadobúdať toastový prejav aj bez predpokladu nového duba. Chenin Blanc je významnou súčasťou juhoafrického vinárstva.",
        "refs": [
          "nz",
          "hunter",
          "chenin"
        ]
      }
    ]
  },
  {
    "title": "Etikety, apelácie a právne pojmy",
    "goal": "Rozlíšiť informáciu o pôvode, zrelosti hrozna, cukre a povinné údaje.",
    "summary": "Neskorý zber neznamená sladké. Česko a Slovensko majú odlišné hranice vyšších prívlastkov.",
    "sections": [
      {
        "title": "7.1 Ako postupovať pri etikete",
        "text": "Najprv identifikuj, či veľký názov označuje odrodu, vinárstvo alebo geografický pôvod. Potom hľadaj ročník, alkohol, kategóriu sladkosti a objem fľaše. Informácie o sude, kaloch a analýze často nájdeš až na zadnej etikete alebo technickom liste. Keď údaj chýba, nepovažuj odhad za istotu.",
        "refs": [
          "eu",
          "czlaw"
        ],
        "visual": "label"
      },
      {
        "title": "7.2 CHOP a CHZO",
        "text": "Chránené označenie pôvodu (CHOP/PDO, napr. francúzske AOP) spája víno s vymedzeným miestom a pravidlami výroby. Chránené zemepisné označenie (CHZO/PGI, napr. IGP) je iná kategória geografickej ochrany. Národné názvy ako AOC, DOC, DOCG alebo DAC vyjadrujú konkrétne systémy; neporovnávaj ich ako univerzálne známky kvality.",
        "refs": [
          "czlaw",
          "burg"
        ]
      },
      {
        "title": "7.3 Prívlastky – porovnanie ČR a SR",
        "text": "°NM vyjadruje cukornatosť muštu, nie gramy zvyškového cukru v hotovom víne. České minimá: kabinetní 19, pozdní sběr 21, výběr z hroznů 24, výběr z bobulí 27, výběr z cibéb 32 °NM. Slovenské minimá: kabinetné 19, neskorý zber 21, výber z hrozna 23, bobuľový výber 26, hrozienkový a cibébový výber 28 °NM. Prívlastky vyžadujú aj ďalšie zákonné podmienky; samotná cukornatosť nestačí.",
        "refs": [
          "czlaw",
          "czinspect",
          "sklaw"
        ],
        "visual": "pradikat",
        "example": "Slovenský výber z hrozna a český výběr z hroznů nemajú rovnaké minimum. Suchý neskorý zber nie je protirečenie."
      },
      {
        "title": "7.4 Ľadové a slamové víno",
        "text": "ČR aj SR pri ľadovom víne vyžadujú zber pri −7 °C alebo nižšej teplote a mušt s minimálne 27 °NM. Pri slamovom je základom sušenie hrozna a koncentrácia muštu. Česká úprava povoľuje aj skoršie lisovanie po dvoch mesiacoch, ak mušt dosahuje aspoň 32 °NM. Neprenášaj tieto konkrétne minimá automaticky na iné krajiny.",
        "refs": [
          "czlaw",
          "sklaw",
          "czinspect"
        ]
      },
      {
        "title": "7.5 Čo znamenajú názvy na fľaši",
        "text": "Trocken, dry, sec a secco sa používajú pre suché tiché vína; pri šumivých má sec inú hranicu. Sur lie poukazuje na kontakt s kalmi. Cuvée môže byť zmes, v Champagne sa tým slovom označuje aj konkrétna lisovacia frakcia. Reserva či Réserve treba čítať v kontexte konkrétnej krajiny a apelácie, nie ako všeobecnú garanciu použitia suda.",
        "refs": [
          "eu",
          "lees",
          "champ"
        ]
      },
      {
        "title": "7.6 Novšie etikety v EÚ",
        "text": "Od 8. decembra 2023 sa na vína, na ktoré sa nové pravidlá vzťahujú, uplatňuje povinnosť informovať o zložení a výživových hodnotách. Časť informácií môže byť dostupná elektronicky, napríklad cez QR kód. Pri starších vínach môžu platiť prechodné podmienky. Ak hľadáš presný zvyškový cukor alebo titračnú kyslosť, skús technický list; nie každý analytický údaj musí byť na prednej etikete.",
        "refs": [
          "label",
          "eu"
        ]
      }
    ]
  },
  {
    "title": "Systematická degustácia a chyby vína",
    "goal": "Naučiť sa samostatne opísať vzhľad, vôňu, chuť a vlastný záver, s rozlíšením kvality a preferencie.",
    "summary": "Opisuj pozorované vnemy, nie predpokladanú odrodu. V denníku maj päť intenzít a osobitné hodnotenie.",
    "sections": [
      {
        "title": "8.1 Príprava degustácie",
        "text": "Priprav si čistý pohár, neutrálne prostredie a biely podklad. Ak porovnávaš vzorky, snaž sa o podobnú teplotu, množstvo a typ pohára. Sleduj vzhľad, arómu a chuť oddelene. Pri tréningu stačí malé množstvo; vzorky môžeš vypľúvať a nemusíš ich konzumovať. Senzorické porovnávanie je možné aj s nealkoholickými vzorkami aróm.",
        "refs": [
          "ucdsens",
          "ucdtaste",
          "sensory"
        ]
      },
      {
        "title": "8.2 Vzhľad",
        "text": "Na svetlom pozadí nakloň pohár a pozoruj odtieň a intenzitu farby. Biele víno môže byť veľmi bledé až zlaté či jantárové. Farba sa mení s výrobou a zrením; sama o sebe nepreukazuje kvalitu. Zákal si zapíš ako pozorovanie, bez automatického záveru, že ide o chybu.",
        "refs": [
          "sat",
          "cold",
          "fault"
        ],
        "visual": "colors"
      },
      {
        "title": "8.3 Vôňa: postup od rodiny k detailu",
        "text": "Najprv urči, či je vôňa čistá a aká je jej intenzita. Potom rozlišuj širšie skupiny, napríklad citrusy, jadrové a kôstkové ovocie, kvety, bylinky, drevo. Až následne hľadaj konkrétne slová. Ak cítiš citrus, ale nevieš rozhodnúť medzi limetkou a citrónom, zapíš citrus. Tréning zmyslov je založený na porovnávaní a referenčných vôňach.",
        "refs": [
          "ucdtaste",
          "aroma",
          "sensory"
        ],
        "visual": "aromas"
      },
      {
        "title": "8.4 Pôvod aróm a terminologická konvencia",
        "text": "Odrodové aromatické látky a produkty kvasenia vytvárajú prejav mladého vína. Ďalšie arómy vznikajú pri postupoch, ako je MLF, drevo a kaly, alebo v priebehu zrenia. V enológii a degustačnej terminológii sa hranice primárnych, sekundárnych a terciárnych aróm môžu používať rôzne; preto je užitočné uvádzať konkrétny pôvod namiesto mechanického zaradenia každého ovocného tónu.",
        "refs": [
          "aroma",
          "ucd",
          "lees"
        ]
      },
      {
        "title": "8.5 Chuť: päť stupníc VINO",
        "text": "Sladkosť, kyslosť, telo, intenzita vône a vnímaný alkohol hodnotíš od 1 (nízke) po 5 (vysoké). Intenzita vône patrí k čuchu, ale je súčasťou profilu. Tieto stupnice sú vlastná pomôcka VINO, nie oficiálny formulár WSET. Samostatne zaznamenaj dochuť, komplexnosť a preferenciu slovami a celkovým hodnotením.",
        "refs": [
          "sat",
          "sensory"
        ],
        "visual": "ratings"
      },
      {
        "title": "8.6 Zmyslová kvalita a osobný vkus",
        "text": "Z hodnotenia výraznej kyslosti nemožno odvodiť nízku alebo vysokú kvalitu. Posúď, či je víno harmonické, aké pestré sú jeho vnemy a ako pôsobí v dochuti. Nakoniec si zaznač, či ti chutí. V slepej degustácii vytvor najprv opis a až potom hypotézu o odrode či regióne.",
        "refs": [
          "ucdtaste",
          "sat"
        ]
      },
      {
        "title": "8.7 Korková vada, oxidácia, redukcia",
        "text": "TCA môže vyvolať zatuchnutý prejav alebo tlmiť ovocnosť. Nadmerná oxidácia môže prinášať hnednutie a nežiaduci vývoj arómy, zatiaľ čo pri zámerne oxidačných štýloch je iný aromatický prejav súčasťou výroby. Sírne zlúčeniny môžu pripomínať skazené vajcia či cibuľu, no nie každá zlúčenina síry je chybou. Senzorický vnem je indícia, nie laboratórna diagnóza.",
        "refs": [
          "fault",
          "fruit"
        ]
      },
      {
        "title": "8.8 Cvičenie bez potreby vypiť pohár",
        "text": "Priprav si citrónovú kôru, kúsky jablka, broskyne, čerstvé bylinky a vanilku. Privoňaj naslepo a zapisuj širšiu skupinu aj konkrétny tip. Potom porovnaj vlastný opis s reálnou surovinou. Pri vínach môžeš testovať svoju hypotézu porovnaním technického listu až po zaznamenaní vnemov.",
        "refs": [
          "ucdtaste",
          "ucdsens"
        ],
        "example": "Cieľ nie je uhádnuť odrodu za každú cenu, ale vytvoriť opakovateľný, zrozumiteľný opis."
      }
    ]
  },
  {
    "title": "Servis a jedlo",
    "goal": "Vedieť vysvetliť výber teploty, pohára a párovania podľa vlastností vína a jedla.",
    "summary": "Teplota a jedlo menia vnímanie. Odporúčania sú východiská, nie povinné pravidlá.",
    "sections": [
      {
        "title": "9.1 Teplota podávania",
        "text": "Začni orientačne pri 8–10 °C pre ľahké svieže biele, približne 10–13 °C pre plnšie a komplexnejšie biele, šumivé často chladnejšie. Vyskúšaj, ako sa vzorka mení pri postupnom oteplení. Chlad môže potláčať arómy; príliš teplé víno môže pôsobiť menej sviežo. Konkrétne odporúčanie závisí od štýlu a preferencie.",
        "refs": [
          "serve",
          "decant"
        ],
        "visual": "temperature"
      },
      {
        "title": "9.2 Pohár, otvorenie a dekantovanie",
        "text": "Používaj čistý pohár, v ktorom zostane priestor na zakrúženie. Dekantovanie nie je povinný rituál pre každé víno: pri krehkom staršom bielom môže byť dlhý kontakt so vzduchom nevýhodný. Ak skúšaš efekt vzduchu, porovnaj malú vzorku hneď a po krátkom čase v pohári.",
        "refs": [
          "decant",
          "ucdsens"
        ]
      },
      {
        "title": "9.3 Párovanie cez kyslosť a tuk",
        "text": "Pri mastných a olejnatých jedlách môže svieža kyslosť pôsobiť ako kontrast k ich textúre. Pri výbere posudzuj najmä prípravu jedla a omáčku, nielen názov hlavnej suroviny. Výrazné korenie či sladká omáčka môžu posunúť vhodný štýl.",
        "refs": [
          "food"
        ],
        "example": "Príklad: jemne pripravená ryba a ryba so smotanovou omáčkou nemusia vyžadovať rovnaké víno."
      },
      {
        "title": "9.4 Sladké a pikantné pokrmy",
        "text": "Sladkosť jedla môže potlačiť vnímanie sladkosti vína, preto pri dezertoch býva užitočné voliť dostatočne sladký štýl. Pri čili môže trochu zvyškového cukru pomôcť zmierniť dojem pálivosti; výrazný alkohol ju môže zhoršiť. Záleží na celej kombinácii a osobnej tolerancii.",
        "refs": [
          "food",
          "spice"
        ]
      },
      {
        "title": "9.5 Praktický prístup v reštaurácii",
        "text": "Najprv si ujasni, či chceš svieže alebo plné víno, suché či so zvyškovým cukrom a jemné alebo aromatické. Opýtaj sa na odrodu, pôvod a dozrievanie, ak chýbajú na lístku. Odporúčanie ber ako hypotézu; po ochutnaní ho porovnaj s vlastným profilom.",
        "refs": [
          "wset",
          "sensory"
        ]
      }
    ]
  },
  {
    "title": "Zrenie, skladovanie a ďalšie štúdium",
    "goal": "Pochopiť časový vývoj vína a čo možno predpovedať pri kúpe či skladovaní.",
    "summary": "Nie každé víno sa zlepšuje zrením. Ročník nie je dátum spotreby; skladovanie má zásadný vplyv.",
    "sections": [
      {
        "title": "10.1 Vývoj vo fľaši",
        "text": "Po nafľašovaní chemické procesy pokračujú. Ovocné arómy sa môžu meniť a objavovať sa zrelšie tóny. Niektoré kvalitné Rieslingy získavajú s časom petrolejový prejav; typický Hunter Valley Sémillon môže nadobudnúť toastové či citrónovo-krémové tóny. Čas sám o sebe nie je zárukou zlepšenia.",
        "refs": [
          "age",
          "ries",
          "hunter"
        ],
        "visual": "ageing"
      },
      {
        "title": "10.2 Potenciál zrenia",
        "text": "Nehodnoť potenciál iba podľa ceny, alkoholu alebo odrody. Dôležité sú koncentrácia, štruktúra, výroba, konkrétny ročník a skladovanie. Niektoré svieže vína sú určené na skoré otvorenie, iné sa vyvíjajú dlhšie. Ak je zrenie cieľom, hľadaj odporúčania pre konkrétnu fľašu od výrobcu alebo kvalifikovaného predajcu.",
        "refs": [
          "age",
          "decant"
        ]
      },
      {
        "title": "10.3 Podmienky skladovania",
        "text": "Dlhodobému skladovaniu prospieva stabilná chladnejšia teplota bez prudkých výkyvov a ochrana pred priamym svetlom. Približne 10–15 °C je orientačné východisko pre vínnu pivnicu, nie jediná prípustná teplota. Pri uzáveroch posudzuj aj typ korku alebo skrutkovacieho uzáveru. Vysoká cena nepomôže, ak fľaša strávi dlhý čas v horúcom prostredí.",
        "refs": [
          "serve",
          "age"
        ]
      },
      {
        "title": "10.4 Otvorená fľaša",
        "text": "Po otvorení je užitočné fľašu uzavrieť, uchovávať v chlade a minimalizovať zbytočný kontakt so vzduchom. Ochranný plyn či vhodný uzáver môžu spomaliť zmenu. Presný počet dní, počas ktorých víno ostane v dobrej kondícii, závisí od štýlu, teploty a množstva vzduchu nad hladinou.",
        "refs": [
          "open",
          "so2"
        ]
      },
      {
        "title": "10.5 Ako získať spoľahlivú predikciu",
        "text": "Najvyššiu hodnotu má technický list konkrétnej šarže alebo ročníka: odroda, pôvod, zvyškový cukor, kyslosť, alkohol a technológia. Z nich tvor hypotézu. VINO pracuje s typickými profilmi, nie s databázou nameraných fliaš. Pri hodnotení si najprv zaznamenaj skutočné vnemy a až potom porovnaj odhad.",
        "refs": [
          "acid",
          "wset",
          "ucdtaste"
        ]
      },
      {
        "title": "10.6 Ako sa ďalej vzdelávať",
        "text": "Ak chceš rozvíjať systematické znalosti, môžeš použiť verejné osnovy WSET a odborné materiály AWRI, UC Davis, OIV a regionálne autority. V tejto aplikácii sú texty pôvodné slovenské vysvetlenia s odkazmi, nie oficiálny kurz ani autorizovaný výklad WSET. Pri právnych témach si vždy pozri aktuálne znenie predpisu.",
        "refs": [
          "wset",
          "ucdtaste",
          "oiv"
        ]
      }
    ]
  }
];
const ATLAS_STUDY = {
  "chardonnay": {
    "text": "Široký rozsah od sviežich citrusových až po zrelšie, plnšie vína. V Burgundsku sa štýly menia podľa apelácie a výroby. Dub môže pridávať drevité tóny; MLF a kaly môžu meniť textúru.",
    "refs": [
      "chard",
      "chablis",
      "lees"
    ],
    "regions": "Chablis, Burgundsko"
  },
  "sauvignon": {
    "text": "Výrazné ovocné aj bylinné tóny. Egreš, grapefruit a marakuja sú časté najmä v Novom Zélande. Tioly a metoxypyrazíny pomáhajú vysvetliť odlišný aromatický charakter; prejav nie je vždy rovnaký.",
    "refs": [
      "nz",
      "fruit",
      "ucd"
    ],
    "regions": "Marlborough, Sancerre"
  },
  "riesling": {
    "text": "Typicky živá kyslosť, jablko a broskyňa. Rozsah od suchých až po ušľachtilo sladké a šumivé vína. Pri niektorých vyzretých exemplároch sa vyvíja petrolejový tón.",
    "refs": [
      "ries"
    ],
    "regions": "Mosel, Rheingau, Pfalz"
  },
  "gris": {
    "text": "Rulandské sivé má ružovkasté šupky a rôzne štýly. V Alsasku býva často bohatšie a plnšie. Pinot Grigio je synonymum, preto neznamená automaticky inú odrodu.",
    "refs": [
      "cz",
      "alsacelaw"
    ],
    "regions": "Alsasko, Česko"
  },
  "blanc": {
    "text": "Jemnejší ovocný charakter, svieže a často suché vína. V Nemecku označované ako Weißburgunder.",
    "refs": [
      "ger",
      "cz"
    ],
    "regions": "Nemecko, Česko"
  },
  "veltlin": {
    "text": "Svieži až plnší štýl. Biele korenie je charakteristická indícia predovšetkým pri Weinviertel DAC; nie každý Veltlín musí mať rovnakú intenzitu korenistosti.",
    "refs": [
      "velt",
      "cz"
    ],
    "regions": "Weinviertel, Česko"
  },
  "tramin": {
    "text": "Výrazne voňavý prejav, často kvetinový a korenistý. Terpény sú dôležité aromatické látky; v Alsasku často vznikajú bohaté štýly.",
    "refs": [
      "flower",
      "alsacelaw",
      "cz"
    ],
    "regions": "Alsasko, Česko"
  },
  "palava": {
    "text": "Moravské šľachtenie, kríženec Tramínu červeného a Müller Thurgau. Aromatický charakter blízky Tramínu, nie automaticky sladké víno.",
    "refs": [
      "cz"
    ],
    "regions": "Morava"
  },
  "vlas": {
    "text": "Stredoeurópska odroda odlišná od Rizlingu rýnskeho. Svieži prejav a často pevná kyslosť; na Slovensku existujú aj koncentrované prívlastkové štýly.",
    "refs": [
      "sk",
      "cz"
    ],
    "regions": "Slovensko, Morava"
  },
  "muller": {
    "text": "Skoršie dozrievanie, často ľahšie víno s jemne muškátovým prejavom. Kríženec Rieslingu a Madeleine Royale, vyšľachtený v Nemecku.",
    "refs": [
      "muller",
      "sk"
    ],
    "regions": "Nemecko, Slovensko"
  },
  "furmint": {
    "text": "Významná tokajská odroda; stretneš ju v suchých vínach aj v tokajských výberových štýloch. Pri výbere sleduj kategóriu sladkosti, nie iba názov Furmint.",
    "refs": [
      "tokaj",
      "sk"
    ],
    "regions": "Tokaj"
  },
  "muscat": {
    "text": "Skupina odrôd s výraznou hroznovou a kvetinovou arómou, ku ktorej prispievajú terpény. Muškátové vína nemusia byť sladké.",
    "refs": [
      "flower",
      "alsace"
    ],
    "regions": "Alsasko"
  },
  "chenin": {
    "text": "Veľmi široké možnosti výroby: od suchých po sladké aj šumivé. Vouvray vo Francúzsku je založené na Chenine; v Južnej Afrike sa používa aj meno Steen.",
    "refs": [
      "vouvray",
      "chenin"
    ],
    "regions": "Vouvray, Južná Afrika"
  },
  "viognier": {
    "text": "Zrelá broskyňa a marhuľa, často plnší a výrazný aromatický štýl. Condrieu je významným príkladom vín z Viognieru, prevažne suchých.",
    "refs": [
      "condrieu"
    ],
    "regions": "Condrieu"
  },
  "albarino": {
    "text": "Výrazná sviežosť, citrusové, kvetinové a ovocné tóny. Rías Baixas a Alvarinho z portugalského Monção e Melgaço ponúkajú rôzne prejavy tej istej odrody.",
    "refs": [
      "alba",
      "albagr",
      "alvarinho"
    ],
    "regions": "Rías Baixas, Monção e Melgaço"
  },
  "verdejo": {
    "text": "Výrazná odroda Ruedy s bylinnými a ovocnými tónmi a sviežou kyslosťou. V miestnych podmienkach hrá úlohu nadmorská výška a rozdiel dennej a nočnej teploty.",
    "refs": [
      "verdejo"
    ],
    "regions": "Rueda"
  },
  "semillon": {
    "text": "Hunter Valley je známy mladým ľahším Sémillonom zo skoršieho zberu, ktorý môže zrením rozvinúť citrónové a toastové tóny.",
    "refs": [
      "hunter"
    ],
    "regions": "Hunter Valley"
  },
  "devin": {
    "text": "Slovenský kríženec Tramínu červeného a Veltlínskeho červenobieleho. Korenistý až muškátový prejav; vznikajú suché aj prírodne sladké štýly.",
    "refs": [
      "sk"
    ],
    "regions": "Slovensko"
  },
  "hibernal": {
    "text": "Odroda s významným zastúpením medzi odolnejšími odrodami v ČR. Presný senzorický prejav závisí od vína; atlas ho nefixuje na jedinú arómu.",
    "refs": [
      "hib"
    ],
    "regions": "Česko"
  },
  "silvan": {
    "text": "Jemnejšia vôňa s bylinnými alebo egrešovými tónmi. Významný nemecký región je Franken. Genetické analýzy uvádzajú Traminer a Österreichisch Weiß ako rodičov.",
    "refs": [
      "sil"
    ],
    "regions": "Franken"
  }
};
const STUDY_QUIZ = [
  [
    "Čo je mušt?",
    "Hroznová šťava pred dokončeným kvasením",
    "Hotové fortifikované víno",
    "Len šumivé víno",
    0,
    "Mušt je surovina na kvasenie.",
    0,
    "oiv"
  ],
  [
    "Čo vzniká pri alkoholovom kvasení?",
    "Iba voda",
    "Etanol a CO₂",
    "Iba kyselina vínna",
    1,
    "Kvasinky využívajú cukry.",
    0,
    "champ"
  ],
  [
    "Môže biele víno vzniknúť z modrého hrozna?",
    "Nie",
    "Len pridaním farbiva",
    "Áno, pri oddelení svetlého muštu od šupiek",
    2,
    "Rozhoduje najmä kontakt so šupkami.",
    0,
    "solids"
  ],
  [
    "Aký pretlak má perlivé víno podľa EÚ pri 20 °C?",
    "1–2,5 bar",
    "Vždy 6 bar",
    "Presne 0 bar",
    0,
    "Ide o kategóriu podľa pretlaku.",
    0,
    "pressure"
  ],
  [
    "Víno má 8 g/l cukru a 6 g/l kyselín. Môže byť suché?",
    "Iba ak je šumivé",
    "Áno",
    "Nie, nad 4 g/l nikdy",
    1,
    "8 − 6 = 2 g/l; spĺňa výnimku.",
    0,
    "eu"
  ],
  [
    "Je Extra Dry pri šumivom suchšie než Brut?",
    "Áno",
    "Majú vždy rovnaký cukor",
    "Nie",
    2,
    "Extra Dry má rozsah 12–17 g/l.",
    0,
    "dosage"
  ],
  [
    "Čo opisuje pH?",
    "Aktivitu vodíkových iónov",
    "Objemový alkohol",
    "Zvyškový cukor",
    0,
    "pH je logaritmická veličina.",
    1,
    "acid"
  ],
  [
    "Môžu mať dve vína rovnakú TA a odlišné pH?",
    "Len pri šumivých",
    "Áno",
    "Nie",
    1,
    "Závisí od disociácie a pufrov.",
    1,
    "acid"
  ],
  [
    "Ktorá látka môže prispievať ku kvetinovej aróme Muškátu?",
    "Oxid uhličitý",
    "Chlorid sodný",
    "Linalool",
    2,
    "Linalool patrí medzi terpény.",
    1,
    "flower"
  ],
  [
    "Ktorá skupina zlúčenín sa spája s marakujou v Sauvignone?",
    "Prchavé tioly",
    "Vínny kameň",
    "Etanol výhradne",
    0,
    "Niektoré tioly majú silný ovocný prejav.",
    1,
    "fruit"
  ],
  [
    "Čo je telo vína?",
    "Hodnota pH",
    "Vnímaná plnosť a textúra",
    "Objem fľaše",
    1,
    "Telo je senzorický dojem.",
    1,
    "sensory"
  ],
  [
    "Môže mať víno výraznú vôňu a malú komplexnosť?",
    "Nie",
    "Len ak je sladké",
    "Áno",
    2,
    "Sila a rozmanitosť sú odlišné.",
    1,
    "ucdtaste"
  ],
  [
    "Chablis sa vyrába z ktorej odrody?",
    "Chardonnay",
    "Sauvignon",
    "Riesling",
    0,
    "Je to pôvodové označenie Chardonnay.",
    2,
    "chablis"
  ],
  [
    "Pinot Grigio a Pinot Gris sú…",
    "Odrody bez vzťahu",
    "Synonymá jednej odrody",
    "Dva rozdielne regióny",
    1,
    "Názov môže naznačovať štýl, nie inú genetiku.",
    2,
    "cz"
  ],
  [
    "Rodičia Müller-Thurgau?",
    "Riesling a Silvaner",
    "Chardonnay a Sauvignon",
    "Riesling a Madeleine Royale",
    2,
    "Geneticky potvrdené rodičovstvo.",
    2,
    "muller"
  ],
  [
    "Pálava je kríženec…",
    "Tramínu a Müller Thurgau",
    "Rieslingu a Chardonnay",
    "Furmintu a Devínu",
    0,
    "Vznikla na Morave.",
    2,
    "cz"
  ],
  [
    "Devín vznikol z…",
    "Sauvignonu a Rieslingu",
    "Tramínu a Veltlínskeho červenobieleho",
    "Pálavy a Furmintu",
    1,
    "Slovenské šľachtenie.",
    2,
    "sk"
  ],
  [
    "Čo je typické pre Riesling?",
    "Vždy sladký",
    "Vždy nízka kyslosť",
    "Živá kyslosť a mnoho štýlov",
    2,
    "Rozsah je od suchého po sladké.",
    2,
    "ries"
  ],
  [
    "Čo je veraison?",
    "Začiatok dozrievania bobúľ",
    "Lisovanie",
    "Plnenie fliaš",
    0,
    "Bobule mäknú a začína sa intenzívne hromadenie cukru.",
    3,
    "vine"
  ],
  [
    "Čo zahŕňa terroir?",
    "Iba odrodu",
    "Miesto a súvisiace pestovateľské postupy",
    "Iba horninu",
    1,
    "OIV chápe terroir širšie.",
    3,
    "terroir"
  ],
  [
    "Ročník vyjadruje…",
    "Dlhodobú klímu",
    "Rok otvorenia",
    "Konkrétny rok zberu",
    2,
    "Ročník a klíma sú rôzne informácie.",
    3,
    "eu"
  ],
  [
    "Je Botrytis vždy žiaduca?",
    "Nie",
    "Áno",
    "Len pri suchom víne",
    0,
    "Môže poškodzovať hrozno aj vytvoriť vhodné bobule pre výberové víno.",
    3,
    "botrytis"
  ],
  [
    "Prečo môže byť Hunter Valley Sémillon ľahký napriek teplej klíme?",
    "Je to šumivé víno",
    "Vplyv skorého zberu",
    "Vždy sa riedi vodou",
    1,
    "Zber ovplyvňuje alkoholový potenciál.",
    3,
    "hunter"
  ],
  [
    "Čo je flotácia?",
    "Druhé kvasenie vo fľaši",
    "Sušenie hrozna",
    "Oddeľovanie pevných častíc pomocou bublín",
    2,
    "Používa sa pri čírení muštu.",
    4,
    "flotation"
  ],
  [
    "MLF mení kyselinu…",
    "Jablčnú na mliečnu",
    "Vínnu na alkohol",
    "Mliečnu na cukor",
    0,
    "Proces vykonávajú baktérie.",
    4,
    "mlf"
  ],
  [
    "Ktorá zlúčenina môže súvisieť s maslovým tónom?",
    "Vínny kameň",
    "Diacetyl",
    "CO₂",
    1,
    "Diacetyl môže vzniknúť pri MLF.",
    4,
    "fault"
  ],
  [
    "Sur lie znamená…",
    "Pridávanie kyseliny",
    "Druh hrozna",
    "Kontakt s kalmi",
    2,
    "Kaly môžu ovplyvniť textúru.",
    4,
    "lees"
  ],
  [
    "Bâtonnage je…",
    "Premiešavanie kalov",
    "Lisovanie celých strapcov",
    "Zber hrozna",
    0,
    "Súvisí s prácou s kalmi.",
    4,
    "lees"
  ],
  [
    "SO₂ slúži najmä na…",
    "Vytvorenie farby hrozna",
    "Ochranu pred oxidáciou a mikroorganizmami",
    "Zvýšenie cukru",
    1,
    "Účinnosť závisí aj od pH.",
    4,
    "so2"
  ],
  [
    "Kryštály vínneho kameňa…",
    "Vždy znamenajú infekciu",
    "Sú pridaný cukor",
    "Môžu vzniknúť zrážaním tartrátov",
    2,
    "Fyzikálna nestabilita nie je automaticky kazenie.",
    4,
    "cold"
  ],
  [
    "Tradičná metóda Champagne vytvára perlenie…",
    "Druhým kvasením vo fľaši",
    "Výhradne otvoreným kvasením",
    "Pridaním sladkého hrozna do pohára",
    0,
    "CO₂ je zachytený vo fľaši.",
    4,
    "champ2"
  ],
  [
    "Martinottiho metóda využíva…",
    "Sušenie na slame",
    "Tlakovú nádobu",
    "Výlučne drevený otvorený sud",
    1,
    "Druhé kvasenie v uzavretom tanku.",
    4,
    "prosecco"
  ],
  [
    "Sancerre blanc je…",
    "Furmint",
    "Pinot Gris",
    "Sauvignon Blanc",
    2,
    "Chránené označenie Loiry.",
    5,
    "sancerre"
  ],
  [
    "Vouvray je založené na…",
    "Chenin Blanc",
    "Veltlíne",
    "Viognieri",
    0,
    "Môže mať viacero štýlov.",
    5,
    "vouvray"
  ],
  [
    "Condrieu je z odrody…",
    "Alvarinho",
    "Viognier",
    "Chardonnay",
    1,
    "Apelácia severnej Rhôny.",
    5,
    "condrieu"
  ],
  [
    "Rías Baixas Albariño je…",
    "Vždy zmes Chardonnay a Rieslingu",
    "Nemecký Rizling",
    "Z odrody Albariño",
    2,
    "Konkrétne označenie má pravidlá pôvodu a odrody.",
    5,
    "alba"
  ],
  [
    "Rueda je známa najmä…",
    "Verdejom",
    "Furmintom",
    "Devínom",
    0,
    "Verdejo má bylinný a ovocný prejav.",
    5,
    "verdejo"
  ],
  [
    "Koľko podoblastí má Morava?",
    "Desať",
    "Štyri",
    "Dve",
    1,
    "Mikulovská, Znojemská, Slovácka a Velkopavlovická.",
    5,
    "czregions"
  ],
  [
    "Čo určuje označenie CHOP?",
    "Automaticky obsah cukru",
    "Výhradne veľkosť fľaše",
    "Pôvod a pravidlá výroby",
    2,
    "CHOP je geografická ochrana.",
    6,
    "czlaw"
  ],
  [
    "Minimum výberu z hrozna v SR?",
    "23 °NM",
    "24 °NM",
    "19 °NM",
    0,
    "Český výběr z hroznů má 24 °NM.",
    6,
    "sklaw"
  ],
  [
    "Český výběr z bobulí má minimum…",
    "19 °NM",
    "27 °NM",
    "26 °NM",
    1,
    "Pozor na rozdiel medzi štátmi.",
    6,
    "czlaw"
  ],
  [
    "Znamená neskorý zber automaticky sladké víno?",
    "Áno",
    "Len v ČR",
    "Nie",
    2,
    "Cukornatosť pri zbere nie je zvyškový cukor.",
    6,
    "sklaw"
  ],
  [
    "Kde môžu byť nové informácie o zložení vína v EÚ?",
    "Aj na elektronickej etikete cez QR",
    "Iba na korku",
    "Nikde",
    0,
    "Novšie pravidlá umožňujú elektronickú formu časti údajov.",
    6,
    "label"
  ],
  [
    "Čo je najlepší prvý krok pri neznámej aróme?",
    "Určiť cenu",
    "Určiť širšiu skupinu vôní",
    "Vymyslieť presnú odrodu",
    1,
    "Potom spresňovať konkrétnu arómu.",
    7,
    "ucdtaste"
  ],
  [
    "Čo môže naznačovať zatuchnutý kartón?",
    "Vysoký cukor",
    "Vždy správne zrenie",
    "Korkovú vadu",
    2,
    "TCA je možná príčina, nie istota z jedného vnemu.",
    7,
    "fault"
  ],
  [
    "Sú stupnice 1–5 vo VINO oficiálnou WSET stupnicou?",
    "Nie, sú vlastnou pomôckou",
    "Áno",
    "Sú povinné zo zákona",
    0,
    "VINO je nezávislý študijný nástroj.",
    7,
    "sat"
  ],
  [
    "Je vysoká kyslosť automaticky vysoká kvalita?",
    "Len pri Rizlingu",
    "Nie",
    "Áno",
    1,
    "Kvalita a intenzita sú odlišné.",
    7,
    "sensory"
  ],
  [
    "Aký účinok môže mať príliš nízka teplota?",
    "Vždy zvýši alkohol",
    "Mení odrodu",
    "Potláča arómy",
    2,
    "Teplota mení vnímanie.",
    8,
    "serve"
  ],
  [
    "Čo môže vyvážiť mastný pokrm?",
    "Svieža kyslosť",
    "Výhradne vysoký alkohol",
    "Výhradne nový dub",
    0,
    "Kyslosť pôsobí kontrastne k tuku.",
    8,
    "food"
  ],
  [
    "Pri pikantnom jedle môže pomôcť…",
    "Výhradne triesloviny",
    "Mierny zvyškový cukor",
    "Vždy čo najvyšší alkohol",
    1,
    "Sladkosť môže zmierniť pocit pálivosti.",
    8,
    "spice"
  ],
  [
    "Musí každé biele víno zrením získať na kvalite?",
    "Áno",
    "Iba ak je v tmavej fľaši",
    "Nie",
    2,
    "Niektoré sú určené na skorú spotrebu.",
    9,
    "age"
  ],
  [
    "Čo je vhodné pre dlhé skladovanie?",
    "Stabilný chlad a tma",
    "Horúce a svetlé okno",
    "Prudké výkyvy teplôt",
    0,
    "Podmienky ovplyvňujú vývoj.",
    9,
    "serve"
  ],
  [
    "Čo urobiť s otvoreným vínom?",
    "Zahriať",
    "Uzavrieť a uchovať v chlade",
    "Nechať otvorené v teple",
    1,
    "Obmedzíme oxidáciu a vývoj.",
    9,
    "open"
  ],
  [
    "Čo je najspoľahlivejšie pri odhade konkrétnej fľaše?",
    "Iba názov odrody",
    "Iba cena",
    "Technický list konkrétnej šarže",
    2,
    "Odhad podľa odrody nie je meranie.",
    9,
    "wset"
  ]
];
const COURSE=CHAPTERS.map(c=>c.sections.map(s=>[s.title,s.text]));
QUIZ.splice(0,QUIZ.length,...STUDY_QUIZ);
