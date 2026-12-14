/**
 * Legal documents and contact information in Hungarian and English.
 *
 * Block shapes inside a section's `blocks`:
 *   "text"            paragraph
 *   ["a", "b"]        bullet list
 *   { h3: "text" }    sub-heading
 *   { kv: [[k, v]] }  label / value list
 * Inline: **bold**, and [placeholder] values that still have to be filled in.
 * Numbered headings ("1. Title") get a number badge in the UI.
 */

const termsHu = [
  {
    h: "1. Általános rendelkezések",
    blocks: [
      "Jelen Felhasználási Feltételek a Shift News weboldal (a továbbiakban: „Weboldal”) használatának szabályait határozzák meg.",
      "A Weboldal használatával a látogató elfogadja a jelen feltételeket.",
      "A Weboldal üzemeltetője:",
      {
        kv: [
          ["Név", "[Busa Balázs]"],
          ["E-mail", "[info@grmb.hu]"],
          ["Weboldal", "[weboldal címe]"],
        ],
      },
      "A Shift News célja, hogy magyar és angol nyelven hozzáférhető, tematikusan rendszerezett hírtartalmakat és szerkesztett összefoglalókat biztosítson.",
    ],
  },
  {
    h: "Mesterséges intelligencia alkalmazása",
    blocks: [
      "A Shift News a hírtartalmak előállítása és feldolgozása során mesterséges intelligenciát alkalmazhat.",
      "Az AI közreműködésével készülhetnek többek között:",
      [
        "hírek összefoglalói és rövidített változatai;",
        "idegen nyelvű tartalmak fordításai;",
        "címek, leírások és kategóriabesorolások;",
        "tematikus kivonatok és háttérinformációk;",
        "automatikusan előállított hanganyagok.",
      ],
      "Az AI-technológiák alkalmazása ellenére előfordulhatnak pontatlanságok, félreértelmezések, hiányzó információk vagy téves fordítások.",
      "A Shift News törekszik a tartalmak minőségének és megbízhatóságának biztosítására, azonban nem garantálja, hogy minden AI közreműködésével előállított tartalom hibátlan vagy teljes körű.",
      "A látogatóknak javasoljuk, hogy fontos vagy döntést befolyásoló információk esetén tekintsék meg az eredeti hírforrást is.",
      "Az AI által generált tartalmak általános tájékoztatási célt szolgálnak, és nem helyettesítik az eredeti forrásokat, illetve a megfelelő szakmai tájékoztatást.",
    ],
  },
  {
    h: "2. A szolgáltatás jellege",
    blocks: [
      "A Shift News digitális hírplatform, amely többek között az alábbi témakörökben tesz közzé tartalmakat:",
      [
        "Technológia;",
        "Politika;",
        "Tudomány;",
        "Gazdaság;",
        "Társadalom;",
        "Egyéb témák.",
      ],
      "A Weboldalon megjelenő tartalmak között saját szerkesztésű összefoglalók, hírszemlék, elemző jellegű ismertetők és külső forrásokra mutató hivatkozások is szerepelhetnek.",
      "A Weboldal nem minősül hivatalos hírügynökségnek, és a tartalmak nem helyettesítik az eredeti források elolvasását.",
    ],
  },
  {
    h: "3. A tartalmak pontossága és felelősség",
    blocks: [
      "A Shift News törekszik arra, hogy a közzétett információk pontosak, naprakészek és ellenőrizhető forrásokon alapuljanak.",
      "A hírek összefoglalása és feldolgozása során előfordulhatnak pontatlanságok, hiányosságok vagy késedelmes frissítések.",
      "A látogatóknak fontos döntések előtt javasoljuk az eredeti források és az elsődleges dokumentumok megtekintését.",
      "A Weboldalon megjelenő tartalmak általános tájékoztatási célt szolgálnak, nem minősülnek jogi, pénzügyi, egészségügyi vagy más szakmai tanácsadásnak.",
      "A jelen pont nem korlátozza az üzemeltető olyan felelősségét, amelynek kizárását vagy korlátozását jogszabály nem teszi lehetővé.",
    ],
  },
  {
    h: "4. Külső hivatkozások és források",
    blocks: [
      "A Weboldal külső weboldalakra, hírportálokra és egyéb információforrásokra mutató hivatkozásokat tartalmazhat.",
      "A külső oldalak tartalmáért, elérhetőségéért, adatkezelési gyakorlatáért és biztonságáért azok üzemeltetői felelnek.",
      "A külső hivatkozások elhelyezése önmagában nem jelenti az adott oldal teljes tartalmának vagy álláspontjának jóváhagyását.",
      "A külső forrásokból származó tartalmak felhasználására az adott tartalom jogosultjainak feltételei és a vonatkozó jogszabályok irányadók.",
    ],
  },
  {
    h: "5. Szerzői jogok és tartalomfelhasználás",
    blocks: [
      "A Weboldal saját arculati elemei, szerkesztett szövegei, grafikai megoldásai és egyéb eredeti tartalmai szerzői jogi védelem alatt állhatnak.",
      "A látogatók a Weboldal tartalmait személyes, nem kereskedelmi célból megtekinthetik és a jogszabályok által megengedett keretek között hivatkozhatnak rájuk.",
      "A tartalmak engedély nélküli tömeges másolása, újraközlése, kereskedelmi célú felhasználása vagy automatizált letöltése nem megengedett, kivéve, ha azt jogszabály vagy a jogosult kifejezett engedélye lehetővé teszi.",
      "A harmadik féltől származó szövegek, képek, videók és egyéb anyagok felhasználására azok jogosultjainak feltételei vonatkoznak.",
    ],
  },
  {
    h: "6. A látogatók magatartása",
    blocks: [
      "A Weboldal látogatói kötelesek a szolgáltatást jogszerűen, mások jogainak tiszteletben tartásával használni.",
      "Tilos különösen:",
      [
        "a Weboldal működésének szándékos akadályozása;",
        "jogosulatlan hozzáférési kísérlet;",
        "a Weboldal infrastruktúrájának túlterhelése vagy károsítása;",
        "rosszindulatú kód vagy automatizált támadás alkalmazása;",
        "mások személyes adatainak vagy jogainak megsértése;",
        "a Weboldal tartalmának jogellenes felhasználása.",
      ],
      "Az üzemeltető jogosult a biztonságos működés érdekében technikai és szervezési intézkedéseket tenni.",
    ],
  },
  {
    h: "7. A szolgáltatás elérhetősége és módosítása",
    blocks: [
      "Az üzemeltető törekszik a Weboldal folyamatos elérhetőségének biztosítására, de nem garantálja a megszakítás nélküli működést.",
      "Karbantartás, technikai hiba, külső szolgáltatói probléma vagy más előre nem látható esemény miatt a Weboldal részben vagy egészben átmenetileg elérhetetlenné válhat.",
      "Az üzemeltető fenntartja a jogot a Weboldal tartalmának, megjelenésének és funkcióinak módosítására, fejlesztésére vagy megszüntetésére.",
    ],
  },
  {
    h: "8. Adatvédelem",
    blocks: [
      "A Weboldal használata során megvalósuló személyesadat-kezelésre az Adatkezelési Tájékoztató rendelkezései vonatkoznak.",
      "Az Adatkezelési Tájékoztató a Weboldalon külön oldalon érhető el.",
    ],
  },
  {
    h: "9. A Felhasználási Feltételek módosítása",
    blocks: [
      "Az üzemeltető jogosult jelen feltételeket módosítani.",
      "A módosított változat a Weboldalon történő közzététellel válik elérhetővé. A dokumentum tetején feltüntetjük a hatálybalépés dátumát.",
    ],
  },
  {
    h: "10. Irányadó jog és jogviták",
    blocks: [
      "A jelen feltételekre – az alkalmazandó kötelező jogszabályok figyelembevételével – Magyarország joga irányadó.",
      "A felek az esetleges vitákat elsődlegesen békés úton igyekeznek rendezni.",
      "Amennyiben ez nem vezet eredményre, a jogvita elbírálására az illetékes magyar bíróság jogosult, a kötelező fogyasztóvédelmi és joghatósági szabályok figyelembevételével.",
    ],
  },
];

const termsEn = [
  {
    h: "1. General Provisions",
    blocks: [
      "These Terms of Use govern access to and use of the Shift News website (the “Website”).",
      "By accessing or using the Website, visitors agree to these Terms.",
      "Website operator:",
      {
        kv: [
          ["Name", "[Balazs Busa]"],
          ["Email", "[info@grmb.hu]"],
          ["Website", "[website URL]"],
        ],
      },
      "Shift News aims to provide accessible, categorised news content and editorial summaries in Hungarian and English.",
    ],
  },
  {
    h: "Use of Artificial Intelligence",
    blocks: [
      "Shift News may use artificial intelligence in the creation and processing of news content.",
      "AI may be used, among other things, to generate:",
      [
        "news summaries and shortened versions of articles;",
        "translations of foreign-language content;",
        "headlines, descriptions and category classifications;",
        "thematic extracts and background information;",
        "automatically generated audio content.",
      ],
      "Despite the use of AI technologies, inaccuracies, misinterpretations, missing information or translation errors may occur.",
      "Shift News makes reasonable efforts to maintain the quality and reliability of its content but does not guarantee that all AI-assisted or AI-generated content is completely accurate or comprehensive.",
      "Visitors are encouraged to consult the original news sources, particularly when dealing with important information or information that may influence decisions.",
      "AI-generated content is provided for general informational purposes and does not replace original sources or appropriate professional advice.",
    ],
  },
  {
    h: "2. Nature of the Service",
    blocks: [
      "Shift News is a digital news platform covering topics including:",
      [
        "Technology;",
        "Politics;",
        "Science;",
        "Business and Economy;",
        "Society;",
        "Other topics.",
      ],
      "The Website may contain original editorial summaries, news digests, explanatory articles and links to external sources.",
      "The Website is not an official news agency. Its content does not replace consulting the original sources.",
    ],
  },
  {
    h: "3. Accuracy of Content and Liability",
    blocks: [
      "Shift News makes reasonable efforts to ensure that published information is accurate, current and based on verifiable sources.",
      "However, summaries and processed news content may contain inaccuracies, omissions or delays.",
      "Visitors are encouraged to consult original sources and primary documents before making important decisions.",
      "Content published on the Website is provided for general informational purposes only and does not constitute legal, financial, medical or other professional advice.",
      "Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law.",
    ],
  },
  {
    h: "4. External Links and Sources",
    blocks: [
      "The Website may contain links to external websites, news portals and other information sources.",
      "The operators of those external websites are responsible for their content, availability, privacy practices and security.",
      "The inclusion of an external link does not constitute endorsement of the entire content or position of that website.",
      "Third-party content remains subject to the applicable rights holders' terms and relevant laws.",
    ],
  },
  {
    h: "5. Copyright and Use of Content",
    blocks: [
      "The Website's original branding, editorial texts, graphic elements and other original materials may be protected by copyright.",
      "Visitors may view the content for personal, non-commercial purposes and refer to it within the limits permitted by applicable law.",
      "Unauthorised mass copying, republication, commercial exploitation or automated downloading of Website content is prohibited unless permitted by law or expressly authorised by the relevant rights holder.",
      "Third-party texts, images, videos and other materials remain subject to the terms of their respective rights holders.",
    ],
  },
  {
    h: "6. Acceptable Use",
    blocks: [
      "Visitors must use the Website lawfully and respect the rights of others.",
      "The following activities are prohibited:",
      [
        "intentionally disrupting the operation of the Website;",
        "attempting unauthorised access;",
        "overloading or damaging the Website's infrastructure;",
        "using malicious code or automated attacks;",
        "violating the personal rights or privacy of others;",
        "using Website content unlawfully.",
      ],
      "The operator may implement technical and organisational measures to maintain the security of the Website.",
    ],
  },
  {
    h: "7. Availability and Changes to the Service",
    blocks: [
      "The operator makes reasonable efforts to keep the Website available but does not guarantee uninterrupted access.",
      "The Website may become temporarily or partially unavailable due to maintenance, technical failures, third-party service disruptions or other unforeseen events.",
      "The operator reserves the right to modify, update or discontinue Website content, design and features.",
    ],
  },
  {
    h: "8. Privacy",
    blocks: [
      "The processing of personal data in connection with the Website is governed by the Privacy Policy, which is available as a separate document on the Website.",
    ],
  },
  {
    h: "9. Changes to These Terms",
    blocks: [
      "The operator may amend these Terms from time to time.",
      "The amended version will be published on the Website. The effective date will be displayed at the beginning of the document.",
    ],
  },
  {
    h: "10. Governing Law and Disputes",
    blocks: [
      "These Terms shall be governed by the laws of Hungary, subject to any mandatory applicable legal provisions.",
      "The parties shall endeavour to resolve disputes amicably in the first instance.",
      "If an amicable resolution cannot be reached, disputes shall be submitted to the competent Hungarian courts, subject to mandatory consumer protection and jurisdiction rules.",
    ],
  },
];

//----------------------------------------------------------------------------
//----------------------------------------------------------------------------
//----------------------------------------------------------------------------

const privacyHu = [
  {
    h: "1. Általános információk",
    blocks: [
      "A Shift News (a továbbiakban: „Weboldal”) egy magyar és angol nyelven elérhető digitális hírplatform, amely elsősorban technológiai, tudományos, politikai, gazdasági és társadalmi témájú híreket és szerkesztett tartalmakat tesz közzé. Célja, hogy gyors áttekintést nyújtson a hírekről. Különböző forrásokból származó információkat dolgoz fel és jelenít meg, hírszemléket készít.",
      "A Weboldal üzemeltetője:",
      {
        kv: [
          ["Név", "[Busa Balázs]"],
          ["E-mail", "[info@qrmb.hu]"],
          ["Weboldal", "[a weboldal tényleges címe]"],
        ],
      },
      "Az adatkezelő felel a Weboldal használata során megvalósuló személyesadat-kezelésekért.",
      "Jelen tájékoztató az Európai Parlament és a Tanács (EU) 2016/679 rendelete (GDPR), valamint a vonatkozó magyar adatvédelmi jogszabályok alapján készült.",
    ],
  },
  {
    h: "2. Milyen adatokat kezelünk?",
    blocks: [
      "A Shift News elsődlegesen nyilvánosan elérhető szerkesztett tartalmakat szolgáltat. A Weboldal böngészése önmagában nem igényel regisztrációt vagy személyes adatok megadását.",
      "A Weboldal működésétől és az igénybe vett funkcióktól függően az alábbi adatokat kezelhetjük:",

      { h3: "2.1. Technikai adatok és szervernaplók" },
      "A Weboldal biztonságos és megfelelő működésének biztosítása érdekében a tárhely- és infrastruktúra-szolgáltatók technikai adatokat rögzíthetnek, például:",
      [
        "IP-cím;",
        "a hozzáférés időpontja;",
        "a megnyitott oldal vagy erőforrás címe;",
        "böngésző típusa és verziója;",
        "operációs rendszer;",
        "a kapcsolódás technikai adatai.",
      ],
      "**Az adatkezelés célja:** a Weboldal biztonságos és megfelelő működésének biztosítása, a technikai hibák feltárása, a visszaélések megelőzése és az informatikai biztonság fenntartása.",
      "**Jogalap:** az adatkezelő jogos érdeke (GDPR 6. cikk (1) bekezdés f) pont). A jogos érdek különösen a szolgáltatás biztonságos működéséhez és a visszaélések megelőzéséhez kapcsolódik.",
      "**Megőrzési idő:** [a szervernaplók tényleges megőrzési ideje, a tárhely- és infrastruktúra-szolgáltatók beállításai alapján].",

      { h3: "2.2. Helyi adattárolás (Local Storage)" },
      "A Weboldal a böngésző Local Storage funkcióját használja bizonyos, a felhasználói élményt és a szolgáltatások kényelmes használatát támogató információk helyi tárolására.",
      "Ennek keretében a Weboldal például az alábbi adatokat tárolhatja a felhasználó eszközén:",
      [
        "az olvasott cikkek azonosítói;",
        "a hanganyag lejátszásának aktuális pozíciója, a lejátszás megszakításának és folytatásának támogatása érdekében.",
      ],
      "Ezek az adatok a felhasználó böngészőjében, helyileg kerülnek tárolásra, és a megfelelő funkciók biztosítását szolgálják. Az adatok nem kerülnek automatikusan továbbításra az adatkezelő szerverére.",
      "**Az adatkezelés célja:** az olvasott cikkek állapotának megjegyzése, valamint a hanganyag lejátszásának megszakítás utáni folytatása.",
      "**Kezelt adatok:** az olvasott cikkek azonosítói és a hanganyag lejátszási pozíciója.",
      "**Tárolás helye:** a felhasználó saját böngészőjének Local Storage tárhelye.",
      "**Megőrzési idő:** az adatok a felhasználó böngészőjének helyi tárhelyén maradnak mindaddig, amíg a felhasználó azokat nem törli, vagy a Weboldal működése során nem törlődnek, illetve nem íródnak felül. Az adatok a böngésző adatainak törlésével is eltávolíthatók.",

      { h3: "2.3. Kapcsolatfelvétel" },
      "Amennyiben e-mailben vagy a Weboldalon elérhető kapcsolatfelvételi felületen keresztül kapcsolatba lépsz velünk, az üzenet megválaszolásához szükséges adatokat kezelhetjük.",
      "Ilyen adatok lehetnek:",
      [
        "név;",
        "e-mail-cím;",
        "az üzenet tartalma;",
        "a kapcsolatfelvétel időpontja.",
      ],
      "**Az adatkezelés célja:** a megkeresések megválaszolása és az ügyintézés.",
      "**Jogalap:** az érintett hozzájárulása, illetve a megkeresés jellegétől függően az adatkezelő jogos érdeke vagy szerződéskötést megelőző lépések megtétele.",
      "**Megőrzési idő:** a megkeresés lezárásától számított [megőrzési idő], kivéve, ha jogszabály hosszabb megőrzést ír elő.",
    ],
  },
  {
    h: "3. Sütik (cookie-k) és hasonló technológiák",
    blocks: [
      "A Weboldal működése során sütik és egyéb helyi adattárolási technológiák alkalmazására kerülhet sor.",
      "A Weboldal jelenleg Local Storage technológiát használ az olvasott cikkek állapotának és a hanganyagok lejátszási pozíciójának megőrzésére. Ezek a funkciók a felhasználói élményt és a kért szolgáltatások kényelmes használatát támogatják.",
      "A Local Storage és a sütik technikailag eltérő megoldások, azonban az elektronikus hírközlési adatvédelmi szabályok szempontjából mindkettő releváns lehet.",
      "Amennyiben a Weboldal a jövőben olyan statisztikai vagy marketingcélú sütiket, illetve hasonló technológiákat alkalmaz, amelyekhez előzetes hozzájárulás szükséges, az adatkezelő az adatgyűjtés megkezdése előtt megfelelő tájékoztatást és hozzájárulási lehetőséget biztosít.",
      "A böngésző beállításaiban a sütik és a helyi adattárolási adatok kezelhetők, illetve törölhetők.",
      "**A ténylegesen használt sütik és hasonló technológiák listáját, célját és megőrzési idejét a Weboldal technikai működésének ellenőrzése alapján kell véglegesíteni.**",
    ],
  },
  {
    h: "4. Adatfeldolgozók és külső szolgáltatók",
    blocks: [
      "A Weboldal és a kapcsolódó háttérrendszerek működtetése során külső technológiai szolgáltatók közreműködését vehetjük igénybe.",
      "A Weboldal jelenlegi technológiai környezetében az alábbi szolgáltatások vehetnek részt az adatkezelésben:",
      [
        "**Oracle Cloud Infrastructure:** a háttérrendszer és az automatizációs infrastruktúra üzemeltetéséhez kapcsolódó felhőszolgáltatás.",
        "**Google Firebase / Google Cloud:** az alkalmazás adatainak tárolása, adatbázis-kezelés és kapcsolódó felhőszolgáltatások.",
        "**OpenRouter:** mesterségesintelligencia-modellek elérésére használt szolgáltatás, amely a tartalomfeldolgozási folyamatokban vehet részt.",
        "**Egyéb AI- és TTS-szolgáltatók:** a mesterséges intelligencián alapuló tartalomfeldolgozás és hanganyag-előállítás során igénybe vett szolgáltatók, a ténylegesen alkalmazott szolgáltatások és adatáramlás függvényében.",
        "**Frontend tárhelyszolgáltató:** [a tényleges szolgáltató neve és az általa nyújtott szolgáltatás].",
      ],
      "A szolgáltatók az adatkezelő utasításai szerint, a szolgáltatás nyújtásához szükséges mértékben kezelhetnek személyes adatokat, amennyiben adatfeldolgozóként járnak el.",
      "Egyes szolgáltatók önálló adatkezelőként is eljárhatnak. Az egyes szolgáltatók pontos adatkezelési szerepét, az általuk kezelt adatok körét, az adatfeldolgozási helyeket és az esetleges harmadik országba történő adattovábbításokat a tényleges szolgáltatói feltételek és beállítások alapján kell meghatározni.",
    ],
  },
  {
    h: "5. Adattovábbítás",
    blocks: [
      "Személyes adatokat harmadik fél részére kizárólag megfelelő jogalappal, a szolgáltatás működtetéséhez szükséges mértékben vagy jogszabályi kötelezettség alapján továbbítunk.",
      "A Weboldal működtetéséhez igénybe vett külső szolgáltatók a szolgáltatás biztosításához szükséges adatokat kezelhetik.",
      "Ha az adatok az Európai Gazdasági Térségen kívüli országba kerülnek, az adattovábbításra a GDPR V. fejezetében meghatározott garanciák alkalmazandók.",
    ],
  },
  {
    h: "6. Az érintettek jogai",
    blocks: [
      "A személyes adatok érintettjeként jogosult vagy:",
      [
        "tájékoztatást kérni a személyes adataid kezeléséről;",
        "hozzáférést kérni a kezelt adatokhoz;",
        "kérni a pontatlan adatok helyesbítését;",
        "kérni az adatok törlését, amennyiben annak jogszabályi feltételei fennállnak;",
        "kérni az adatkezelés korlátozását;",
        "tiltakozni a jogos érdeken alapuló adatkezelés ellen;",
        "hozzájáruláson alapuló adatkezelés esetén a hozzájárulást visszavonni;",
        "élni az adathordozhatósághoz való joggal, amennyiben annak feltételei fennállnak.",
      ],
      "Kérelmedet az alábbi e-mail-címen küldheted el:",
      "**info@qrmb.hu**",
      "A kérelmeket a GDPR szerinti határidőn belül kezeljük.",
    ],
  },
  {
    h: "7. Jogorvoslati lehetőségek",
    blocks: [
      "Amennyiben úgy ítéled meg, hogy személyes adataid kezelése sérti a vonatkozó jogszabályokat, elsősorban az adatkezelőhöz fordulhatsz.",
      "Panaszt tehetsz a felügyeleti hatóságnál:",
      "**Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)**",
      {
        kv: [
          ["Cím", "1055 Budapest, Falk Miksa utca 9–11."],
          ["Weboldal", "https://www.naih.hu"],
          ["E-mail", "ugyfelszolgalat@naih.hu"],
        ],
      },
      "Jogosult vagy továbbá bírósághoz fordulni az alkalmazandó jogszabályok szerint.",
    ],
  },
  {
    h: "8. A tájékoztató módosítása",
    blocks: [
      "Fenntartjuk a jogot jelen tájékoztató módosítására, különösen a Weboldal funkcióinak, technológiai hátterének vagy a vonatkozó jogszabályoknak a változása esetén.",
      "A mindenkor hatályos változat a Weboldalon érhető el.",
    ],
  },
];

const privacyEn = [
  {
    h: "1. General Information",
    blocks: [
      "Shift News (hereinafter referred to as the “Website”) is a digital news platform available in Hungarian and English. It primarily publishes news and editorial content covering technology, science, politics, business, and society. Its purpose is to provide readers with a concise overview of current events. The Website processes and presents information from various sources and publishes curated news summaries.",
      "Website operator and data controller:",
      {
        kv: [
          ["Name", "Balazs Busa"],
          ["E-mail", "info@qrmb.hu"],
          ["Website", "[actual website address]"],
        ],
      },
      "The data controller is responsible for the processing of personal data carried out in connection with the use of the Website.",
      "This Privacy Policy has been prepared in accordance with Regulation (EU) 2016/679 of the European Parliament and of the Council (General Data Protection Regulation – GDPR), as well as applicable Hungarian data protection legislation.",
    ],
  },
  {
    h: "2. What Data Do We Process?",
    blocks: [
      "Shift News primarily provides editorial content based on publicly available information. Browsing the Website does not, in itself, require registration or the submission of personal data.",
      "Depending on the operation of the Website and the features used, we may process the following categories of data:",

      { h3: "2.1. Technical Data and Server Logs" },
      "To ensure the secure and proper operation of the Website, hosting and infrastructure providers may record technical information, such as:",
      [
        "IP address;",
        "date and time of access;",
        "the address of the page or resource accessed;",
        "browser type and version;",
        "operating system;",
        "technical connection data.",
      ],
      "**Purpose of processing:** ensuring the secure and proper operation of the Website, identifying technical errors, preventing misuse, and maintaining information security.",
      "**Legal basis:** the legitimate interests of the data controller (Article 6(1)(f) GDPR). These legitimate interests include ensuring the secure operation of the service and preventing abuse.",
      "**Retention period:** [actual server log retention period, based on the settings of the hosting and infrastructure providers].",

      { h3: "2.2. Local Storage" },
      "The Website uses the Local Storage functionality of the user's browser to store certain information locally in order to improve the user experience and support the convenient use of its features.",
      "This may include the following information stored on the user's device:",
      [
        "identifiers of articles marked as read;",
        "the current playback position of audio content, to support pausing and resuming playback.",
      ],
      "This information is stored locally in the user's browser and is used to provide the relevant features. It is not automatically transmitted to the data controller's server.",
      "**Purpose of processing:** remembering which articles have been read and enabling audio playback to resume from the point where it was interrupted.",
      "**Data processed:** article identifiers and audio playback positions.",
      "**Storage location:** the Local Storage of the user's own browser.",
      "**Retention period:** the data remains in the browser's local storage until the user deletes it or it is deleted or overwritten through the operation of the Website. The data can also be removed by clearing the browser's stored data.",

      { h3: "2.3. Contacting Us" },
      "If you contact us by email or through a contact form available on the Website, we may process the information necessary to respond to your inquiry.",
      "Such information may include:",
      [
        "name;",
        "email address;",
        "content of the message;",
        "date and time of contact.",
      ],
      "**Purpose of processing:** responding to inquiries and handling related requests.",
      "**Legal basis:** the data subject's consent or, depending on the nature of the inquiry, the legitimate interests of the data controller or taking steps prior to entering into a contract.",
      "**Retention period:** [retention period] from the closure of the inquiry, unless a longer retention period is required by law.",
    ],
  },
  {
    h: "3. Cookies and Similar Technologies",
    blocks: [
      "The Website may use cookies and other local storage technologies as part of its operation.",
      "The Website currently uses Local Storage to remember which articles have been read and to store audio playback positions. These features support the user experience and the convenient use of the requested services.",
      "Cookies and Local Storage are technically different technologies; however, both may be relevant under applicable electronic communications privacy regulations.",
      "If the Website introduces statistical or marketing cookies, or similar technologies, that require prior consent under applicable law, the data controller will provide appropriate information and obtain consent before such data collection begins.",
      "Cookies and locally stored data can be managed or deleted through the settings of the user's browser.",
      "**The actual list of cookies and similar technologies used, their purposes, and their retention periods must be finalized based on a technical review of the Website.**",
    ],
  },
  {
    h: "4. Data Processors and Third-Party Service Providers",
    blocks: [
      "The operation of the Website and its related backend systems may involve the use of external technology service providers.",
      "The Website's current technology environment may involve the following services:",
      [
        "**Oracle Cloud Infrastructure:** cloud infrastructure used to operate the backend system and automation infrastructure.",
        "**Google Firebase / Google Cloud:** storage of application data, database management, and related cloud services.",
        "**OpenRouter:** a service used to access artificial intelligence models, which may be involved in content processing workflows.",
        "**Other AI and TTS providers:** services used for AI-based content processing and audio generation, depending on the services actually used and the related data flows.",
        "**Frontend hosting provider:** [name of the actual provider and description of the service].",
      ],
      "Where these providers act as data processors, they may process personal data only to the extent necessary to provide their services and in accordance with the data controller's instructions.",
      "Certain providers may also act as independent data controllers. The precise role of each provider, the categories of data processed, the locations of data processing, and any transfers to third countries must be determined based on the actual service terms and configurations.",
    ],
  },
  {
    h: "5. Data Transfers",
    blocks: [
      "Personal data is transferred to third parties only where there is an appropriate legal basis, to the extent necessary for the operation of the service, or where required by law.",
      "External service providers engaged in operating the Website may process data necessary to provide their services.",
      "Where personal data is transferred to a country outside the European Economic Area, the safeguards set out in Chapter V of the GDPR shall apply.",
    ],
  },
  {
    h: "6. Rights of Data Subjects",
    blocks: [
      "As a data subject, you have the right to:",
      [
        "request information about the processing of your personal data;",
        "request access to your personal data;",
        "request the rectification of inaccurate personal data;",
        "request the erasure of your personal data where the legal conditions are met;",
        "request the restriction of processing;",
        "object to processing based on legitimate interests;",
        "withdraw consent where processing is based on consent;",
        "exercise your right to data portability where the applicable conditions are met.",
      ],
      "You may submit your request using the following email address:",
      "**info@qrmb.hu**",
      "Requests will be handled within the time limits prescribed by the GDPR.",
    ],
  },
  {
    h: "7. Right to Lodge a Complaint and Seek Legal Remedies",
    blocks: [
      "If you believe that the processing of your personal data violates applicable data protection laws, you may first contact the data controller.",
      "You also have the right to lodge a complaint with the supervisory authority:",
      "**Hungarian National Authority for Data Protection and Freedom of Information (NAIH)**",
      {
        kv: [
          ["Address", "1055 Budapest, Falk Miksa utca 9–11., Hungary"],
          ["Website", "https://www.naih.hu"],
          ["E-mail", "ugyfelszolgalat@naih.hu"],
        ],
      },
      "You also have the right to seek a judicial remedy in accordance with applicable law.",
    ],
  },
  {
    h: "8. Changes to This Privacy Policy",
    blocks: [
      "We reserve the right to amend this Privacy Policy, particularly if the features of the Website, its technical infrastructure, or applicable legislation change.",
      "The currently applicable version of this Privacy Policy is available on the Website.",
    ],
  },
];

//---------------------------------------------------------------------------------
//---------------------------------------------------------------------------------
//---------------------------------------------------------------------------------
const imprintHu = [
  {
    h: "A weboldal üzemeltetője",
    blocks: [
      {
        kv: [
          ["Név", "[Busa Balázs]"],
          ["Vállalkozási forma", "[Egyéni vállalkozó]"],
          ["E-mail", "[info@qrmb.hu]"],
          ["Weboldal", "[weboldal címe]"],
        ],
      },
    ],
  },
  {
    h: "Egyéni vállalkozói adatok",
    blocks: [
      {
        kv: [
          ["Nyilvántartási szám", "[60367266]"],
          ["Adószám", "[91002169-1-43]"],
          ["Nyilvántartó hatóság", "[Nemzeti Adó- és Vámhivatal (NAV)]"],
        ],
      },
    ],
  },
  {
    h: "Tárhely- és infrastruktúra-szolgáltató",
    blocks: [
      {
        kv: [
          ["Szolgáltató neve", "[a tényleges tárhelyszolgáltató jogi neve]"],
          ["Székhely", "[cím]"],
          ["Weboldal", "[URL]"],
          ["Kapcsolat", "[e-mail-cím]"],
        ],
      },
    ],
  },
  {
    h: "A Weboldal tartalma",
    blocks: [
      "A Shift News digitális hírplatform, amely szerkesztett, összefoglalt és tematikusan rendszerezett hírtartalmakat tesz közzé magyar és angol nyelven.",
      "A Weboldalon megjelenő tartalmak szerkesztéséért és közzétételéért az üzemeltető felel az alkalmazandó jogszabályok keretei között.",
      "A Shift News a tartalmak előállítása és feldolgozása során mesterséges intelligencián (AI) alapuló technológiákat is alkalmaz.",
      "A Weboldalon megjelenő egyes hírszövegek, összefoglalók, fordítások, kategóriabesorolások, leírások és hanganyagok teljes egészében vagy részben mesterséges intelligencia közreműködésével készülhetnek.",
      "A közzétett tartalmak célja a hírek gyorsabb, könnyebben áttekinthető és több nyelven elérhető bemutatása. Az AI által előállított tartalmak nem minden esetben tekinthetők emberi szerkesztő által teljes körűen ellenőrzött vagy jóváhagyott anyagoknak.",
    ],
  },
  {
    h: "Szerzői jogok",
    blocks: [
      "A Weboldalon megjelenő saját szerkesztésű szövegek, grafikai elemek, arculati megoldások és egyéb tartalmak szerzői jogi védelem alatt állhatnak.",
      "A harmadik féltől származó tartalmakra azok jogosultjainak szerzői jogai és felhasználási feltételei vonatkoznak.",
    ],
  },
];

const imprintEn = [
  {
    h: "Website Operator",
    blocks: [
      {
        kv: [
          ["Name", "[ Balazs Busa ]"],
          ["Business form", "[Sole proprietor]"],
          ["Email", "[info@qrmb.hu]"],
          ["Website", "[website URL]"],
        ],
      },
    ],
  },
  {
    h: "Business Information",
    blocks: [
      {
        kv: [
          ["Company registration number", "[60367266]"],
          ["Tax number", "[91002169-1-43]"],
          ["Registering authority", "[Nemzeti Adó- és Vámhivatal (NAV)]"],
        ],
      },
    ],
  },
  {
    h: "Hosting and Infrastructure Provider",
    blocks: [
      {
        kv: [
          ["Provider name", "[full legal name of the actual hosting provider]"],
          ["Registered office", "[address]"],
          ["Website", "[URL]"],
          ["Contact", "[email address]"],
        ],
      },
    ],
  },
  {
    h: "Website Content",
    blocks: [
      "Shift News is a digital news platform publishing edited, summarised and categorised news content in Hungarian and English.",
      "The operator is responsible for the publication and editorial management of the content displayed on the Website, within the limits of applicable law.",
      "Shift News uses artificial intelligence (AI)-based technologies in the creation and processing of its content.",
      "Some news texts, summaries, translations, category classifications, descriptions and audio materials published on the Website may be generated entirely or partially with the assistance of artificial intelligence.",
      "The purpose of these technologies is to make news faster to access, easier to understand and available in multiple languages. AI-generated content is not necessarily fully reviewed or approved by a human editor in every case.",
    ],
  },
  {
    h: "Copyright",
    blocks: [
      "Original editorial texts, graphic elements, branding and other materials published on the Website may be protected by copyright.",
      "Third-party content remains subject to the copyright and usage terms of its respective rights holders.",
    ],
  },
];

const contactHu = [
  {
    h: "1. Általános megkeresések",
    blocks: [
      "A Shift News-szal, a weboldal működésével vagy a közzétett tartalmakkal kapcsolatos általános kérdéseket az alábbi elérhetőségen várjuk:",
      {
        kv: [
          ["Kapcsolattartó", "[Busa Balázs]"],
          ["E-mail", "[info@qrmb.hu]"],
        ],
      },
      "Kérjük, hogy üzenetedben röviden írd le a megkeresésed tárgyát, és ha konkrét cikkről van szó, add meg annak címét vagy hivatkozását is.",
    ],
  },
  {
    h: "2. Sajtó- és együttműködési megkeresések",
    blocks: [
      "Sajtókapcsolatokkal, szakmai együttműködésekkel és a Shift News szolgáltatásával kapcsolatos javaslatokkal ugyanazon az e-mail-címen veheted fel velünk a kapcsolatot.",
      "A megkereséseket lehetőség szerint ésszerű határidőn belül megválaszoljuk. A válaszadás ideje a kérdés összetettségétől és a szükséges egyeztetésektől függhet.",
    ],
  },
  {
    h: "3. Tartalommal kapcsolatos jelzések",
    blocks: [
      "Ha pontatlanságot, hibás hivatkozást, jogsértőnek vélt tartalmat vagy más javítandó problémát találsz, kérjük, küldd el a pontos URL-t és a jelzésed rövid leírását.",
      "A bejelentéseket megvizsgáljuk, és indokolt esetben javítjuk vagy frissítjük az érintett tartalmat. A külső források eredeti tartalmáért azok üzemeltetői felelnek.",
    ],
  },
  {
    h: "4. Adatvédelemmel kapcsolatos megkeresések",
    blocks: [
      "A személyes adatok kezelésével és az érintetti jogok gyakorlásával kapcsolatban az Adatkezelési tájékoztató rendelkezései az irányadók.",
      "Adatvédelmi kérelmedet vagy kérdésedet a fenti kapcsolattartási e-mail-címen küldheted el. Kérjük, hogy a kérelemben jelöld meg, milyen ügyben keresel minket.",
    ],
  },
];

const contactEn = [
  {
    h: "1. General enquiries",
    blocks: [
      "For general questions about Shift News, the operation of the Website or published content, please use the following contact details:",
      {
        kv: [
          ["Contact person", "[Balazs Busa]"],
          ["Email", "[info@qrmb.hu]"],
        ],
      },
      "Please briefly describe the subject of your enquiry and, if it concerns a specific article, include its title or URL.",
    ],
  },
  {
    h: "2. Press and partnership enquiries",
    blocks: [
      "You can use the same email address for press enquiries, professional partnerships and suggestions relating to the Shift News service.",
      "We aim to respond within a reasonable time. Response times may depend on the complexity of the enquiry and any necessary coordination.",
    ],
  },
  {
    h: "3. Content feedback",
    blocks: [
      "If you find an inaccuracy, broken link, potentially unlawful content or another issue that should be corrected, please send us the exact URL and a brief description of the issue.",
      "We review submitted reports and, where appropriate, correct or update the relevant content. The operators of external sources are responsible for their original content.",
    ],
  },
  {
    h: "4. Privacy enquiries",
    blocks: [
      "The Privacy Policy governs the processing of personal data and the exercise of data subject rights.",
      "You can send a privacy request or question to the contact email address above. Please indicate the subject of your request in your message.",
    ],
  },
];

export const LEGAL_PAGES = {
  privacy: {
    meta: true,
    hu: {
      title: "Adatkezelési tájékoztató",
      lead: "Hogyan kezeljük a személyes adataidat a Shift News használata során.",
      sections: privacyHu,
    },
    en: {
      title: "Privacy Policy",
      lead: "How we handle your personal data when you use Shift News.",
      sections: privacyEn,
    },
  },
  terms: {
    meta: true,
    hu: {
      title: "Felhasználási feltételek",
      lead: "A Shift News weboldal használatának szabályai.",
      sections: termsHu,
    },
    en: {
      title: "Terms of Use",
      lead: "The rules governing use of the Shift News website.",
      sections: termsEn,
    },
  },
  contact: {
    meta: false,
    hu: {
      title: "Kapcsolat",
      lead: "Kérdésed, észrevételed vagy együttműködési javaslatod van? Vedd fel velünk a kapcsolatot.",
      sections: contactHu,
    },
    en: {
      title: "Contact",
      lead: "Have a question, suggestion or partnership enquiry? Get in touch with us.",
      sections: contactEn,
    },
  },
  imprint: {
    meta: false,
    hu: {
      title: "Impresszum",
      lead: "Az üzemeltető és a szolgáltatás adatai.",
      sections: imprintHu,
    },
    en: {
      title: "Imprint",
      lead: "Information about the operator and the service.",
      sections: imprintEn,
    },
  },
};
