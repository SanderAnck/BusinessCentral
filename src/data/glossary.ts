// Woordenlijst "Functioneel ↔ Technisch".
// `functioneel` = hoe je het als consultant kent, `technisch` = hoe het in AL/BC heet.
export interface Term {
  id: string;
  term: string;
  functioneel: string;
  technisch: string;
  uitleg: string;
  module: number;
}

export const glossary: Term[] = [
  { id: 'extensie', term: 'Extensie', functioneel: 'Maatwerk of add-on', technisch: '.app-pakket', uitleg: 'Een afzonderlijk pakket met AL-objecten dat bovenop BC wordt geïnstalleerd, zonder de standaardcode te wijzigen.', module: 1 },
  { id: 'pte', term: 'PTE', functioneel: 'Klantspecifiek maatwerk', technisch: 'Per-Tenant Extension', uitleg: 'Een extensie die je voor één klant (tenant) maakt. Object-ID\'s in de range 50000–99999.', module: 1 },
  { id: 'appsource', term: 'AppSource-app', functioneel: 'Add-on van een ISV', technisch: 'AppSource extension', uitleg: 'Een extensie die via de Microsoft-marktplaats verdeeld wordt, na een technische validatie door Microsoft.', module: 1 },
  { id: 'base-app', term: 'Base Application', functioneel: 'Standaard BC', technisch: 'Microsoft_Base Application.app', uitleg: 'De app van Microsoft met alle standaardfunctionaliteit: verkoop, aankoop, financiën, voorraad enzovoort.', module: 1 },
  { id: 'system-app', term: 'System Application', functioneel: 'Technische basisdiensten', technisch: 'Microsoft_System Application.app', uitleg: 'Herbruikbare technische modules van Microsoft, zoals e-mail, telemetrie en environment-informatie.', module: 1 },
  { id: 'service-tier', term: 'Service tier', functioneel: 'De BC-server', technisch: 'Business Central Server (NST)', uitleg: 'De serverlaag die de AL-code uitvoert, tussen de client en de database.', module: 1 },
  { id: 'tenant', term: 'Tenant', functioneel: 'De klantomgeving bij Microsoft', technisch: 'Microsoft Entra-tenant', uitleg: 'De organisatie van de klant in Microsoft 365/Entra. Eén tenant kan meerdere BC-environments hebben.', module: 1 },
  { id: 'environment', term: 'Environment', functioneel: 'Productie- of testomgeving', technisch: 'Production / Sandbox environment', uitleg: 'Een afzonderlijke BC-installatie binnen een tenant, met eigen database, versie en extensies.', module: 1 },
  { id: 'sandbox', term: 'Sandbox', functioneel: 'Testomgeving', technisch: 'environmentType = Sandbox', uitleg: 'Een environment om te testen en te ontwikkelen. Enkel hier mag je vanuit VS Code publiceren.', module: 1 },
  { id: 'company', term: 'Company', functioneel: 'Bedrijf', technisch: 'Company / CompanyName()', uitleg: 'Een bedrijf binnen een environment. De meeste tabellen bewaren data per company.', module: 1 },
  { id: 'cal', term: 'C/AL', functioneel: 'Het oude NAV-maatwerk', technisch: 'C/AL in C/SIDE (legacy)', uitleg: 'De vroegere programmeertaal en ontwikkelomgeving van NAV, waarin je de standaardcode zelf aanpaste. Vervangen door AL.', module: 1 },
  { id: 'table', term: 'Table', functioneel: 'Tabel (bv. Klant)', technisch: 'table 18 Customer', uitleg: 'Een object dat de structuur van data vastlegt: velden, keys en tabeltriggers.', module: 1 },
  { id: 'page-card', term: 'Card page', functioneel: 'Kaart (bv. Klantenkaart)', technisch: 'PageType = Card', uitleg: 'Een pagina die één record toont, met FastTabs. De Klantenkaart is page 21 "Customer Card".', module: 1 },
  { id: 'page-list', term: 'List page', functioneel: 'Lijst / overzicht', technisch: 'PageType = List', uitleg: 'Een pagina die meerdere records in rijen toont. De klantenlijst is page 22 "Customer List".', module: 1 },
  { id: 'posten', term: 'Entry-tabellen', functioneel: 'Postenoverzicht (bv. klantposten)', technisch: 'Cust. Ledger Entry, G/L Entry, …', uitleg: 'Tabellen met geboekte posten. Ze worden door boekingsroutines gevuld en zelden rechtstreeks gewijzigd.', module: 1 },
  { id: 'boekingsgroep', term: 'Boekingsgroep', functioneel: 'Productboekingsgroep', technisch: 'Gen. Prod. Posting Group-tabel', uitleg: 'Een gewone setup-tabel. Het veld op de artikelkaart is een TableRelation naar die tabel.', module: 1 },
  { id: 'codeunit', term: 'Codeunit', functioneel: 'Proces of routine (bv. boeken)', technisch: 'codeunit 80 "Sales-Post"', uitleg: 'Een object met alleen logica (procedures), zonder eigen scherm of data.', module: 1 },
  { id: 'report', term: 'Report', functioneel: 'Rapport of batchverwerking', technisch: 'report-object', uitleg: 'Een object dat data ophaalt en afdrukt (met layout) of verwerkt (processing-only).', module: 1 },
  { id: 'tableextension', term: 'TableExtension', functioneel: 'Extra veld op een standaardtabel', technisch: 'tableextension … extends Customer', uitleg: 'Voegt velden, keys of triggercode toe aan een bestaande tabel, zonder die tabel te wijzigen.', module: 1 },
  { id: 'pageextension', term: 'PageExtension', functioneel: 'Extra veld of actie op een standaardpagina', technisch: 'pageextension … extends "Customer Card"', uitleg: 'Voegt velden, acties of code toe aan een bestaande pagina.', module: 1 },
  { id: 'enum', term: 'Enum', functioneel: 'Keuzelijst (bv. Documenttype)', technisch: 'enum-object', uitleg: 'Een vaste lijst waarden die je via een enumextension kan uitbreiden. Vervangt het oude Option-type.', module: 1 },
  { id: 'event', term: 'Event', functioneel: 'Een haakje in het standaardproces', technisch: 'Event publisher / subscriber', uitleg: 'Een punt in de code waar extensies kunnen inhaken, bijvoorbeeld net voor het boeken van een verkooporder.', module: 1 },
  { id: 'dependency', term: 'Dependency', functioneel: 'Vereiste andere app', technisch: 'dependencies in app.json', uitleg: 'Een app waarvan jouw extensie afhangt. Zonder die app kan jouw extensie niet geïnstalleerd worden.', module: 1 },
  { id: 'vscode', term: 'VS Code', functioneel: 'De ontwikkelomgeving', technisch: 'Visual Studio Code', uitleg: 'De gratis editor van Microsoft waarin je AL schrijft, met de AL Language-extensie.', module: 2 },
  { id: 'al-language', term: 'AL Language-extensie', functioneel: 'De AL-tools in VS Code', technisch: 'ms-dynamics-smb.al', uitleg: 'De VS Code-extensie van Microsoft met de AL-compiler, IntelliSense, de debugger en de AL-commando\'s.', module: 2 },
  { id: 'command-palette', term: 'Command Palette', functioneel: 'Het centrale menu', technisch: 'Ctrl+Shift+P', uitleg: 'Het zoekvenster waarin je elk commando van VS Code en de AL-extensie start.', module: 2 },
  { id: 'al-go', term: 'AL: Go!', functioneel: 'Nieuw project starten', technisch: 'AL: Go!-commando', uitleg: 'Maakt een nieuw AL-project aan met app.json, launch.json en een voorbeeldbestand.', module: 2 },
  { id: 'app-json', term: 'app.json', functioneel: 'De identiteitskaart van de app', technisch: 'manifest van de extensie', uitleg: 'Bevat id, naam, publisher, versie, ID-ranges, dependencies en de runtime-versie.', module: 2 },
  { id: 'launch-json', term: 'launch.json', functioneel: 'Naar welke omgeving publiceer ik?', technisch: '.vscode/launch.json', uitleg: 'Configuratie die zegt met welke sandbox VS Code verbindt bij publiceren en debuggen.', module: 2 },
  { id: 'id-range', term: 'idRanges', functioneel: 'Nummerreeks voor objecten', technisch: '"idRanges": [{ "from": 50100, "to": 50199 }]', uitleg: 'De object-ID\'s die jouw extensie mag gebruiken. Voor een PTE ligt die tussen 50000 en 99999.', module: 2 },
  { id: 'runtime', term: 'Runtime', functioneel: 'Versie van de AL-taal', technisch: '"runtime" in app.json', uitleg: 'Bepaalt welke AL-taalfuncties je mag gebruiken. Elke BC-release heeft een bijhorende runtime-versie.', module: 2 },
  { id: 'symbols', term: 'Symbols', functioneel: 'De "inhoudstafel" van BC', technisch: '.alpackages/*.app', uitleg: 'Metadata van de apps waarvan je afhangt (objecten, velden, procedures, events). Nodig om te compileren.', module: 2 },
  { id: 'publish', term: 'Publiceren', functioneel: 'Maatwerk installeren', technisch: 'F5 / Ctrl+F5', uitleg: 'Compileren, het .app-pakket naar de sandbox sturen en installeren.', module: 2 },
  { id: 'breakpoint', term: 'Breakpoint', functioneel: 'Pauzeknop in de code', technisch: 'F9 in VS Code', uitleg: 'Een markering waarop de debugger de uitvoering stopt, zodat je variabelen kan bekijken.', module: 2 },
  { id: 'snapshot', term: 'Snapshot debugging', functioneel: 'Een fout bij de klant naspelen', technisch: 'snapshotInitialize in launch.json', uitleg: 'Neemt een opname van een sessie (ook in productie) die je achteraf stap voor stap in VS Code afspeelt.', module: 2 },
  { id: 'intellisense', term: 'IntelliSense', functioneel: 'Automatisch aanvullen', technisch: 'Ctrl+Space', uitleg: 'Suggesties voor velden, procedures en properties terwijl je typt.', module: 2 },
  { id: 'snippet', term: 'Snippet', functioneel: 'Sjabloon', technisch: 'ttable, tpage, tcodeunit, …', uitleg: 'Een stukje sjablooncode dat je invoegt door een kort woord te typen en Tab of Enter te drukken.', module: 2 },
  { id: 'al-explorer', term: 'AL Explorer', functioneel: 'Objectbrowser', technisch: 'AL: Open AL Explorer', uitleg: 'Een venster in VS Code om alle objecten, events en API\'s uit je project en symbols te doorzoeken.', module: 2 },
  { id: 'go-to-definition', term: 'Go to Definition', functioneel: 'Naar de bron springen', technisch: 'F12', uitleg: 'Springt naar de plek waar een object, veld of procedure gedefinieerd is, ook in de code van Microsoft.', module: 2 },
];
