/**
 * Legal documents (Privacy Policy, Terms of Use, Imprint) in Hungarian and English.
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
          ["Név / cégnév", "[üzemeltető neve]"],
          ["E-mail", "[kapcsolattartási e-mail-cím]"],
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
      ["Technológia;", "Politika;", "Tudomány;", "Gazdaság;", "Társadalom;", "Egyéb témák."],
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
          ["Name / Company", "[operator's full legal name]"],
          ["Email", "[contact email]"],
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
      ["Technology;", "Politics;", "Science;", "Business and Economy;", "Society;", "Other topics."],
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

const privacyHu = [
  {
    h: "1. Általános információk",
    blocks: [
      "A Shift News (a továbbiakban: „Weboldal”) egy magyar és angol nyelven elérhető digitális hírplatform, amely technológiai, tudományos, politikai, gazdasági és társadalmi témájú híreket és szerkesztett tartalmakat tesz közzé.",
      "A Weboldal üzemeltetője:",
      {
        kv: [
          ["Név / cégnév", "[üzemeltető neve]"],
          ["Székhely / lakcím", "[cím]"],
          ["E-mail", "[adatvédelmi vagy kapcsolattartási e-mail-cím]"],
          ["Weboldal", "[weboldal címe]"],
          ["Adatkezelő képviselője", "[név, ha releváns]"],
        ],
      },
      "Az adatkezelő felel a Weboldal használata során megvalósuló személyesadat-kezelésekért.",
      "Jelen tájékoztató az Európai Parlament és a Tanács (EU) 2016/679 rendelete (GDPR), valamint a vonatkozó magyar adatvédelmi jogszabályok alapján készült.",
    ],
  },
  {
    h: "2. Milyen adatokat kezelünk?",
    blocks: [
      "A Shift News elsődlegesen nyilvánosan elérhető szerkesztett tartalmakat szolgáltat. A Weboldal böngészése önmagában nem feltétlenül igényel regisztrációt vagy személyes adatok megadását.",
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
      "**Az adatkezelés célja:** a Weboldal működésének biztosítása, hibakeresés, visszaélések megelőzése és informatikai biztonság.",
      "**Jogalap:** az adatkezelő jogos érdeke (GDPR 6. cikk (1) bekezdés f) pont).",
      "**Megőrzési idő:** [a szervernaplók tényleges megőrzési ideje].",
      { h3: "2.2. Kapcsolatfelvétel" },
      "Amennyiben e-mailben vagy a Weboldalon elérhető kapcsolatfelvételi felületen keresztül kapcsolatba lépsz velünk, az üzenet megválaszolásához szükséges adatokat kezelhetjük.",
      "Ilyen adatok lehetnek:",
      ["név;", "e-mail-cím;", "az üzenet tartalma;", "a kapcsolatfelvétel időpontja."],
      "**Az adatkezelés célja:** a megkeresések megválaszolása és az ügyintézés.",
      "**Jogalap:** az érintett hozzájárulása, illetve a megkeresés jellegétől függően az adatkezelő jogos érdeke vagy szerződéskötést megelőző lépések megtétele.",
      "**Megőrzési idő:** a megkeresés lezárásától számított [megőrzési idő], kivéve, ha jogszabály hosszabb megőrzést ír elő.",
      { h3: "2.3. Hírlevél és elektronikus értesítések" },
      "Amennyiben a Shift News hírlevélre vagy rendszeres elektronikus értesítésekre történő feliratkozást biztosít, a feliratkozás során megadott e-mail-címet és az ehhez kapcsolódó hozzájárulási adatokat kezelhetjük.",
      "**Az adatkezelés célja:** hírekkel, frissítésekkel és a szolgáltatással kapcsolatos információkkal történő kapcsolattartás.",
      "**Jogalap:** az érintett önkéntes hozzájárulása.",
      "A hozzájárulás bármikor visszavonható a levelekben található leiratkozási lehetőségen keresztül, vagy az adatkezelőnek küldött üzenettel.",
      { h3: "2.4. Felhasználói fiókok és előfizetések" },
      "Amennyiben a Shift News később regisztrációs, előfizetési vagy fizetős tartalmakhoz kapcsolódó funkciókat vezet be, az ezekhez szükséges személyes adatok kezeléséről külön, részletes tájékoztatást biztosítunk.",
      "Ez kiterjedhet a felhasználói fiók adataira, az előfizetés állapotára, a számlázási adatokra és a fizetési szolgáltató által kezelt tranzakciós adatokra.",
      "A konkrét adatkezelési célokat, jogalapokat, megőrzési időket és szolgáltatókat az adott funkció bevezetése előtt pontosítjuk.",
    ],
  },
  {
    h: "3. Sütik (cookie-k) és hasonló technológiák",
    blocks: [
      "A Weboldal működéséhez szükséges sütiket és hasonló technológiákat alkalmazhatunk.",
      "Ezek célja lehet:",
      [
        "a Weboldal alapvető működésének biztosítása;",
        "a nyelvi beállítások megjegyzése;",
        "a felhasználói munkamenet fenntartása;",
        "a biztonságos működés támogatása.",
      ],
      "Amennyiben a Weboldal statisztikai vagy marketingcélú sütiket is használ, ezek alkalmazására – ahol ezt jogszabály előírja – előzetes hozzájárulást kérünk.",
      "A sütibeállítások a böngészőben is kezelhetők.",
      "**A ténylegesen használt sütik listája és megőrzési ideje:** [kitöltendő, a weboldal technikai ellenőrzése alapján].",
    ],
  },
  {
    h: "4. Adatfeldolgozók és külső szolgáltatók",
    blocks: [
      "A Weboldal működtetése során külső technológiai szolgáltatók közreműködését vehetjük igénybe.",
      "A projekt jelenlegi technológiai környezetében ilyen szolgáltatás lehet:",
      [
        "**Oracle Cloud Infrastructure:** szerver-infrastruktúra és háttérrendszer működtetése.",
        "**Google Firebase / Google Cloud:** az alkalmazás adatainak tárolása és kapcsolódó felhőszolgáltatások.",
        "**[Egyéb szolgáltató]:** [szolgáltatás és adatkezelési szerep].",
      ],
      "A szolgáltatók az adatkezelő utasításai szerint, a szolgáltatás nyújtásához szükséges mértékben kezelhetnek adatokat, amennyiben adatfeldolgozóként járnak el.",
      "A konkrét szolgáltatók, adatfeldolgozói szerepkörök, adatfeldolgozási helyek és esetleges harmadik országba történő adattovábbítások részleteit a tényleges szolgáltatói szerződések és beállítások alapján kell meghatározni.",
    ],
  },
  {
    h: "5. Adattovábbítás",
    blocks: [
      "Személyes adatokat harmadik fél részére kizárólag megfelelő jogalappal, a szolgáltatás működtetéséhez szükséges mértékben vagy jogszabályi kötelezettség alapján továbbítunk.",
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
      "**[adatvédelmi kapcsolattartási e-mail-cím]**",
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
      "Shift News (the “Website”) is a digital news platform available in Hungarian and English, publishing news and editorial content on technology, science, politics, business and society.",
      "The operator of the Website:",
      {
        kv: [
          ["Name / Company name", "[operator's name]"],
          ["Registered office / address", "[address]"],
          ["Email", "[privacy or contact email address]"],
          ["Website", "[website URL]"],
          ["Controller's representative", "[name, if relevant]"],
        ],
      },
      "The controller is responsible for the processing of personal data that takes place when the Website is used.",
      "This notice has been prepared in accordance with Regulation (EU) 2016/679 of the European Parliament and of the Council (GDPR) and the applicable Hungarian data protection legislation.",
    ],
  },
  {
    h: "2. What Data Do We Process?",
    blocks: [
      "Shift News primarily provides publicly available editorial content. Browsing the Website does not necessarily require registration or the submission of personal data.",
      "Depending on how the Website operates and which features you use, we may process the following data:",
      { h3: "2.1. Technical data and server logs" },
      "To keep the Website secure and working properly, hosting and infrastructure providers may record technical data, for example:",
      [
        "IP address;",
        "time of access;",
        "the address of the page or resource requested;",
        "browser type and version;",
        "operating system;",
        "technical details of the connection.",
      ],
      "**Purpose of processing:** ensuring the operation of the Website, troubleshooting, preventing abuse and IT security.",
      "**Legal basis:** the controller's legitimate interest (Article 6(1)(f) GDPR).",
      "**Retention period:** [actual retention period of server logs].",
      { h3: "2.2. Contacting us" },
      "If you contact us by email or through a contact form available on the Website, we may process the data necessary to reply to your message.",
      "Such data may include:",
      ["name;", "email address;", "the content of the message;", "the time of contact."],
      "**Purpose of processing:** responding to enquiries and handling your request.",
      "**Legal basis:** the data subject's consent or, depending on the nature of the enquiry, the controller's legitimate interest or steps taken prior to entering into a contract.",
      "**Retention period:** [retention period] after the enquiry is closed, unless the law requires longer retention.",
      { h3: "2.3. Newsletter and electronic notifications" },
      "If Shift News offers subscription to a newsletter or regular electronic notifications, we may process the email address provided during subscription and the related consent data.",
      "**Purpose of processing:** keeping in touch with news, updates and service-related information.",
      "**Legal basis:** the data subject's voluntary consent.",
      "Consent may be withdrawn at any time using the unsubscribe option in our emails or by sending a message to the controller.",
      { h3: "2.4. User accounts and subscriptions" },
      "If Shift News later introduces registration, subscription or paid-content features, we will provide separate, detailed information on the processing of the personal data required for them.",
      "This may include user account data, subscription status, billing data and transaction data handled by the payment provider.",
      "The specific purposes, legal bases, retention periods and service providers will be specified before the relevant feature is introduced.",
    ],
  },
  {
    h: "3. Cookies and Similar Technologies",
    blocks: [
      "We may use cookies and similar technologies that are necessary for the operation of the Website.",
      "Their purposes may include:",
      [
        "ensuring the basic functioning of the Website;",
        "remembering language preferences;",
        "maintaining the user session;",
        "supporting secure operation.",
      ],
      "If the Website also uses statistical or marketing cookies, we will ask for prior consent to their use where required by law.",
      "Cookie settings can also be managed in your browser.",
      "**List and retention period of the cookies actually used:** [to be completed based on a technical review of the Website].",
    ],
  },
  {
    h: "4. Processors and Third-Party Service Providers",
    blocks: [
      "We may use external technology providers to operate the Website.",
      "In the project's current technology environment, such services may include:",
      [
        "**Oracle Cloud Infrastructure:** server infrastructure and back-end operation.",
        "**Google Firebase / Google Cloud:** storage of application data and related cloud services.",
        "**[Other provider]:** [service and data processing role].",
      ],
      "Where they act as processors, providers may process data on the controller's instructions and only to the extent necessary to provide the service.",
      "The specific providers, processor roles, processing locations and any transfers to third countries must be determined on the basis of the actual provider contracts and settings.",
    ],
  },
  {
    h: "5. Data Transfers",
    blocks: [
      "We transfer personal data to third parties only on an appropriate legal basis, to the extent necessary to operate the service, or where required by law.",
      "If data is transferred to a country outside the European Economic Area, the safeguards set out in Chapter V of the GDPR apply to the transfer.",
    ],
  },
  {
    h: "6. Your Rights as a Data Subject",
    blocks: [
      "As a data subject, you have the right to:",
      [
        "request information about the processing of your personal data;",
        "request access to the data we process;",
        "request rectification of inaccurate data;",
        "request erasure of data where the legal conditions are met;",
        "request restriction of processing;",
        "object to processing based on legitimate interests;",
        "withdraw consent where processing is based on consent;",
        "exercise the right to data portability where the conditions are met.",
      ],
      "You can send your request to the following email address:",
      "**[privacy contact email address]**",
      "We handle requests within the time limit set out in the GDPR.",
    ],
  },
  {
    h: "7. Legal Remedies",
    blocks: [
      "If you believe that the processing of your personal data infringes applicable law, you may first contact the controller.",
      "You may lodge a complaint with the supervisory authority:",
      "**National Authority for Data Protection and Freedom of Information (NAIH)**",
      {
        kv: [
          ["Address", "1055 Budapest, Falk Miksa utca 9–11., Hungary"],
          ["Website", "https://www.naih.hu"],
          ["Email", "ugyfelszolgalat@naih.hu"],
        ],
      },
      "You also have the right to bring proceedings before a court in accordance with applicable law.",
    ],
  },
  {
    h: "8. Changes to This Notice",
    blocks: [
      "We reserve the right to amend this notice, in particular if the Website's features, technical background or the relevant legislation change.",
      "The version currently in force is available on the Website.",
    ],
  },
];

const imprintHu = [
  {
    h: "A weboldal üzemeltetője",
    blocks: [
      {
        kv: [
          ["Név / cégnév", "[üzemeltető teljes neve]"],
          ["Székhely", "[székhely]"],
          ["Levelezési cím", "[ha eltér]"],
          ["E-mail", "[kapcsolattartási e-mail-cím]"],
          ["Weboldal", "[weboldal címe]"],
        ],
      },
    ],
  },
  {
    h: "Vállalkozási adatok",
    blocks: [
      {
        kv: [
          ["Cégjegyzékszám / nyilvántartási szám", "[adat]"],
          ["Adószám", "[adat]"],
          ["Nyilvántartó hatóság / bíróság", "[adat]"],
          ["Képviselő", "[név]"],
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
          ["Name / Company name", "[full legal name]"],
          ["Registered office", "[registered address]"],
          ["Postal address", "[if different]"],
          ["Email", "[contact email]"],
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
          ["Company registration number", "[number]"],
          ["Tax number", "[number]"],
          ["Registering authority", "[authority]"],
          ["Legal representative", "[name]"],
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

export const LEGAL_PAGES = {
  privacy: {
    meta: true,
    hu: { title: "Adatkezelési tájékoztató", lead: "Hogyan kezeljük a személyes adataidat a Shift News használata során.", sections: privacyHu },
    en: { title: "Privacy Policy", lead: "How we handle your personal data when you use Shift News.", sections: privacyEn },
  },
  terms: {
    meta: true,
    hu: { title: "Felhasználási feltételek", lead: "A Shift News weboldal használatának szabályai.", sections: termsHu },
    en: { title: "Terms of Use", lead: "The rules governing use of the Shift News website.", sections: termsEn },
  },
  imprint: {
    meta: false,
    hu: { title: "Impresszum", lead: "Az üzemeltető és a szolgáltatás adatai.", sections: imprintHu },
    en: { title: "Imprint", lead: "Information about the operator and the service.", sections: imprintEn },
  },
};
