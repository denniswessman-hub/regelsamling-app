// Ingripandejuridik i yttre tjänst, övningsdag 12 januari 2027. Sidnummer enligt underlaget.
export const exercise = {
  "instructions": "Läs ett fall i taget. Ange fakta, lagrum, beslut och nästa åtgärd. Byt roller när den som läser upp fallet har ställt följdfrågan.",
  "followUp": "Fråga kollegan vilken ny uppgift som skulle få er att ändra beslutet.",
  "answerIntro": "Jämför era skäl med förslagen. Ett annat svar kan vara riktigt om ni förklarar vilket antagande eller nytillkommet faktum som bär beslutet.",
  "cases": [
    {
      "id": 1,
      "title": "Butikskontrollanten",
      "page": 21,
      "answerPage": 23,
      "scenario": "En kontrollant har följt en 17-åring som gömmer hörlurar för 1 390 kr och passerar hela kassaområdet utan att betala. Kontrollanten griper direkt. Ungdomen visar id.",
      "question": "Vad är fullbordat? Får ni hålla kvar? Vad ändras vid stopp före kassan?",
      "refs": [
        "BrB 8:1–2 och 12",
        "RB 24:7–8",
        "LUL 5–7, 14 och 24 §§"
      ],
      "answer": [
        "Ringa stöld ligger närmast om tillägnelseuppsåt och skada styrks. Värdet ligger under HD:s riktvärde och kontrollanten beskriver ett fullbordat tillgrepp. Kontrollera obruten observation och eventuell betalning. Ett envarsgripande är möjligt eftersom fängelse ingår i skalan. Övertagandet kräver en omedelbar ny prövning.",
        "Identifierad 17-åring, säkrade bevis och inga ytterligare riskuppgifter talar mot fortsatt gripande. Följ LUL och dokumentera kontakter, försvararfråga samt eventuell särskild grund för överlämnande."
      ],
      "emphasis": [
        "Ringa stöld ligger närmast",
        ""
      ],
      "alternative": "Före kassaspärren är ett vanligt butikstillgrepp typiskt sett inte fullbordat. Försök till ringa stöld är straffritt. Då saknas grund för envarsgripande för den gärningen."
    },
    {
      "id": 2,
      "title": "Krogkön",
      "page": 21,
      "answerPage": 23,
      "scenario": "En man går upprepade gånger in i kön, knuffar besökare åt sidan och försöker nå en gäst han vill slå. När ni för bort honom håller han hårt i ett räcke.",
      "question": "Motivera åtgärd och våldsstöd. Vad ändras om han bara vägrar lyda?",
      "refs": [
        "PL 8, 10 § 1 st. 4 och 2 st., 13, 15–16 och 27 §§"
      ],
      "answer": [
        "Avlägsnande kan räcka. Knuffarna och försöket att nå gästen talar för faktisk ordningsstörning och behov att avvärja brott. Beskriv varför en anvisning att lämna platsen inte räcker. Greppet i räcket kan utgöra motstånd. Använd bara nödvändigt och försvarligt våld och minska det när greppet släpper.",
        "Om han direkt återvänder och angreppsrisken kvarstår, pröva om omhändertagande behövs. Ange varför ett nytt avlägsnande är otillräckligt. Utred också eventuella redan begångna brott."
      ],
      "emphasis": [
        "Avlägsnande kan räcka.",
        ""
      ],
      "alternative": "En stillsam vägran att lyda utan relevant störning, omedelbar fara eller brott att avvärja räcker inte för PL 13 §. Se HD B 6142-25 p. 14."
    },
    {
      "id": 3,
      "title": "Natten vid hållplatsen",
      "page": 21,
      "answerPage": 23,
      "scenario": "En person luktar alkohol, kan inte stå och ramlar ut i gatan. Ett vittne såg huvudet slå i marken. Personen blir allt svårare att väcka.",
      "question": "Vad gör ni först? Vad ändras om ni i stället hittar personen hemma hos en vän?",
      "refs": [
        "LOB 1, 3–7 och 9 §§",
        "FAP 023-1, 3 kap. 1–3 §§",
        "PL 21 §"
      ],
      "answer": [
        "Larma ambulans och skydda mot trafiken. Huvudslaget och sjunkande vakenhetsgrad kräver akut vårdbedömning. Alkohol kan förekomma samtidigt som skada eller sjukdom. Följ tillståndet och lämna vittnesuppgifterna till vården.",
        "På gatan kan LOB användas om berusningen medför hjälplöshet eller fara. Anmäl beslutet, dokumentera observationerna och säkerställ vård och tillsyn. Arrest är olämpligt i det beskrivna tillståndet."
      ],
      "emphasis": [
        "Larma ambulans och skydda mot trafiken.",
        ""
      ],
      "alternative": "I vännens bostad gäller bostadsundantaget. Ordna vård där. PL 21 § kan ge stöd för tillträde om personen antas vara oförmögen att kalla på hjälp. Pröva eventuellt ytterligare tvång separat."
    },
    {
      "id": 4,
      "title": "Två slag på torget",
      "page": 21,
      "answerPage": 24,
      "scenario": "Kim uppger att Robin slog först. Ett vittne såg Kim freda sig med en knuff och sedan slå Robin i ansiktet när Robin vänt sig om för att gå. Robin har ont och ett sprucket ögonbryn.",
      "question": "Dela upp händelsen. Formulera en misstankedelgivning för den senare delen.",
      "refs": [
        "BrB 3:5 och 24:1",
        "RB 23:4 och 18",
        "FUK 12 §"
      ],
      "answer": [
        "Skilj knuffen från slaget. Knuffen kan omfattas av nödvärn om Robin angrep Kim. När Robin lämnar platsen talar uppgifterna för att angreppet är över. Ett efterföljande slag som orsakar smärta och sår kan vara misshandel av normalgraden.",
        "”Du är skäligen misstänkt för misshandel genom att du i dag på torget medvetet slog Robin i ansiktet så att Robin fick ont och ett sår vid ögonbrynet.” Precisera ort, tid och slagets utförande efter utredningsläget. Lämna rättighetsinformationen."
      ],
      "emphasis": [
        "Skilj knuffen från slaget.",
        ""
      ],
      "alternative": "Om Robin bara vände sig för att hämta ett tillhygge kan ett överhängande angrepp kvarstå. Pröva försvarlighetsgränsen för nödvärn och utred även Robins första slag."
    },
    {
      "id": 5,
      "title": "Barnet i hallen",
      "page": 21,
      "answerPage": 24,
      "scenario": "En kvinna berättar att hennes sambo slagit henne i kväll och flera gånger förut. Parets åttaåring säger ”jag hörde slagen”. Sambon hotar att slå igen om hon pratar. Hon vill inte anmäla.",
      "question": "Vilka brott och risker ser ni? Vem ska underrättas? Anta sedan att barnet bara såg blod efteråt.",
      "refs": [
        "BrB 3:5, 4:3–5",
        "RB 24:1, 6–7",
        "SoL 19:1",
        "FUK 13 f §"
      ],
      "answer": [
        "Separera, ordna vård och skydda. Rapportera misshandel och pröva hotet. Ta upp tidigare handlingar för sig. Pröva grov kvinnofridskränkning om relations- och övriga rekvisit finns. Åklagare ska leda. Hotet talar för kollusions- och recidivfara. Motivera misstankegrad, brådska och proportionalitet innan ni griper.",
        "Pröva barnfridsbrott. Hörselintryck av det straffbara momentet kan räcka. Dokumentera barnets position och egna ord samt vad den misstänkte kunde uppfatta om barnets närvaro. Gör orosanmälan genast och lyft särskild företrädare med åklagaren."
      ],
      "emphasis": [
        "Separera, ordna vård och skydda.",
        ""
      ],
      "alternative": "Om barnet bara såg blod efteråt är det inte tillräckligt för att barnet ska ha bevittnat slaget. Skyddsbedömning och orosanmälan kvarstår."
    },
    {
      "id": 6,
      "title": "En dag efter födelsedagen",
      "page": 21,
      "answerPage": 24,
      "scenario": "En 17-åring som ni själva ser slå en annan elev grips med hänvisning till fortsatt angreppsrisk. Föräldern kräver att få ta med barnet direkt. Detta är första brottsmisstanken.",
      "question": "Granska gripandet. Vem ska underrättas? Gör sedan samma prövning för en 18-åring.",
      "refs": [
        "RB 24:1, 4 och 6–8",
        "LUL 5–7, 14 och 23–24 §§",
        "FUK 19 a §"
      ],
      "answer": [
        "Granska om synnerliga skäl finns. Avbryt angreppet. En obestämd risk för mer våld räcker inte för att hålla en 17-åring gripen. Pröva om föräldern eller socialtjänsten kan ordna betryggande övervakning. Kontakta åklagare skyndsamt och före 24:8-förhör. Redovisa uttryckligen möjliga alternativ till frihetsberövande.",
        "Underrätta vårdnadshavare och socialnämnd om misstanke, gripande och skäl. Kalla enligt LUL. Ordna försvararprövning och socialtjänstens närvaro. Om grunden faller, se RB 24:8. Pröva LUL 14 § enbart för överlämnande på dess egna villkor."
      ],
      "emphasis": [
        "Granska om synnerliga skäl finns.",
        ""
      ],
      "alternative": "För en nyss fylld 18-åring gäller inte LUL:s särskilda krav för anhållande. Vid första misstanke av detta slag gäller ändå omedelbar underrättelse till socialnämnden enligt FUK 19 a §."
    },
    {
      "id": 7,
      "title": "Biljetten till i morgon",
      "page": 22,
      "answerPage": 25,
      "scenario": "En 16-åring visar en biljett och meddelanden om att familjen tänker tvinga fram ett giftermål. En släkting väntar utanför och har tagit hand om passet. Familjen följer mobilens position.",
      "question": "Hur ordnar ni skydd? Vem kan besluta om tillfälligt utreseförbud?",
      "refs": [
        "PL 12 och 15 §§",
        "SoL 19:1",
        "BrB 4:4 c–e och 10",
        "SFS 2026:1600, 13 kap."
      ],
      "answer": [
        "Ordna säker kontakt direkt. Tala ostört och välj oberoende tolk. Fråga om syskon, uttalade hot, övervakning, resa och vem som styr den. Undvik att röja plats eller kontaktväg för den som kan utgöra ett hot. Gör orosanmälan och kontakta socialjour och åklagare omedelbart.",
        "Vid uppenbar, överhängande och allvarlig risk, pröva PL 12 § för överlämnande till socialnämnden. Begär att nämnden skyndsamt bedömer tillfälligt utreseförbud. Socialnämnden eller vid brådska behörig ledamot kan besluta. Dokumentera tid och beslutsfattare."
      ],
      "emphasis": [
        "Ordna säker kontakt direkt.",
        ""
      ],
      "alternative": "En biljett ensam styrker inget äktenskapsresebrott. Utred syftet, om utförandet påbörjats och vad varje person gjort. Ett skyddsbehov kan finnas långt innan brott kan styrkas."
    },
    {
      "id": 8,
      "title": "Parkeringen",
      "page": 22,
      "answerPage": 25,
      "scenario": "Ni ser en känd person vid en bil. Ett ögonvittne ringer sedan och uppger att personen nyss lagt ett järnrör i bilen inför ett planerat slagsmål i närheten.",
      "question": "Pröva bil och person var för sig. Vad räckte uppgifterna till före samtalet?",
      "refs": [
        "PL 19 § 2 st. 1, 20 a och 27 §§",
        "BrB 36:12 p. 1",
        "RB 27:1 och 4"
      ],
      "answer": [
        "Vittnet ger en konkret koppling till bilen. Kontrollera tid, bilens identitet, vad vittnet såg och varför ett slagsmål väntas. Om det finns kvalificerad risk för våldsbrott och röret kan antas påträffas och förverkas kan bilen genomsökas i nödvändig omfattning enligt 20 a §.",
        "För personen krävs egen prövning. Att röret lagts i bilen visar inte att fler vapen bärs. Ange eventuell ytterligare grund och begränsa åtgärden efter syftet. Protokollför även resultatlösa sökningar. Pröva beslag för sig."
      ],
      "emphasis": [
        "Vittnet ger en konkret koppling till bilen.",
        ""
      ],
      "alternative": "Att ni känner igen personen på parkeringen ger i sig inte tillräckligt underlag. Vid misstanke om redan begånget brott och sökande efter bevis övervägs i stället RB 28 kap."
    },
    {
      "id": 9,
      "title": "Körningen genom centrum",
      "page": 22,
      "answerPage": 25,
      "scenario": "Ni ser en bil vingla över mittlinjen. Föraren har långsamma reaktioner. Sållningsprovet ger inget alkoholutslag. Föraren uppger att hen tagit ordinerad narkotikaklassad medicin.",
      "question": "Vilken provtagning kan bli aktuell? Hur påverkar en korrekt ordination bedömningen?",
      "refs": [
        "PL 22 §",
        "TBL 4 § 2–3 st. och 4 a §",
        "RB 28:12–13",
        "KKL 5:7"
      ],
      "answer": [
        "Dokumentera körningen och förarens tillstånd. Ett negativt alkoholprov utesluter inte annan påverkan. Överväg sjukdom och vård. Pröva ögonundersökning med rätt lagstöd. Vid skälig misstanke om rattfylleri, pröva blodprov och utred vilket preparat, vilken dos och vilken ordination som gäller.",
        "Korrekt ordinerat intag undantas från nollgränsen i andra stycket. Kliniskt rattfylleri enligt tredje stycket kan ändå föreligga. Utred om körningen inneburit påtaglig fara. Pröva körkort och risk för ny körning separat."
      ],
      "emphasis": [
        "Dokumentera körningen och förarens tillstånd.",
        ""
      ],
      "alternative": "Vid intag utöver ordinationen kan andra stycket bli aktuellt om narkotiskt ämne finns kvar i blodet. Vid akut sjukdom kan i stället vård vara den omedelbara huvuduppgiften."
    },
    {
      "id": 10,
      "title": "Backningen",
      "page": 22,
      "answerPage": 26,
      "scenario": "En förare med återkallat körkort backar in i en parkerad bil, tittar på bucklan och kör därifrån utan kontaktuppgifter. Bilägaren som lånat ut bilen kände till återkallelsen.",
      "question": "Vilka brott kan var och en ha begått? Räcker kollisionen för vårdslöshet?",
      "refs": [
        "TBL 1, 3 och 5 §§",
        "KKL 3:15",
        "BrB 1:2"
      ],
      "answer": [
        "Föraren. Kontrollera att återkallelsen gäller, att rätt behörighet saknas och att föraren känt till omständigheterna. Pröva olovlig körning, grovt brott. Att föraren granskar skadan och sedan lämnar talar för medvetenhet om olyckan. Utred smitning och eventuella senare kontaktförsök.",
        "Utlånaren. Utred vem som bestämde över bilen och om ägaren med uppsåt eller av oaktsamhet tillät obehörig körning. Det är en egen gärning enligt 3 § tredje stycket. Dokumentera de bådas berättelser separat."
      ],
      "emphasis": [
        "Föraren.",
        "Utlånaren."
      ],
      "alternative": "En mindre felbedömning vid backning behöver inte utgöra vårdslöshet i trafik. Utred sikt, fart, uppmärksamhet, varningar och konkret risktagande."
    },
    {
      "id": 11,
      "title": "Påsen och betalningen",
      "page": 22,
      "answerPage": 26,
      "scenario": "En patrull ser en person ta emot pengar och lämna en liten påse med misstänkt cannabis. Köparen säger att det är cannabis och att säljaren har fler påsar i jackan.",
      "question": "Vad får ni söka efter? Motivera eller avstyr en husrannsakan i säljarens bostad.",
      "refs": [
        "NSL 1 § 1 st. 1 och 5, 2 st. samt 2 §",
        "RB 27:1, 4 och 28:1, 11, 13"
      ],
      "answer": [
        "Misstänkt försäljning respektive innehav. Dokumentera utbytet och vem som faktiskt hade påsen. Köparens uppgift ger stöd åt iakttagelsen. Bedöm skälig misstanke individuellt. Försäljning omfattas inte av ringa brott. För köparen vägs art, mängd och övriga omständigheter in.",
        "För att söka fler påsar i säljarens jacka prövas kroppsvisitation enligt RB 28:11. Inhämta beslut eller ange konkret fara i dröjsmål. Pröva beslag av substans och relevanta föremål. Notera var varje fynd gjordes."
      ],
      "emphasis": [
        "Misstänkt försäljning respektive innehav.",
        ""
      ],
      "alternative": "Uppgifterna räcker inte för husrannsakan i bostaden. En konkret iakttagelse av nyss hämtade påsar därifrån kan ändra bedömningen. Pröva då syfte, anknytning, beslut och proportionalitet på nytt."
    },
    {
      "id": 12,
      "title": "Blodprovet",
      "page": 22,
      "answerPage": 26,
      "scenario": "Ett lagligt beslut om blodprov finns vid misstanke om ringa narkotikabrott. Personen spänner armarna och vrider kroppen. Efter en stund slappnar personen av och samarbetar.",
      "question": "Vilken punkt i PL 10 § gäller? Vad ändras om personen i stället angriper en kollega?",
      "refs": [
        "PL 8 och 10 § 1 st. 1, 3–4 och 2 st.",
        "BrB 24:1 och 5",
        "JO 1702-2024"
      ],
      "answer": [
        "Verkställighet av kroppsbesiktning. Pröva PL 10 § första stycket 4. Det krävs motstånd för våld mot person. Beskriv vad spänningen och vridningen innebär. Även vid faktiskt motstånd krävs att andra medel är otillräckliga och att våldet är försvarligt.",
        "När personen medverkar upphör behovet av våld för att övervinna motstånd. I JO 1702-2024 ansågs användning av elchockvapen för att få ett blodprov vid misstänkt ringa narkotikabrott oproportionerlig."
      ],
      "emphasis": [
        "Verkställighet av kroppsbesiktning.",
        ""
      ],
      "alternative": "Vid ett påbörjat eller överhängande brottsligt angrepp mot kollegan, pröva nödvärn till skydd för annan och PL 10 § första stycket 3. Gör en ny bedömning så snart angreppet upphör."
    }
  ]
};

export const topics = [
  {
    "page": 2,
    "category": "BESLUT PÅ PLATS",
    "topic": "Första besluten på plats",
    "title": "Vad behöver ni göra nu?",
    "intro": "Börja med liv, hälsa och skydd. Ange sedan syftet med varje åtgärd och vilken omständighet som ger stöd för just den.",
    "sections": [
      {
        "title": "Välj lagstöd efter uppgiften",
        "ref": "PL 8 § • RB 23:1–4",
        "paragraphs": [],
        "rows": [
          {
            "label": "Hjälpa någon",
            "text": "Det finns anledning att anta att någon där inne är medvetslös, avliden eller annars oförmögen att kalla på hjälp. Pröva tillträde enligt PL 21 §. Ett senare sök efter bevis kräver egen grund."
          },
          {
            "label": "Avvärja eller skydda",
            "text": "Pröva PL 13 § vid ordningsstörning, omedelbar ordningsfara eller behov att avvärja brott. Pröva LOB 1 § vid kvalificerad berusning och PL 12 § vid allvarlig, akut risk för en ung person."
          },
          {
            "label": "Utreda brott",
            "text": "Anledning att anta brott under allmänt åtal är huvudtröskeln för förundersökning (FU). En viss person behöver ännu inte kunna pekas ut. Utred även det som talar till personens fördel."
          },
          {
            "label": "Beröva friheten",
            "text": "Pröva RB 24:7 självständigt. Förhör, visitation och provtagning kan ha eget lagstöd. Behov av att få in någon till stationen är i sig inget gripandeskäl."
          }
        ]
      },
      {
        "title": "Rapportera och säkra det som kan gå förlorat",
        "ref": "PL 9 § • FUK 3 a §",
        "paragraphs": [
          "Rapportera brott under allmänt åtal till förman så snart det kan ske. Rapporteftergift kräver ett obetydligt brott i det enskilda fallet och uppenbart endast böter. Vidta möjliga utredningsåtgärder direkt. Anteckna vittnens kontaktuppgifter, första ord, tider, spår och kameror. Anmäl åtgärderna snarast till behörig FU-ledare."
        ],
        "rows": []
      },
      {
        "title": "När inleds förundersökningen?",
        "ref": "RB 23:3 första och sista st.",
        "paragraphs": [
          "En polis får hålla förhör och vidta relevanta utredningsåtgärder före formellt FU-beslut. När polisen själv beslutar om och verkställer tvångsmedel enligt RB 24–28 kap. inleds normalt FU. Undantag finns för RB 23:22, vissa förebyggande beslag enligt BrB 36:12 och när förutsättningar för rapporteftergift finns."
        ],
        "rows": []
      },
      {
        "title": "Säg beslutet högt",
        "ref": "Exempel på motivering",
        "paragraphs": [
          "”Hon går åter ut framför bilarna och kan inte stå utan stöd. Jag bedömer att berusningen gör henne farlig för sig själv. Jag omhändertar henne enligt 1 § LOB, begär vårdbedömning och anmäler beslutet till förman.”"
        ],
        "rows": []
      },
      {
        "title": "Dokumentera så att beslutet kan granskas",
        "ref": "PL 27–28 §§",
        "paragraphs": [
          "Ange beslutsfattare, grund, beslutstid, deltagare, berörd person, förlopp och tider. Beskriv motstånd, våld, skador, vård, underrättelser och när skälen upphörde. Fängsel kräver särskilt protokoll med skälen. För RB-åtgärder gäller också balkens protokollregler."
        ],
        "rows": []
      }
    ],
    "cases": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12
    ],
    "note": "PL = polislagen. FUK = förundersökningskungörelsen. BrB = brottsbalken."
  },
  {
    "page": 3,
    "category": "FRIHETSBERÖVANDE",
    "topic": "Gripande och häktningsskäl",
    "title": "Får patrullen gripa?",
    "intro": "Vid ett eget polisgripande ska det finnas skäl för anhållande och vara så brådskande att ett åklagarbeslut inte kan avvaktas.",
    "sections": [
      {
        "title": "1. Pröva huvudregeln",
        "ref": "RB 24:1, 24:6 och 24:7 första st.",
        "paragraphs": [
          "Sannolika skäl mot just personen. Brottet ska kunna ge fängelse i minst ett år, alltså ha ett straffmaximum på ett år eller mer. Pröva riskerna nedan, proportionalitet och om påföljden väntas stanna vid böter. Enbart böter utesluter häktning enligt 1 §. Säg varför det är bråttom. Polisen på plats fattar själv beslutet när personen är närvarande. Ett befäl kan inte beordra ett gripande i utevaro."
        ],
        "rows": []
      },
      {
        "title": "2. Konkretisera minst en risk",
        "ref": "RB 24:1 första st. 1–3",
        "paragraphs": [],
        "rows": [
          {
            "label": "1 Flyktfara",
            "text": "Risk att undandra sig lagföring eller straff. Exempelvis en nära förestående avresa med uttalad avsikt att hålla sig undan."
          },
          {
            "label": "2 Kollusionsfara",
            "text": "Risk att förstöra bevis eller annars försvåra utredningen. Exempelvis en konkret uppmaning till ett vittne att ändra berättelsen."
          },
          {
            "label": "3 Recidivfara",
            "text": "Risk för fortsatt brottslighet. Beskriv exempelvis upprepade angrepp och uttalade planer att återvända för att slå igen."
          }
        ]
      },
      {
        "title": "3. När finns en häktningspresumtion?",
        "ref": "RB 24:1 andra st. 1–3",
        "paragraphs": [
          "Häktning ska ske om det inte är uppenbart att skäl saknas vid minimistraff 1 år 6 månader eller mer, vid försök, förberedelse eller stämpling till brott med minimum minst 4 år samt vid grov fridskränkning, grov kvinnofridskränkning eller hedersförtryck. Pröva fortfarande misstanke, proportionalitet och brådska."
        ],
        "rows": []
      },
      {
        "title": "4. Pröva alternativa grunder var för sig",
        "ref": "RB 24:2–4 och 24:6 andra st.",
        "paragraphs": [
          "Oavsett brottets art kan 2 § tillämpas vid sannolika skäl om personen är okänd och vägrar ange namn och hemvist eller uppgiften kan antas vara falsk. Även avsaknad av hemvist i Sverige i kombination med konkret risk för undandragande genom utresa omfattas. Ett glömt id-kort räcker inte.",
          "Skälig misstanke. Utredningsanhållande kräver att förvar är av synnerlig vikt i väntan på ytterligare utredning. Ange vilka uppgifter ni snart kan få fram och varför förvar behövs under tiden. Beakta övriga häktningsvillkor och särskilda skyddsregler."
        ],
        "rows": []
      },
      {
        "title": "Envarsgripande är en egen prövning",
        "ref": "RB 24:7 andra st.",
        "paragraphs": [
          "Den som begått brott med fängelse i skalan får gripas på bar gärning eller flyende fot. Även den som är efterlyst för brott får gripas. Överlämna skyndsamt till närmaste polis. Pröva genast om frihetsberövandet ska fortsätta. För unga, se sidan 6."
        ],
        "rows": []
      }
    ],
    "cases": [
      1,
      5,
      6
    ],
    "note": "Polis griper, åklagare anhåller och domstol häktar. Se även JO 7539-2024."
  },
  {
    "page": 4,
    "category": "FÖRHÖR OCH RÄTTIGHETER",
    "topic": "Delgivning och 24:8-förhör",
    "title": "Från gripande till åklagare",
    "intro": "Håll isär beskedet vid gripandet, underrättelsen om misstanke och förhöret inför åklagarens beslut. Dokumentera tidpunkterna.",
    "sections": [
      {
        "title": "Direkt vid gripandet",
        "ref": "RB 24:8–9 och 24:21 a",
        "paragraphs": [
          "Ge genast besked om vilket brott misstanken avser och varför personen frihetsberövas. Anmäl frihetsberövandet skyndsamt till åklagare. Vänta inte rutinmässigt på förhöret. Tillgodose rätten att snarast få en närstående underrättad. FU-ledaren kan besluta om nödvändigt uppskov för att utredningen inte väsentligen ska försvåras. Vid invändning från den gripne krävs synnerliga skäl för underrättelse. För barn gäller LUL."
        ],
        "rows": []
      },
      {
        "title": "Muntlig misstankedelgivning",
        "ref": "RB 23:18 första st.",
        "paragraphs": [
          "”Du är skäligen misstänkt för misshandel. Misstanken gäller att du den 12 januari 2027 omkring klockan 19.10 på torget i Åmål medvetet slog Alex i ansiktet med knuten hand, vilket orsakade smärta och en sårskada. Har du förstått vad misstanken gäller?”"
        ],
        "rows": []
      },
      {
        "title": "Informera innan sakfrågorna",
        "ref": "RB 23:10 • FUK 12, 12 a och 12 c §§",
        "paragraphs": [
          "Vid skälig misstanke ska personen underrättas om misstanken när han eller hon hörs. Ge samtidigt begriplig information om försvarare, offentlig försvarare och kostnader, avstående och följder samt rätt att ändra sig. Ta upp ändrad misstanke, insyn, tolk och översättning. Förklara rätten att tiga och slippa bidra till utredningen av egen skuld. Kontrollera förståelse och dokumentera svaren. Den misstänkte har som huvudregel rätt att ha försvararen närvarande. Om rätten inte kan tillgodoses bör ni begränsa förhöret till kort delgivning och inställning, se JO 7539-2024.",
          "Ge tilläggsinformation till barn. Vid minimistraff på minst sex månader och straffbara försök, förberedelser eller stämpling till sådant brott, informera om möjlig strafflindring. Anhållen eller häktad ska utan dröjsmål få skriftlig rättighetsinformation."
        ],
        "rows": []
      },
      {
        "title": "Förhör så snart som möjligt",
        "ref": "RB 24:8 andra st.",
        "paragraphs": [
          "Åklagare eller behörig utsedd förhörsledare håller förhöret. Är personen anhållen i sin frånvaro gäller i stället RB 24:8 första stycket om förhör direkt efter verkställigheten. Klargör inställningen till brottsmisstanken och de omständigheter som åberopas för frihetsberövandet. Redovisa också friande uppgifter, försvararfrågan, ålder, hälsa, säkrade bevis och återstående risker. Åklagaren beslutar omedelbart efter förhöret om anhållande eller häver gripandet."
        ],
        "rows": []
      },
      {
        "title": "Om grunden faller före åklagarkontakten",
        "ref": "RB 24:8 tredje st.",
        "paragraphs": [
          "Polismyndigheten får häva gripandet om det uppenbart saknas skäl att fortsätta. Den polis som fattat gripandebeslutet får själv häva det på samma villkor endast i omedelbar anslutning till gripandet. Efter underrättelse ligger frågan hos åklagaren."
        ],
        "rows": []
      }
    ],
    "cases": [
      5,
      6
    ],
    "note": "Exemplet visar gärningen. Ge även full rättighetsinformation enligt aktuell FUK."
  },
  {
    "page": 5,
    "category": "UTREDNINGSÅTGÄRDER",
    "topic": "Tvångsmedel och beslag",
    "title": "Vilket tvångsmedel behövs?",
    "intro": "Formulera först vad ni söker, varför det har betydelse och var det kan finnas. Pröva därefter intrånget, beslutanderätten och brådskan.",
    "sections": [
      {
        "title": "Samma misstanke kan leda till olika beslut",
        "ref": "RB 28 kap.",
        "paragraphs": [],
        "rows": [
          {
            "label": "Kroppsvisitation 11 §",
            "text": "Vid anledning att anta ett brott med fängelse i skalan får ni för ett lagligt utredningsändamål söka i kläder, väskor och annat som en skäligen misstänkt bär med sig. För annan krävs synnerlig anledning att anta ett relevant fynd eller annan betydelse för utredningen."
          },
          {
            "label": "Kroppsbesiktning 12 §",
            "text": "Vid skälig misstanke om brott med fängelse i skalan kan kroppen undersökas eller prov tas, exempelvis blod eller urin, för relevant utredningsändamål. Åtgärden får inte medföra risk för framtida ohälsa eller skada."
          },
          {
            "label": "Husrannsakan 1–2 §§",
            "text": "För bevis i exempelvis en bostad eller sluten bil krävs enligt 1 § anledning att anta ett brott med fängelse i skalan. Hos annan än skäligen misstänkt krävs brott där, gripande av den misstänkte där eller synnerlig anledning att vänta relevant resultat. För att hitta en person gäller bl.a. 2 §. Hos en misstänkt får samtycke enbart åberopas om personen själv begärt husrannsakan."
          }
        ]
      },
      {
        "title": "Vem beslutar?",
        "ref": "RB 28:3 a–7, 9 och 13 §§",
        "paragraphs": [
          "Som huvudregel FU-ledare, åklagare eller rätt. Polis får vid fara i dröjsmål besluta i de vanliga fallen ovan. Beskriv vad som riskerar att gå förlorat under väntan. Husrannsakan kl. 21–06 kräver särskilt skäl. Mer omfattande visitation och besiktning ska ske inomhus i avskilt rum eller i annat lämpligt avskilt utrymme. Om annan än läkare utför åtgärden ska vittne närvara om möjligt. Blodprov tas av läkare eller legitimerad sjuksköterska. Beakta särskilt reglerna i 13 § tredje stycket om vem som får undersöka eller bevittna när den berörda är kvinna. För protokoll."
        ],
        "rows": []
      },
      {
        "title": "Beslag är ett eget beslut",
        "ref": "RB 27:1, 2, 4 och 13 §§",
        "paragraphs": [
          "Föremålet ska exempelvis skäligen kunna antas ha bevisvärde, ha frånhänts någon genom brott eller kunna förverkas. Beakta proportionalitet och beslagsförbud. Den som lagligen griper eller verkställer t.ex. visitation får beslagta påträffade föremål. Annars beslutar normalt FU-ledare eller åklagare, polis vid fara i dröjsmål med lagens undantag. Anmäl eget beslag skyndsamt för omedelbar prövning. Beskriv föremål, fyndplats och syfte i protokoll. Ge bevis på begäran."
        ],
        "rows": []
      },
      {
        "title": "Medtagande och kvarhållande",
        "ref": "RB 28:13 a • RB 23:8–9",
        "paragraphs": [
          "Polis får ta med personen till platsen för undersökningen. Visitation högst 3 + 3 timmar, besiktning 6 + 6. Förlängning kräver synnerliga skäl. För medtagande från en brottsplats till förhör gäller andra regler, se sidan 7. Avsluta direkt när ändamålet är uppnått."
        ],
        "rows": []
      }
    ],
    "cases": [
      8,
      11
    ],
    "note": "Behov av bevis ger inte i sig rätt att läsa innehållet i en beslagtagen telefon."
  },
  {
    "page": 6,
    "category": "UNGA LAGÖVERTRÄDARE",
    "topic": "Unga misstänkta, 15–18 år",
    "title": "När den misstänkte är 15–18 år",
    "intro": "Kontrollera åldern både vid gärningen och nu. De särskilda reglerna nedan avser främst den som ännu inte fyllt 18 år när åtgärden vidtas.",
    "sections": [
      {
        "title": "15–17 år under utredningen",
        "ref": "LUL 4–7, 14 och 23–24 §§",
        "paragraphs": [],
        "rows": [
          {
            "label": "Vuxenstöd 5 §",
            "text": "Vid skälig misstanke, underrätta genast vårdnadshavare eller annan med vård- och fostransansvar samt annan med fostrande roll och kalla till förhör. Undantag gäller vid konflikt med barnets bästa eller andra särskilda skäl. Gripande, anhållande eller häktning och skälen ska alltid meddelas en lämplig vuxen i lagens krets. FU-ledaren får besluta om uppskov om det krävs för att utredningen inte väsentligen ska försvåras. Underrätta och kalla genast när skälet upphör."
          },
          {
            "label": "Socialnämnd 6–7 §§",
            "text": "Vid skälig misstanke om brott med fängelse i skalan, underrätta genast socialnämnden. Ta med uppgift om medlingsfrågan och inställningen. Meddela även frihetsberövande och skäl. Socialtjänsten ska närvara vid förhör om det kan ske utan men för utredningen och särskilda skäl inte talar emot."
          },
          {
            "label": "Försvarare 24 §",
            "text": "Offentlig försvarare ska förordnas om det inte är uppenbart att behov saknas. FU-ledaren anmäler till rätten. Förklara handläggning, roller, närstående, närvaro i rätten, privatliv och klagomål på begripligt språk enligt FUK 12 §."
          },
          {
            "label": "Frihetsberövande 6 a och 23 §§",
            "text": "Anhållande och häktning kräver synnerliga skäl. Beakta det redan vid polisgripande enligt RB 24:7 första stycket. Vid risk för allvarligt men av häktning krävs enligt RB 24:4 normalt att det är uppenbart att betryggande övervakning inte kan ordnas. Polisarrest endast om absolut nödvändigt. Kontakta åklagare före 24:8-förhöret med gripet barn."
          }
        ]
      },
      {
        "title": "Kvarhållande för överlämnande",
        "ref": "LUL 14 §",
        "paragraphs": [
          "Vid kvarstående skälig misstanke får Polismyndigheten i de fall som räknas upp hålla kvar den unge enbart för skyndsam överlämning till lämplig vuxen. Vid beslut att inte anhålla krävs åklagarens bedömning om fortsatt skälig misstanke. Högst sex timmar efter det aktuella beslutet, förhöret eller frigivningsbeslutet."
        ],
        "rows": []
      },
      {
        "title": "Särskild skyndsamhet",
        "ref": "LUL 4 §",
        "paragraphs": [
          "Vid brott med fängelse i skalan, delge snarast när det kan ske utan men. FU och åtalsbeslut normalt inom sex veckor från delgivningen. Undantag i tredje stycket. Vid förhör med någon under 20 år, se även FUK 16 § om att underrätta socialnämnden i god tid vid antaget behov av ingripande."
        ],
        "rows": []
      },
      {
        "title": "På 18-årsdagen ändras reglerna",
        "ref": "FUK 19 a § • SoL 19 a kap.",
        "paragraphs": [
          "Från 2 januari 2027 ska polisen genast underrätta socialnämnden vid en 18–20-årings första skäliga misstanke om brott som kan ge fängelse. Vid antagen första sådan misstanke för barn eller 18–20-åring prövas allvarssamtal. Socialnämnden kallar normalt inom 24 timmar och håller samtalet inom 14 dagar. Polis medverkar normalt. Vid risk för att utredningen påverkas ska samtalet utebli. För ytterligare undantag, se 8 §."
        ],
        "rows": []
      }
    ],
    "cases": [
      1,
      6
    ],
    "note": "LUL = lagen med särskilda bestämmelser om unga lagöverträdare. Se JO 7539-2024."
  },
  {
    "page": 7,
    "category": "ORDNING OCH SÄKERHET",
    "topic": "Ordningsingripande, PL 13",
    "title": "PL 13 § i praktiken",
    "intro": "Beskriv beteendet och följden. Vem påverkas? Vad riskerar att hända om ni avstår? Vad är den minst ingripande åtgärd som räcker?",
    "sections": [
      {
        "title": "Tre ingångar enligt första stycket",
        "ref": "PL 8 och 13 §§",
        "paragraphs": [
          "Personen stör den allmänna ordningen genom sitt uppträdande eller utgör en omedelbar fara för ordningen. Ingripandet ska då vara nödvändigt för att upprätthålla den. En självständig grund är att åtgärden behövs för att avvärja en straffbelagd handling. Ett avslutat brott ger i sig inget sådant stöd."
        ],
        "rows": []
      },
      {
        "title": "Välj åtgärd",
        "ref": "PL 13 § första och andra st.",
        "paragraphs": [],
        "rows": [
          {
            "label": "Avvisa",
            "text": "Hindra tillträde eller uppmana personen att lämna det aktuella området eller utrymmet. Exempelvis kan personen själv gå därifrån."
          },
          {
            "label": "Avlägsna",
            "text": "För personen bort från platsen så långt det behövs. Ett mer långtgående bortförande kan i praktiken bli ett omhändertagande. Bedöm syfte, tid, avstånd och faktisk rörelsefrihet."
          },
          {
            "label": "Tillfälligt omhänderta",
            "text": "Endast om avvisande eller avlägsnande är otillräckligt. Ange konkret varför, exempelvis omedelbar återkomst och nya angreppsförsök. Varje mildare åtgärd behöver inte först ha prövats i praktiken."
          }
        ]
      },
      {
        "title": "Efter omhändertagandet",
        "ref": "PL 15–17 a och 27 §§",
        "paragraphs": [
          "Berätta skälet snarast. Anmäl skyndsamt till förman, som omedelbart prövar ett kvarstående omhändertagande. Förhör så snart som möjligt. Frige snarast efter förhöret. Under 18 år ska den unge skyndsamt överlämnas till lämplig vuxen eller socialtjänsten. Högst sex timmar från omhändertagandet. Förvar kräver behov för ordning eller säkerhet. Ingen under 15 år får tas i förvar enligt PL. Vid begäran eller andra skäl, underrätta närstående med de undantag som anges i 17 a §."
        ],
        "rows": []
      },
      {
        "title": "”Han gjorde inte som jag sa”",
        "ref": "HD B 6142-25 p. 14 • JO 5802-2025",
        "paragraphs": [
          "En vägran att lyda räcker i sig inte som ordningsstörning. Beskriv exempelvis att personen tränger sig in i ett pågående slagsmål och hindrar andra från att ta sig undan. För protokoll även över avvisande och avlägsnande."
        ],
        "rows": []
      },
      {
        "title": "När ni i stället behöver ett förhör",
        "ref": "RB 23:8 första st. och 9 §",
        "paragraphs": [
          "Den som befinner sig där ett brott förövas är på tillsägelse skyldig att följa med till omedelbart förhör. Vid vägran utan giltig orsak får personen tas med. Från 15 år är gränsen normalt sex timmar. Ytterligare sex bara för den som kan misstänkas om fortsatt tillgänglighet för förhör är av synnerlig vikt. Låt personen gå när förhöret är klart om annan grund saknas."
        ],
        "rows": []
      }
    ],
    "cases": [
      2,
      3
    ],
    "note": "Ska personen gripas gäller PL 18 §. Vid konkurrens med LOB, se sidan 8."
  },
  {
    "page": 8,
    "category": "ORDNING OCH SÄKERHET",
    "topic": "Berusning och vård, LOB",
    "title": "LOB och behovet av vård",
    "intro": "Berusningen ska göra att personen inte kan ta hand om sig själv eller annars utgör en fara för sig själv eller någon annan.",
    "sections": [
      {
        "title": "Var anträffas personen?",
        "ref": "LOB 1–2 §§ • FAP 023-1, 2 kap.",
        "paragraphs": [
          "Alkohol eller andra berusningsmedel omfattas. Beskriv exempelvis desorientering, fall, kyla eller trafikfara. LOB får inte användas där personen själv eller någon annan har sin bostad. I andra privata lokaler krävs att åtgärden är oundgängligen nödvändig. Om förutsättningarna är uppfyllda ska ni enligt föreskriften omhänderta, om inte särskilda skäl talar emot, exempelvis omedelbar och säker hjälp av en lämplig närstående."
        ],
        "rows": []
      },
      {
        "title": "När ska läkare undersöka personen?",
        "ref": "LOB 3 och 6 §§ • FAP 3 kap.",
        "paragraphs": [
          "Bedöm omedelbart vårdbehovet. Läkarundersökning krävs bland annat vid misstänkt sjukdom, befarad skallskada eller inre skada, mer än obetydlig kroppsskada, närhet till medvetslöshet, andningspåverkan eller svårförståeliga psykiska symtom. Larma ambulans vid akut tillstånd. Meddela förman genast och fortsätt tillsynen."
        ],
        "rows": []
      },
      {
        "title": "Beslut och tillsyn",
        "ref": "LOB 4–8 §§ • FAP 4–5 kap.",
        "paragraphs": [],
        "rows": [
          {
            "label": "Placering",
            "text": "Utnyttja vårdalternativ om det inte är olämpligt. Pröva annat tryggt omhändertagande och frigivning före kvarhållande. Förvar kräver att det är nödvändigt för ordning eller säkerhet."
          },
          {
            "label": "Förman och besked",
            "text": "Anmäl skyndsamt till förman för omedelbar prövning om åtgärden består. Informera den omhändertagne om skälet snarast. Ta ifrån personen berusningsmedel. Förman prövar förstöring eller återställande."
          },
          {
            "label": "Tillsyn",
            "text": "Fortlöpande tillsyn. Vid kraftig berusning högst 15 minuter mellan kontrollerna, oftare om det behövs. Tillkalla läkare eller för till sjukhus så snart tillståndet kräver det. Dokumentera förändringar."
          },
          {
            "label": "Frigivning",
            "text": "Frige så snart det kan ske utan men och skälen har upphört. Senast åtta timmar från omhändertagandet. Kortare tid därutöver endast när det uppenbart ligger i personens eget intresse. Ge råd vid stödbehov. För hemöverlämning krävs överenskommelse med närstående på plats och att ingen utsätts för fara."
          }
        ]
      },
      {
        "title": "När flera grunder är uppfyllda",
        "ref": "LOB 9 § • PL 18 §",
        "paragraphs": [
          "Ska personen gripas enligt RB 24 kap. får ni inte omhänderta eller hålla kvar enligt LOB eller PL 13 § andra stycket. Om både LOB och PL 13 § andra stycket är tillämpliga gäller LOB. Vårdbehovet kvarstår oavsett rättslig grund."
        ],
        "rows": []
      }
    ],
    "cases": [
      3
    ],
    "note": "LOB = lag (1976:511) om omhändertagande av berusade personer m.m."
  },
  {
    "page": 9,
    "category": "VISITATION OCH GENOMSÖKNING",
    "topic": "Visitation, PL 19 och 20 a",
    "title": "PL 19 § och 20 a §",
    "intro": "Är syftet säkerhet, identitet, att förebygga ett våldsbrott eller att hitta bevis? Svaret avgör vilken bestämmelse ni ska pröva.",
    "sections": [
      {
        "title": "I anslutning till ett lagligt ingripande",
        "ref": "PL 19 § första st. 1–2",
        "paragraphs": [
          "Den som med lagstöd grips, omhändertas eller avlägsnas får visiteras i nödvändig omfattning för att ta hand om vapen eller andra farliga föremål av säkerhetsskäl (1) eller fastställa identiteten (2). Ett rent avvisande finns inte i uppräkningen. Pröva behovet för varje syfte."
        ],
        "rows": []
      },
      {
        "title": "Självständigt förebyggande stöd",
        "ref": "PL 8 § • BrB 36:12",
        "paragraphs": [],
        "rows": [
          {
            "label": "Person 19 § 2 st. 1",
            "text": "Sök efter vapen eller farliga föremål lämpade för brott mot liv eller hälsa. Det ska kunna antas att föremålet kan förverkas. Konkretisera en stor eller kvalificerad risk för våldsbrott och personens koppling till den."
          },
          {
            "label": "Person 19 § 2 st. 2",
            "text": "Vid befarad egendomsskada måste det finnas särskild anledning att anta att personen bär ett lämpligt hjälpmedel. Det ska kunna antas bli förverkat. BrB 36:12 p. 2 kräver uppenbar anledning att befara sådan användning."
          },
          {
            "label": "Fordon eller båt 20 a §",
            "text": "Vapen eller andra farliga föremål för brott mot liv eller hälsa ska kunna antas påträffas och förverkas. Förklara kopplingen till fordonet eller båten. Paragrafen omfattar inte en allmän sökning efter narkotika eller stöldgods."
          }
        ]
      },
      {
        "title": "Pröva om uppgifterna räcker",
        "ref": "JO 9921-2025",
        "paragraphs": [
          "En patrull ser en tidigare dömd person vid en bil sent en kväll. Det räcker inte ensamt. En aktuell uppgift från ett ögonvittne om att personen just lagt ett järnrör i just den bilen inför en nära förestående uppgörelse förändrar riskbedömningen. Pröva person och bil var för sig."
        ],
        "rows": []
      },
      {
        "title": "När ett föremål hittas",
        "ref": "PL 27 § • RB 27:1 och 4 §§",
        "paragraphs": [
          "Anteckna underlaget som fanns före sökningen och resultatet, även om ni inte hittade något. Pröva beslag separat. Vid kniv på allmän plats, i fordon där eller på berört skolområde, pröva knivlagen 1 och 4 §§. Utred föremålets art, personens behov, om innehavet är befogat och om uppsåt eller oaktsamhet finns."
        ],
        "rows": []
      },
      {
        "title": "Om ni i stället söker bevis",
        "ref": "RB 28:1 och 11 §§",
        "paragraphs": [
          "Utredningssyfte kräver en egen prövning enligt RB. Beskriv det misstänkta brottet, personkopplingen och vilket fynd ni söker. Se sidan 5."
        ],
        "rows": []
      }
    ],
    "cases": [
      8
    ],
    "note": "Förverkande av särskilda brottsverktyg regleras i BrB 36:12 p. 1–2."
  },
  {
    "page": 10,
    "category": "VÅLDSANVÄNDNING",
    "topic": "Våldstrappan, PL 10 och 10 a",
    "title": "PL 10 § och våldstrappan",
    "intro": "Vilken laglig tjänsteåtgärd ska ni genomföra? Varför räcker andra medel inte? Vilket våld är försvarligt i just detta ögonblick?",
    "sections": [
      {
        "title": "Våldstrappan som tankestöd",
        "ref": "PL 8 och 10 §§",
        "paragraphs": [
          "Börja med närvaro, samtal och tydliga anvisningar när situationen medger det. Välj den minst ingripande verksamma åtgärden. Vid akut fara kan ni behöva agera direkt. Lagen kräver ingen fast ordning mellan hjälpmedel. Minska eller avsluta våldet när behovet ändras."
        ],
        "rows": []
      },
      {
        "title": "Vilken punkt i första stycket passar?",
        "ref": "PL 10 § första st. 1–7",
        "paragraphs": [],
        "rows": [
          {
            "label": "1 Våld eller hot",
            "text": "Polismannen möts av våld eller hot om våld."
          },
          {
            "label": "2 Frihetsberövande",
            "text": "Den som lagligen ska berövas friheten försöker undkomma eller polismannen möts annars av motstånd vid verkställigheten."
          },
          {
            "label": "3 Avvärjande",
            "text": "Avvärja en straffbelagd handling eller fara för liv, hälsa, värdefull egendom eller omfattande miljöskada."
          },
          {
            "label": "4 Verkställighet",
            "text": "Bland annat lagligt avvisande, avlägsnande, visitation, besiktning, beslag, RB-husrannsakan eller genomsökning på distans."
          },
          {
            "label": "5 Fordon",
            "text": "Lagligt stopp av fordon eller annat transportmedel, eller kontroll av fordon eller last."
          },
          {
            "label": "6 Tillträde m.m.",
            "text": "Exempelvis lagligt tillträde, avspärrning, stängning, utrymning och visst biträde vid myndighetsutövning."
          },
          {
            "label": "7 Övriga fall",
            "text": "Åtgärden är oundgängligen nödvändig för allmän ordning eller säkerhet och kan uppenbart inte genomföras utan våld."
          }
        ]
      },
      {
        "title": "Särskilt krav på motstånd",
        "ref": "PL 10 § andra st.",
        "paragraphs": [
          "För punkt 4 och 6 kräver våld mot person att polisen eller den som får biträde möts av motstånd. Att spjärna emot kan räcka. Beskriv vad personen faktiskt gör. Även om visst våld är tillåtet kan motståndet falla utanför brottet våldsamt motstånd. Pröva ett eventuellt brott separat enligt BrB 17:1–2 och 4."
        ],
        "rows": []
      },
      {
        "title": "Fängsel kräver egen prövning",
        "ref": "PL 10 a § p. 1–2 och 28 §",
        "paragraphs": [
          "När rörelsefriheten redan inskränks får fängsel användas vid våldsamt uppträdande om det är absolut nödvändigt för någons säkerhet till liv eller hälsa. Vid förflyttning i förvaringslokal, transport eller annan vistelse utanför lokalen krävs att det är nödvändigt av säkerhetsskäl. Ompröva löpande. Protokollför skälen."
        ],
        "rows": []
      }
    ],
    "cases": [
      12
    ],
    "note": "Se prop. 1983/84:111 s. 93–94 och 97 samt JO 1702-2024. Skjutvapen behandlas på s. 11."
  },
  {
    "page": 11,
    "category": "VÅLDSANVÄNDNING",
    "topic": "Laga befogenhet och nödvärn",
    "title": "Laga befogenhet och nödvärn",
    "intro": "Bestäm om ni verkställer en åtgärd, hindrar rymning eller möter ett angrepp. Händelsen kan byta karaktär på några sekunder.",
    "sections": [
      {
        "title": "Olika grunder har olika gränser",
        "ref": "PL 10 § • BrB 24 kap.",
        "paragraphs": [],
        "rows": [
          {
            "label": "Laga befogenhet PL 10 §",
            "text": "Laglig tjänsteåtgärd, tillämplig punkt, andra medel otillräckliga och våldet försvarligt. Exempelvis motstånd när ni griper någon."
          },
          {
            "label": "Redan frihetsberövad BrB 24:2",
            "text": "Vid rymning eller motstånd mot den som utövar uppsikt när ordningen ska hållas får försvarligt våld användas för att hindra rymningen eller upprätthålla ordningen."
          },
          {
            "label": "Nödvärn BrB 24:1",
            "text": "Gärningen får inte vara uppenbart oförsvarlig. Väg angreppet, det skyddade intresset och övriga omständigheter. Vanligast är påbörjat eller överhängande brottsligt angrepp på person eller egendom. Även hindrat återtagande på bar gärning, vissa intrång och vägran att lämna bostad efter tillsägelse omfattas."
          },
          {
            "label": "Nöd BrB 24:4",
            "text": "Vid annan fara för liv, hälsa, egendom eller annat viktigt rättsligt skyddat intresse får gärningen inte vara oförsvarlig. Väg faran mot skadan och omständigheterna i övrigt."
          }
        ]
      },
      {
        "title": "Hjälp och excess",
        "ref": "BrB 24:5–6",
        "paragraphs": [
          "Den som hjälper en berättigad person har samma rätt i de situationer som anges i 5 §. Excess kan i efterhand ursäkta ett överskridande om personen svårligen kunde besinna sig. Den ger ingen ytterligare befogenhet att planera för."
        ],
        "rows": []
      },
      {
        "title": "Skjutvapen har en egen lag sedan 1 juli 2026",
        "ref": "Lag (2025:1062) 2–4 §§",
        "paragraphs": [
          "Lagen ersätter skjutkungörelsen. Att rikta vapnet mot någon eller skjuta med ammunition som omfattas räknas som användning, med undantagen i 2 §. Pröva om det behövs för att 1) avvärja pågående eller överhängande svårare våld, 2) gripa någon eller hindra rymning för den som frihetsberövats för brott, om personen kan antas utgöra allvarlig fara för andra eller vapen används vid rymningen, eller 3) hindra påbörjad eller överhängande särskilt allvarlig straffbelagd gärning eller avvärja allvarlig och överhängande fara för liv eller hälsa. Beredskapsregeln i 3 § andra stycket medger endast riktande när det är nödvändigt för tillräcklig beredskap mot ett sådant angrepp som avses i punkt 1 från den personen."
        ],
        "rows": []
      },
      {
        "title": "Vid varje användning",
        "ref": "Lag (2025:1062) 4–8 §§",
        "paragraphs": [
          "Andra medel ska vara otillräckliga och användningen försvarlig. Väg syfte, fara och skaderisk även för omgivningen. Planera för att undvika användning och minimera skada. Före verkanseld, ge er till känna, varna och avlossa varningsskott om tid finns och det inte framstår som olämpligt eller verkningslöst. BrB 24 kap. kan prövas särskilt. Rapportera skyndsamt skriftligen."
        ],
        "rows": []
      }
    ],
    "cases": [
      12
    ],
    "note": "Se även PL 10 § tredje st. och BrB 24:2. För skjutvapen ska den fullständiga lagtexten läsas."
  },
  {
    "page": 12,
    "category": "TILLGREPPSBROTT",
    "topic": "Stöld och ringa stöld",
    "title": "Stöld eller ringa stöld?",
    "intro": "Fastställ vad som tagits och när tillgreppet fullbordades. Bedöm värdet och omständigheterna innan ni bestämmer graden.",
    "sections": [
      {
        "title": "Vad krävs för stöld?",
        "ref": "BrB 1:2 och 8:1–2",
        "paragraphs": [
          "Någon tar olovligen något som tillhör annan med uppsåt att tillägna sig det. Tillgreppet ska innebära skada. Utred besittningsändringen, rätten till föremålet och uppsåtet, även till skadan. En felregistrering i självskanning kan bero på ett misstag."
        ],
        "rows": []
      },
      {
        "title": "Grad och straffskala",
        "ref": "HD B 712-25 • BrB 8:1, 2 och 4",
        "paragraphs": [],
        "rows": [
          {
            "label": "Ringa stöld",
            "text": "Böter eller fängelse i högst sex månader. Vid vanliga butikstillgrepp är 1 500 kronor vägledande värdegräns. Gör alltid en helhetsbedömning."
          },
          {
            "label": "Stöld",
            "text": "Fängelse i högst två år. Även ett lägre värde kan leda hit om övriga omständigheter gör gärningen mer allvarlig."
          },
          {
            "label": "Grov stöld",
            "text": "Fängelse ett till sex år. Uppmärksamma särskilt bl.a. stöld av det någon bär på sig, systematik, särskild hänsynslöshet eller betydande värde."
          }
        ]
      },
      {
        "title": "Var stoppades kunden?",
        "ref": "RH 2007:10 • BrB 8:12 och 23:1",
        "paragraphs": [
          "I en självbetjäningsbutik med kassaspärr fullbordas ett tillgrepp normalt när hela kassaområdet passerats utan betalning. Klarlägg hur butiken faktiskt är utformad. En vara i fickan före kassan är inte i sig ett fullbordat brott. Försök till ringa stöld är inte straffbart. Försök till stöld kräver uppsåt, påbörjat utförande och normalt fara för fullbordan eller att faran uteblivit bara av tillfälliga skäl. Se även specialregeln om myndighetsåtgärd i BrB 23:1 andra stycket."
        ],
        "rows": []
      },
      {
        "title": "Butikskontrollanten håller kvar kunden",
        "ref": "RB 24:7–8 • RB 27:1 och 4 §§",
        "paragraphs": [
          "Fråga vem som såg vad, om sikten bröts, var kunden passerade och när gripandet skedde. Säkra prisunderlag, kvitto, film, kassaloggar och kundens egen förklaring. Dokumentera tid för gripande och överlämnande. Envarsgripande kan ske även vid fullbordad ringa stöld. En identifierad person med väntad bötespåföljd ska normalt inte förbli gripen. Pröva eventuellt beslag särskilt."
        ],
        "rows": []
      },
      {
        "title": "Motvärn kan ändra brottsrubriceringen",
        "ref": "BrB 8:5 andra och fjärde st.",
        "paragraphs": [
          "Om tjuven på bar gärning använder personvåld eller hot som innebär eller framstår som trängande fara mot den som vill återta varan, pröva rån. Vid en gärning av mindre allvarlig art bedöms i stället de ingående brotten. Klarlägg vem som ville återta vad."
        ],
        "rows": []
      }
    ],
    "cases": [
      1
    ],
    "note": "Kontrollera påståenden om betalning vid en annan kassa eller i en app."
  },
  {
    "page": 13,
    "category": "BROTT MOT PERSON",
    "topic": "Misshandel av normalgraden",
    "title": "Misshandel av normalgraden",
    "intro": "Vad gjorde personen, vilken effekt uppstod och vad omfattade uppsåtet? Smärta kan vara tillräcklig även när inga märken syns.",
    "sections": [
      {
        "title": "Uppsåt till gärning och följd",
        "ref": "BrB 1:2 och 3:5",
        "paragraphs": [
          "Pröva om någon uppsåtligen orsakat kroppsskada, sjukdom eller smärta eller försatt den andre i vanmakt eller liknande tillstånd. Utred t.ex. hur ett slag utdelades och vad den misstänkte förstod om risken för smärta. För likgiltighetsuppsåt krävs både riskinsikt och likgiltighet inför att följden skulle inträffa."
        ],
        "rows": []
      },
      {
        "title": "Hur allvarlig var gärningen?",
        "ref": "BrB 3:5–6 • NJA 2023 s. 560",
        "paragraphs": [],
        "rows": [
          {
            "label": "Ringa",
            "text": "Böter eller fängelse i högst sex månader. Pröva om våldet och följderna sammantaget varit lindriga. Ett enda slag behöver inte vara ringa."
          },
          {
            "label": "Normalgraden",
            "text": "Fängelse i högst två år. Ett hårt knytnävsslag i ansiktet med smärta och sårskada kan vara ett typfall. Bedöm hela förloppet."
          },
          {
            "label": "Grov",
            "text": "Fängelse i ett år och sex månader till sju år. Väg särskilt in livsfara, svår kroppsskada, allvarlig sjukdom, särskild hänsynslöshet eller råhet. Utred hur ett eventuellt tillhygge använts."
          },
          {
            "label": "Synnerligen grov",
            "text": "Fängelse sex till tolv år. Beakta särskilt bestående kroppsskada, synnerligt lidande eller synnerlig hänsynslöshet."
          }
        ]
      },
      {
        "title": "Frågor på plats",
        "ref": "RB 23:3–4 • FUK 3 a §",
        "paragraphs": [
          "Ordna vård vid behov. Håll isär de inblandade. Fråga var slaget träffade, hur det kändes, hur länge smärtan varade och om personen föll. Dokumentera även avsaknad av märken, skador på den misstänkte och möjliga alternativa skadeorsaker. Be om samtycke för skadefoto av målsäganden. Säkra vittnen, film och föremål med rätt lagstöd. Be parterna redogöra för varje våldshandling i tidsordning."
        ],
        "rows": []
      },
      {
        "title": "”Jag försvarade mig”",
        "ref": "BrB 24:1 och 6 §§",
        "paragraphs": [
          "Utred vem som började, om ett brottsligt angrepp var påbörjat eller överhängande och när det upphörde. Pröva varje moment. En avvärjande knuff och ett senare slag när angriparen gått därifrån kan få olika bedömning. Dokumentera sådant som stöder invändningen."
        ],
        "rows": []
      },
      {
        "title": "Om slaget missar eller uppsåt saknas",
        "ref": "BrB 3:8, 3:11 och 23:1",
        "paragraphs": [
          "Vid missat slag, pröva försök till misshandel som inte är ringa. Vid oaktsamhet, pröva vållande till kroppsskada eller sjukdom om skadan eller sjukdomen inte är ringa. Enbart oaktsamt orsakad smärta räcker inte för det brottet."
        ],
        "rows": []
      }
    ],
    "cases": [
      4,
      5
    ],
    "note": "Använd gärna delgivningsexemplet på sidan 4. Anpassa följden till era faktiska uppgifter."
  },
  {
    "page": 14,
    "category": "SKYDD OCH UTREDNING",
    "topic": "Våld i nära relation, VIN",
    "title": "Våld i nära relation",
    "intro": "VIN beskriver sammanhanget. Utred de konkreta gärningarna, skyddsbehovet och vad varje barn kan ha upplevt.",
    "sections": [
      {
        "title": "Säkra platsen och tala med parterna var för sig",
        "ref": "PL 9 och 21 §§ • ÅFS 2005:9, 6 §",
        "paragraphs": [
          "Ordna vård. Fråga om halsgrepp, dödshot, vapen, separation, tidigare händelser och var barnen är. Dokumentera spontana uppgifter ordagrant och skilj dem från egna iakttagelser. Rapportera misstänkt misshandel även om den utsatta avböjer anmälan. Vid våld eller hot om våld mot närstående eller tidigare närstående ska åklagare leda FU även utan skäligen misstänkt. Överlämna snarast."
        ],
        "rows": []
      },
      {
        "title": "Pröva brott var för sig",
        "ref": "BrB 3:5 och 4 kap.",
        "paragraphs": [],
        "rows": [
          {
            "label": "Enstaka händelse",
            "text": "Exempelvis misshandel, olaga tvång (4 §) eller olaga hot (5 §). För hot krävs hot om brottslig gärning som är ägnat att framkalla allvarlig rädsla för egen eller annans säkerhet till person, egendom, frihet eller frid."
          },
          {
            "label": "Grov fridskränkning 4 a § 1 st.",
            "text": "Närstående eller tidigare närstående. Varje gärning ska ingå i en upprepad integritetskränkning och gärningarna ska vara ägnade att allvarligt skada självkänslan. Kontrollera brottskatalogen på sidan 15."
          },
          {
            "label": "Grov kvinnofridskränkning 4 a § 2 st.",
            "text": "Samma rekvisit när en man utsätter en kvinna som han är eller varit gift med eller bor eller har bott med under äktenskapsliknande förhållanden. Båda fridskränkningsbrotten har straffskalan ett till sex års fängelse."
          }
        ]
      },
      {
        "title": "Vilka uppgifter riskerar att försvinna?",
        "ref": "RB 23:4 • FUK 3 a §",
        "paragraphs": [
          "Säkra iakttagelser från grannar och uppgifter om larmsamtal. Dokumentera skador på föremål, parternas skador med rätt stöd och vad var och en uppgett om tidigare datum. Bedöm om den misstänkte kan påverka berättelser eller återvända för att fortsätta våldet."
        ],
        "rows": []
      },
      {
        "title": "Barnet kan vara målsägande",
        "ref": "BrB 4:3 • FUK 17–18 och 20 §§",
        "paragraphs": [
          "Pröva barnfridsbrott när ett barn under 18 år sett eller hört straffbara moment i ett uppräknat brott, exempelvis misshandel, eller ett straffbart försök. Barnet ska vara närstående eller tidigare närstående till båda. Utred gärningspersonens uppsåt även till bevittnandet. Anteckna barnets plats, vad som kunde uppfattas och barnets egna ord. Undvik upprepade sakförhör. Fråga åklagaren om särskild företrädare när vårdnadshavaren misstänks eller kan ha en intressekonflikt."
        ],
        "rows": []
      },
      {
        "title": "Skydd även efter att patrullen lämnat",
        "ref": "FUK 13 a, 13 c och 13 f §§",
        "paragraphs": [
          "Gör individuell skyddsbedömning snarast. Barn som är målsägande har alltid särskilt skyddsbehov. Anmäl oro för barn genast, se sidan 15. Informera när aktuellt om målsägandebiträde, boende och kontaktförbud, som prövas av åklagare och kan avse gemensam bostad. Säkra en trygg kontaktväg. Underrätta vid behov målsäganden snarast vid avvikande eller hävt frihetsberövande."
        ],
        "rows": []
      }
    ],
    "cases": [
      5
    ],
    "note": "Se NJA 2025 s. 1037 I. Pröva kollusions- och recidivfara samt RB 24:1 andra st. 3."
  },
  {
    "page": 15,
    "category": "SKYDD OCH UTREDNING",
    "topic": "Hedersrelaterade brott",
    "title": "Hedersrelaterade brott",
    "intro": "Utred de konkreta handlingarna och motivet. Flera personer kan utöva kontroll, medverka eller själva behöva skydd.",
    "sections": [
      {
        "title": "Fråga enskilt och välj säker kontaktväg",
        "ref": "FUK 13 f § • PL 12 §",
        "paragraphs": [
          "Använd en oberoende tolk vid behov. Fråga vem som läser mobilen, kontrollerar passet, bestämmer över relationer och reagerar om samtalet blir känt. Dokumentera varje persons handling och uttalande. Gör en riskbedömning före familjekontakt. Kartlägg syskon, resmål, biljetter och tid för avresa."
        ],
        "rows": []
      },
      {
        "title": "Vilka rekvisit måste utredas?",
        "ref": "BrB 4 kap. • 29:2 p. 10",
        "paragraphs": [],
        "rows": [
          {
            "label": "Hedersförtryck 4 e §",
            "text": "Ett motiv ska ha varit att bevara eller återupprätta en persons, familjs, släkts eller liknande grupps heder. Varje gärning ska ingå i en upprepad integritetskränkning och gärningarna vara ägnade att allvarligt skada självkänslan. Ingen närståenderelation krävs. Straffet är fängelse ett till sex år."
          },
          {
            "label": "Brottskatalog 4 a och 4 e §§",
            "text": "Brott enligt BrB 3–6 eller 12 kap. eller 24 § kontaktförbudslagen, även medverkan och straffbara försök, förberedelser eller stämpling. En enstaka misshandel med hedersmotiv kan ge straffskärpning. Undvik att räkna samma motiv två gånger."
          },
          {
            "label": "Psykiskt våld 7 b §",
            "text": "Upprepade kränkningar genom bl.a. förödmjukelser, beskyllningar, nedsättande uttalanden eller otillbörliga hot, tvång eller övervakning. Även varaktig otillbörlig övervakning kan räcka. Förfarandet ska vara ägnat att allvarligt skada självkänslan. Högst fyra års fängelse."
          },
          {
            "label": "Äktenskap och resa 4 c–d och 10 §§",
            "text": "Utred tvång, vilseledande eller utnyttjad utsatthet vid äktenskapstvång och äktenskapsresebrott. Pröva särskilt barnäktenskapsbrott och äktenskapsresebrott mot barn. För barn kan även den som tillåter en sådan förbindelse eller resa i detta syfte omfattas. Pröva försök för sig vid avbruten resa."
          }
        ]
      },
      {
        "title": "Barn i fara eller nära förestående utresa",
        "ref": "SoL 19:1 första st. 15 • PL 12 §",
        "paragraphs": [
          "Anmäl genast till socialnämnden om ni i tjänsten får kännedom om eller misstänker att ett barn far illa. Vid uppenbar överhängande och allvarlig risk för hälsa eller utveckling får polisen omhänderta den som kan antas vara under 18 år för skyndsamt överlämnande. Välj socialnämnden när familjen utgör hotet. Kontakta socialjour direkt vid akut risk."
        ],
        "rows": []
      },
      {
        "title": "Vem beslutar om utreseförbud?",
        "ref": "Lag (2026:1600) 13:1–2, 6–7 och 18:1",
        "paragraphs": [
          "Från 1 januari 2027 gäller den nya vårdlagen. Vid påtaglig risk för utresa och angiven skada eller för resa i äktenskapssyfte beslutar förvaltningsrätten på socialnämndens ansökan. Vid sannolikt behov och när rättens beslut inte kan vänta får socialnämnden, i brådskande fall behörig ledamot, besluta tillfälligt. Beslutet gäller omedelbart."
        ],
        "rows": []
      }
    ],
    "cases": [
      7
    ],
    "note": "Prövande domstol kan också besluta tillfälligt. Patrullen beslutar inte om utreseförbud."
  },
  {
    "page": 16,
    "category": "TRAFIKBROTT",
    "topic": "Trafikbrott, TBL",
    "title": "Trafikbrott vid en vägkontroll",
    "intro": "Fastställ föraren, fordonet, platsen och färden. Ange vad ni faktiskt sett och hur just den körningen innebar en risk.",
    "sections": [
      {
        "title": "Från trafikförseelse till brott",
        "ref": "Lag (1951:649), TBL",
        "paragraphs": [],
        "rows": [
          {
            "label": "1 § 1 st. Vårdslöshet i trafik",
            "text": "Vägtrafikanten ska i väsentlig mån ha brustit i den omsorg och varsamhet som behövts för att förebygga olycka. Omfattar även spårvagnsförare och den som kör motordrivet fordon utanför väg. Dagsböter. En olycka bevisar inte i sig brott."
          },
          {
            "label": "1 § 2 st. Grov vårdslöshet",
            "text": "Vid förande av motordrivet fordon eller spårvagn krävs grov oaktsamhet eller uppenbar likgiltighet för andras liv eller egendom. Fängelse i högst två år."
          },
          {
            "label": "2 § Hindrande av trafik",
            "text": "Vägtrafikant eller spårvagnsförare hindrar eller stör i onödan och i väsentlig mån trafiken på väg. Böter. Tillämpas om gärningen inte är straffbelagd enligt 1 §."
          },
          {
            "label": "3 § 1 st. Olovlig körning",
            "text": "Uppsåtligt förande av körkortspliktigt fordon utan behörighet. Böter. Vid tidigare återkallat körkort, vanemässighet eller annars grovt brott kan fängelse i högst sex månader följa. Kontrollera delgivning, spärrtid och vad föraren visste."
          },
          {
            "label": "3 § 2–4 st. Villkor och tillåtande",
            "text": "Åsidosättande av föreskrift om rätten att köra och tillåtande av obehörig körning kan bestraffas även vid oaktsamhet. Böter. Utred vem som faktiskt kunde bestämma över användningen. Fjärde stycket utvidgar fordonskretsen."
          },
          {
            "label": "5 § Smitning",
            "text": "Delaktig i trafikolyckans uppkomst, även utan egen skuld. Pröva uppsåtligt undandragande från skäliga åtgärder, namn och hemvist eller upplysningar om händelsen. Böter eller fängelse högst sex månader, grovt högst ett år. Utred vad föraren märkt."
          }
        ]
      },
      {
        "title": "Stopp, behörighet och fortsatt färd",
        "ref": "PL 22 § • KKL 3:15, 5:7–8 och 7:4",
        "paragraphs": [
          "Ange om stoppet gäller t.ex. anledning att anta brott (1) eller föreskriven kontroll (4). Skilj glömt kort från saknad behörighet. Körkort ska omhändertas bl.a. vid tydliga tecken på påverkan eller om det på sannolika skäl kan antas bli återkallat enligt 5:3 p. 1 eller 4. Polismyndigheten eller åklagare kan besluta. Hindra fortsatt färd vid körning i strid med körkortslagen om det finns påtaglig trafikfara eller risk för andra svåra problem."
        ],
        "rows": []
      },
      {
        "title": "Förverkande av fordon",
        "ref": "TBL 7 § • RB 27:1 och 4 §§",
        "paragraphs": [
          "Fordon som använts vid brott kan förverkas om det behövs för att förebygga fortsatt sådan brottslighet och inte är uppenbart oskäligt. Beakta särskilt tidigare olovlig körning och rattfylleribrott i lagens fall. Utred ägare och brukare. Pröva beslag för sig."
        ],
        "rows": []
      }
    ],
    "cases": [
      9,
      10
    ],
    "note": "KKL = körkortslagen. Se även HD B 1170-05 och NJA 2025 s. 1037 II."
  },
  {
    "page": 17,
    "category": "TRAFIKBROTT",
    "topic": "Rattfylleri och provtagning",
    "title": "Rattfylleri och provtagning",
    "intro": "Knyt provet till rätt förare och färd. Dokumentera när personen körde, när provet togs och om något intag kan ha skett efteråt.",
    "sections": [
      {
        "title": "Motordrivet fordon eller spårvagn",
        "ref": "TBL 4 och 4 a §§",
        "paragraphs": [],
        "rows": [
          {
            "label": "Alkohol 4 § 1 st.",
            "text": "Minst 0,2 promille i blod eller 0,10 mg/l utandningsluft under eller efter färden till följd av alkoholintag före eller under körningen. Böter eller fängelse i högst sex månader."
          },
          {
            "label": "Narkotika 4 § 2 st.",
            "text": "Något narkotiskt ämne finns kvar i blodet under eller efter färden. Undantag för intag enligt behörig förskrivares ordination. Ett positivt urinprov bevisar inte i sig detta rekvisit. Samma straffskala."
          },
          {
            "label": "Kliniskt rattfylleri 4 § 3 st.",
            "text": "Så påverkad av alkohol eller annat medel att det kan antas att fordonet inte kan framföras på betryggande sätt. Kan gälla även ordinerad medicin eller alkohol under gränsvärdet. Samma straffskala."
          },
          {
            "label": "Grovt rattfylleri 4 a § 1–3",
            "text": "Helhetsbedömning. Särskilt minst 1,0 promille eller 0,50 mg/l, annars avsevärd påverkan eller påtaglig fara för trafiksäkerheten. Fängelse i högst två år. Flera grunder kan föreligga."
          }
        ]
      },
      {
        "title": "Utandningsprov på bilförare",
        "ref": "Lag (1976:1090) 1–3 §§",
        "paragraphs": [
          "2 § medger sållningsprov utan brottsmisstanke på eller nära kontrollplatsen. Instrumentet visar bara om ett gränsvärde passeras. Vid skälig misstanke och utredningsbetydelse prövas bevisprov enligt 1 §. Skydda mot allmän uppmärksamhet. Vid vägran eller oförmåga på grund av trafikolycka kan blodprov i särskilda fall tas enligt 3 §."
        ],
        "rows": []
      },
      {
        "title": "Ögonundersökning och blodprov",
        "ref": "SFS 2024:1231 och 1999:216",
        "paragraphs": [
          "Försökslagen 3–5 §§ medger yttre ögonundersökning av förare av motordrivet fordon utan brottsmisstanke. Syftet är att upptäcka påverkan av annat än alkohol. Undersök på eller nära kontrollplatsen. Skydda integriteten och använd endast tillåtna hjälpmedel. Se 6 § vid vägran eller olycksrelaterat hinder. Den äldre lagens 2–4 §§ gäller vid misstanke och utredningsbehov. Pröva i övrigt blodprov enligt RB 28:12–13."
        ],
        "rows": []
      },
      {
        "title": "Körning kan vara nära förestående",
        "ref": "PL 24 a–d §§",
        "paragraphs": [
          "När särskilda skäl visar risk för rattfylleri får ni tillfälligt ta nycklar eller annat som behövs för färden, vid behov fordonet. Nödvändig visitation eller genomsökning av fordonet får då ske för detta syfte. Anmäl skyndsamt till förman för omedelbar prövning. Avsluta när skälen faller, senast efter 24 timmar. Delge snarast berörda att egendomen kan förstöras eller säljas om den inte hämtas."
        ],
        "rows": []
      }
    ],
    "cases": [
      9
    ],
    "note": "TBL 4 § fjärde st. undantar vissa fordon avsedda att föras av gående från st. 1–2."
  },
  {
    "page": 18,
    "category": "NARKOTIKABROTT",
    "topic": "Narkotikabrott, NSL",
    "title": "Bruk, innehav eller försäljning?",
    "intro": "Knyt den misstänkta befattningen till en viss person och tid. Pröva varje sökning och provtagning mot det ni faktiskt vet.",
    "sections": [
      {
        "title": "Olovlig befattning med narkotika",
        "ref": "NSL 1–3 a och 8 §§",
        "paragraphs": [],
        "rows": [
          {
            "label": "1 § 1 st. 5 Bruk och innehav",
            "text": "Bruk avser konsumtion. För innehav, utred faktisk rådighet och kännedom om substansen. En påse i en gemensam bil kan tillhöra någon annan. Kontrollera klassificering och eventuell laglig ordination."
          },
          {
            "label": "1 § 1 st. 1–4 Annan hantering",
            "text": "Överlåtelse kan ske utan betalning. Bestämmelsen omfattar även framställning för missbruk, förvärv i överlåtelsesyfte samt angiven befattning med narkotika som inte är avsedd för eget bruk. Första styckets straff är fängelse i högst tre år."
          },
          {
            "label": "1 § 2–3 st. Handel",
            "text": "Försäljning eller annan befattning med narkotika avsedd att säljas samt vissa åtgärder ägnade att främja handeln, t.ex. att bjuda ut narkotika eller förmedla köparkontakter, ger fängelse i sex månader till tre år. Ringa brott enligt 2 § gäller bara första stycket."
          },
          {
            "label": "2–3 §§ Grad",
            "text": "Ringa brott bedöms efter art, mängd och övriga omständigheter. Böter eller fängelse i högst sex månader. Grovt brott ger två till sju år, synnerligen grovt sex till tio år. Beakta bl.a. mängd, organisation och farlighet."
          }
        ]
      },
      {
        "title": "Vilka omständigheter pekar ut personen?",
        "ref": "BrB 1:2 • NSL 3 a §",
        "paragraphs": [
          "Ange vad ni sett, när, på vilket avstånd och med vilken säkerhet. Utred alternativa förklaringar som sjukdom och läkemedel. Vanliga narkotikabrott kräver uppsåt. Vårdslöshet med narkotika gäller vid grov oaktsamhet enligt 1 § första stycket 1–4, andra eller tredje stycket. Ringa gärning enligt 3 a § är straffri."
        ],
        "rows": []
      },
      {
        "title": "Välj åtgärd efter bevistemat",
        "ref": "RB 27:1 och 4 • 28:1, 11–13 • NSL 7 §",
        "paragraphs": [
          "Bruk. Vid skälig misstanke, pröva om kroppsbesiktning behövs och är proportionerlig.",
          "Innehav. Pröva visitation för att hitta narkotika. Bostad eller bil. Gör en självständig prövning av husrannsakan. Förklara varför fynd kan väntas där. Protokollför beslag, förpackning, mängd och exakt fyndplats. Håll isär misstänkt substans och analyssvar."
        ],
        "rows": []
      },
      {
        "title": "En eller två gärningar?",
        "ref": "HD B 4368-16 p. 11",
        "paragraphs": [
          "Den som döms för innehav ska inte dessutom dömas för bruk av samma narkotika eller bruk ur samma innehav. Utred tid, parti och samband. Drograttfylleri kräver en egen prövning enligt TBL."
        ],
        "rows": []
      }
    ],
    "cases": [
      11,
      12
    ],
    "note": "NSL = narkotikastrafflagen (1968:64). Se JO 971-2015 och 1702-2024."
  }
];

export const sources = [
  {
    "page": 19,
    "category": "KÄLLOR OCH FÖRDJUPNING",
    "topic": "Lagar och föreskrifter",
    "title": "Lagar och föreskrifter",
    "intro": "Varje rad länkar till författningen. Kontrollera alltid om en paragraf har flera lydelser med olika datum för ikraftträdande.",
    "sections": [
      {
        "title": "Ingripande, utredning och straffansvar",
        "ref": "",
        "paragraphs": [],
        "rows": [
          {
            "label": "PL · 1984:387",
            "text": "Polislagen, särskilt 8–10 a, 12–22, 24 a–d och 27–28 §§",
            "url": "https://data.riksdagen.se/dokument/sfs-1984-387.html"
          },
          {
            "label": "RB · 1942:740",
            "text": "Rättegångsbalken, särskilt 23–24 och 27–28 kap.",
            "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/rattegangsbalk-1942740_sfs-1942-740/"
          },
          {
            "label": "BrB · 1962:700",
            "text": "Brottsbalken, särskilt 3, 4, 8, 23–24, 29 och 36 kap.",
            "url": "https://data.riksdagen.se/dokument/sfs-1962-700.html"
          },
          {
            "label": "FUK · 1947:948",
            "text": "Förundersökningskungörelsen, särskilt 3 a, 12–13 f och 16–20 §§",
            "url": "https://data.riksdagen.se/dokument/sfs-1947-948.html"
          },
          {
            "label": "LOB · 1976:511",
            "text": "Omhändertagande av berusade personer m.m.",
            "url": "https://data.riksdagen.se/dokument/sfs-1976-511.html"
          },
          {
            "label": "2025:1062",
            "text": "Polisens användning av skjutvapen, särskilt 2–8 §§",
            "url": "https://data.riksdagen.se/dokument/sfs-2025-1062.html"
          },
          {
            "label": "1988:254",
            "text": "Förbud beträffande knivar och andra farliga föremål, 1–4 §§",
            "url": "https://data.riksdagen.se/dokument/sfs-1988-254.html"
          }
        ]
      },
      {
        "title": "Unga, närstående och skydd",
        "ref": "",
        "paragraphs": [],
        "rows": [
          {
            "label": "LUL · 1964:167",
            "text": "Särskilda bestämmelser om unga lagöverträdare, 4–7, 14 och 23–24 §§",
            "url": "https://data.riksdagen.se/dokument/sfs-1964-167.html"
          },
          {
            "label": "SoL · 2025:400",
            "text": "Socialtjänstlagen, 19 kap. 1 § och 19 a kap. 1–8 §§",
            "url": "https://data.riksdagen.se/dokument/sfs-2025-400.html"
          },
          {
            "label": "2026:1600",
            "text": "Omhändertagande för vård av barn och unga, 13 och 18 kap.",
            "url": "https://data.riksdagen.se/dokument/sfs-2026-1600.html"
          },
          {
            "label": "1999:997",
            "text": "Särskild företrädare för barn, 1–2, 4 och 6 §§",
            "url": "https://data.riksdagen.se/dokument/sfs-1999-997.html"
          },
          {
            "label": "1988:688",
            "text": "Kontaktförbud, särskilt 1, 1 b, 7, 13 a och 24 §§",
            "url": "https://data.riksdagen.se/dokument/sfs-1988-688.html"
          }
        ]
      },
      {
        "title": "Trafik, provtagning och narkotika",
        "ref": "",
        "paragraphs": [],
        "rows": [
          {
            "label": "TBL · 1951:649",
            "text": "Straff för vissa trafikbrott, 1–5 och 7 §§",
            "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-1951649-om-straff-for-vissa-trafikbrott_sfs-1951-649/"
          },
          {
            "label": "KKL · 1998:488",
            "text": "Körkortslagen, 3 kap. 15 §, 5 kap. 3 och 7–9 §§ samt 7 kap. 4 §",
            "url": "https://data.riksdagen.se/dokument/sfs-1998-488.html"
          },
          {
            "label": "1976:1090",
            "text": "Alkoholutandningsprov, 1–3 §§",
            "url": "https://data.riksdagen.se/dokument/sfs-1976-1090.html"
          },
          {
            "label": "2024:1231",
            "text": "Försöksverksamhet med rutinmässiga ögonundersökningar i trafiken",
            "url": "https://data.riksdagen.se/dokument/sfs-2024-1231.html"
          },
          {
            "label": "1999:216",
            "text": "Ögonundersökning vid misstanke om vissa brott i trafiken",
            "url": "https://data.riksdagen.se/dokument/sfs-1999-216.html"
          },
          {
            "label": "NSL · 1968:64",
            "text": "Narkotikastrafflagen, särskilt 1–3 a och 6–8 §§",
            "url": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/narkotikastrafflag-196864_sfs-1968-64/"
          }
        ]
      }
    ],
    "cases": [],
    "note": "För januari 2027. Den 1 januari ersätts LVU (1990:52) av lag (2026:1600). Den 2 januari börjar bl.a. FUK 19 a § och SoL 19 a kap. gälla. Läs övergångsbestämmelserna vid äldre ärenden. Källorna ovan öppnas hos Sveriges riksdag."
  },
  {
    "page": 20,
    "category": "KÄLLOR OCH FÖRDJUPNING",
    "topic": "Praxis och vägledning",
    "title": "Praxis och vägledning",
    "intro": "Tryck på en rad för att läsa källan. HD:s avgöranden vägleder rättstillämpningen. JO granskar myndigheter och uttalar sig om hur de bör agera.",
    "sections": [
      {
        "title": "Domstolsavgöranden",
        "ref": "",
        "paragraphs": [],
        "rows": [
          {
            "label": "HD B 712-25",
            "text": "Värdegränsen vid vanliga butikstillgrepp, 1 500 kronor.",
            "url": "https://www.domstol.se/hogsta-domstolen/nyheter/2025/10/vardegransen-mellan-stold-och-ringa-stold-vid-butikstillgrepp-har-bestamts-till-1-500-kr/"
          },
          {
            "label": "RH 2007:10",
            "text": "Hovrättsfall om ett ingripande i kassaområdet.",
            "url": "https://lagen.nu/dom/rh/2007%3A10"
          },
          {
            "label": "NJA 2023 s. 560",
            "text": "Fruktkniven. Gränsen mellan misshandel och grov misshandel.",
            "url": "https://www.domstol.se/hogsta-domstolen/avgoranden2/2023/123181/"
          },
          {
            "label": "HD B 367-24 och B 2043-24",
            "text": "Rapporteringsskyldighet vid våld och förföljande av moped.",
            "url": "https://www.domstol.se/nyheter/2025/11/b-367-24-och-b-2043-24/"
          },
          {
            "label": "HD B 6142-25, p. 14",
            "text": "Vad kan anses vara en störning av allmän ordning?",
            "url": "https://rattspraxis.etjanst.domstol.se/api/v1/bilagor/190%2F3b%2Fed%2F3bedb1ed-c907-448a-b519-487c3f2f97d0"
          },
          {
            "label": "HD B 4368-16, p. 11",
            "text": "Om narkotika som både har innehafts och brukats.",
            "url": "https://www.domstol.se/globalassets/filer/domstol/hogstadomstolen/avgoranden/2017/b-4368-16.pdf"
          },
          {
            "label": "HD B 1170-05",
            "text": "Vårdslöshet i trafik och tillfällig ouppmärksamhet.",
            "url": "https://www.domstol.se/globalassets/filer/domstol/hogstadomstolen/avgoranden/2007/b-1170-05.pdf"
          }
        ]
      },
      {
        "title": "Justitieombudsmannen (JO)",
        "ref": "",
        "paragraphs": [],
        "rows": [
          {
            "label": "Dnr 7539-2024",
            "text": "Eget gripandebeslut, brådska och kontakt med åklagare.",
            "url": "https://www.jo.se/app/uploads/resolve_pdfs/1870934_7539-2024.pdf"
          },
          {
            "label": "Dnr 5802-2025",
            "text": "Mildare åtgärder vid ordningsingripande enligt PL 13 §.",
            "url": "https://www.jo.se/app/uploads/resolve_pdfs/2077761_5802-2025.pdf"
          },
          {
            "label": "Dnr 9921-2025",
            "text": "Krav på konkret risk vid sökande efter vapen.",
            "url": "https://www.jo.se/app/uploads/2025/12/inspektion-av-polismyndigheten-polisomrade-kalmar-kronoberg-lokalpolisomrade-vaxjo-den-1921-november-2025-dnr-9921-2025.pdf"
          },
          {
            "label": "Dnr 971-2015",
            "text": "Misstanke om bruk och kopplingen till en bostad.",
            "url": "https://www.jo.se/app/uploads/resolve_pdfs/898302_971-2015.pdf"
          },
          {
            "label": "Dnr 1702-2024",
            "text": "Oproportionerligt våld i samband med blodprov.",
            "url": "https://www.jo.se/app/uploads/resolve_pdfs/1756989_1702-2024.pdf"
          }
        ]
      },
      {
        "title": "Föreskrifter, förarbeten och praktiskt stöd",
        "ref": "",
        "paragraphs": [],
        "rows": [
          {
            "label": "FAP 023-1",
            "text": "RPSFS 2000:57 om LOB, vård, tillsyn och frigivning.",
            "url": "https://polisen.se/4f2da6c24c40f45137bc30fbf264097a/siteassets/forfattningssamling/fap-nummer/fap023-01-rpsfs2000-57/"
          },
          {
            "label": "ÅFS 2005:9, 6 §",
            "text": "Förundersökningsledning vid våld mot närstående.",
            "url": "https://www.aklagare.se/globalassets/dokument/afs-forfattningssamling-enbart-konsoliderade/afs-2005-09.pdf#page=2"
          },
          {
            "label": "Prop. 1983/84:111",
            "text": "Förslag till polislag m.m., särskilt s. 93–94 och 97.",
            "url": "https://data.riksdagen.se/dokument/G703111"
          },
          {
            "label": "Prop. 2020/21:170",
            "text": "Barn som bevittnar brott, särskilt s. 63–65.",
            "url": "https://data.riksdagen.se/fil/E630C2EA-2423-41BC-B62D-2C625A592BD8"
          },
          {
            "label": "Polismyndigheten",
            "text": "Polisens rätt att använda skjutvapen från 1 juli 2026.",
            "url": "https://polisen.se/om-polisen/polisens-arbete/polisens-befogenheter/polisens-ratt-att-anvanda-skjutvapen/"
          },
          {
            "label": "Polismyndigheten",
            "text": "Förstahandsåtgärder vid brott i nära relation.",
            "url": "https://polisen.se/utsatt-for-brott/polisanmalan/hat-hot-och-vald/vald-i-nara-relationer/brott-i-nara-relationer/"
          },
          {
            "label": "Myndighetsgemensam vägledning",
            "text": "Hedersrelaterad brottslighet, skydd och val av tolk.",
            "url": "https://catalog.lansstyrelsen.se/store/27/resource/178"
          }
        ]
      }
    ],
    "cases": [],
    "note": "Läs äldre material med dagens lagtext. Använd äldre avgöranden för den rättsfråga de behandlar. Kontrollera straffskalor, paragrafnummer och befogenheter mot sidan 19. ÅFS 2005:9 gäller på övningsdagen och ersätts den 1 februari 2027."
  }
];
