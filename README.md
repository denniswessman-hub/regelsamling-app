# Regelsamlingen

En mobilanpassad, installerbar webbapp för iPhone, Android och dator.

**Öppna appen:** https://denniswessman-hub.github.io/regelsamling-app/

- Fritextsökning med markering av sökord och stöd för citattecken.
- Sök lagrum som `PL 13`, `RB 24:8` och `BrB 24 kap. 1 §`.
- Rullistor för författning och kapitel.
- Läs hela bestämmelsen och öppna dess officiella källa.
- Spara lagrum lokalt på enheten.
- Installerbar PWA med offlinecache efter en komplett första hämtning.
- Mörkt läge som standard, med sparat val av ljust eller mörkt läge.
- Orange och blå accenter, anpassade för mobil och större skärm.
- Uppdateringsknapp som hämtar senaste publicerade appversion och laddar om utan att radera bokmärken eller filter.

## Slutövningen · vecka 2

[Öppna Slutövningen](https://denniswessman-hub.github.io/regelsamling-app/#vy=slutovning) för att träna ingripandejuridik i yttre tjänst. Utgå från en ny händelse den **12 januari 2027**. Studiematerialets kontrolldatum är 27 december 2026. Lagtextsamlingen har kvar sitt eget kontrolldatum.

- Träna i par med automatisk växling av roller eller skriv ett eget svar. Minutklockan är frivillig.
- Välj bland 12 fiktiva fall. Jämför med svarsförslaget och en alternativ tolkning, markera fall att repetera och följ dina framsteg.
- [Sök i 17 teoriavsnitt](https://denniswessman-hub.github.io/regelsamling-app/#vy=slutovning&del=teori) eller [öppna källorna](https://denniswessman-hub.github.io/regelsamling-app/#vy=slutovning&del=kallor). Sidnumren följer studieunderlaget. Källänkarna kräver internet.

Markeringar sparas lokalt i webbläsaren. Fritextsvar skickas ingenstans och försvinner vid byte av fall eller omladdning.

## Inför aspiranten

Övningsdelen finns i menyn eller via [direktlänken](https://denniswessman-hub.github.io/regelsamling-app/#vy=aspirant). Välj område och pröva fiktiva fall med facit och officiella källor: PL 13, 19 och 20 a §§, LPT 47 §, LOB samt alkohollagen. Fallens lagkällor kontrollerades den 21 december 2026; den befintliga lagtextsamlingen är oförändrad.

## Innehåll

Appen bygger på **Regelsamling_uppdaterad_2026-11-17.pdf**, 334 sidor, med kontrolldatum **17 november 2026**. Den omfattar 44 författningsurval och 5 polisföreskrifter, med övergångsbestämmelser och tidsmarkeringar från underlaget.

Urvalet utgår från Regelsamling 2023-1, sammanställd av Mikael Thoudal. Författningstexternas primärkällor är Riksdagen, Regeringskansliet och Polismyndigheten. Källänk finns vid varje lagrum.

Detta är ett **fristående studieverktyg**, inte en publikation från Polismyndigheten. Innehållet uppdateras inte automatiskt. Fyra interna dokument (PM 2022:27, PM 2019:11, PM 2017:05, PM 2017:48) kunde inte versionsverifieras och återges inte som gällande interna rutiner. Se informationen i appen.

Författningstext i ett daterat urval ersätter inte kontroll av rättskällor, ikraftträdande och övergångsbestämmelser i ett enskilt ärende.

## Installation på mobil

**iPhone:** Öppna i Safari → Dela → Lägg till på hemskärmen.  
**Android/Samsung:** Öppna webbläsarens meny → Installera app / Lägg till på hemskärmen.

Offline fungerar när appen har laddat ned samtliga appfiler. Enheten kan rensa webbdata. Officiella källänkar kräver internet.

## Utveckling och publicering

Ingen pakethämtning eller byggprocess behövs. HTML, CSS och JavaScript körs direkt i webbläsaren.

```sh
npm start
npm test
```

GitHub Pages publicerar rotmappen från grenen `main`. `.nojekyll` markerar statisk publicering.

- `assets/regelsamling.json`: strukturerad källtext.
- `core.mjs`: sökning och textmarkering.
- `slutovning.mjs`, `slutovning-data.mjs` och `slutovning.css` innehåller träningsvyn och dess underlag.
- `app.mjs`: gränssnitt, filter, läsvy och lokala bokmärken.
- `scripts/import-source.mjs`: konvertering från det kontrollerade PDF-underlagets strukturerade källfiler.
- `sw.js`: offlinecache. Ändra cacheversionen vid publicerade innehållsuppdateringar.
- `tests/core.test.mjs`: meningsfulla sök- och innehållskontroller.

Vid en juridisk uppdatering ska underlaget först verifieras mot officiella källor. Uppdatera sedan data, kontrolldatum, cacheversion och testfall. Publicera aldrig enbart en ny datumetikett på oförändrat underlag.

## Integritet

Sökningar och sparade lagrum behandlas i webbläsaren. Ingen analyskod, ingen egen databas och inget konto krävs. Besök och filhämtning hanteras av GitHub Pages enligt GitHubs villkor.
