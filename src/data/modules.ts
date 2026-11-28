// Overzicht van alle modules. `gepland` = aantal hoofdstukken in het curriculum,
// zodat de app kan tonen wat er nog komt in een volgende fase.
export interface ModuleInfo {
  nr: number;
  titel: string;
  kort: string;
  beschrijving: string;
  gepland: number;
  fase: number;
}

export const modules: ModuleInfo[] = [
  { nr: 0, titel: 'Welkom', kort: 'Welkom', beschrijving: 'Hoe deze app werkt en wat je nodig hebt om te starten.', gepland: 2, fase: 1 },
  { nr: 1, titel: 'Fundamenten', kort: 'Fundamenten', beschrijving: 'Architectuur, extensies en objecttypes. Bewust kort.', gepland: 5, fase: 1 },
  { nr: 2, titel: 'Visual Studio Code & tooling', kort: 'VS Code', beschrijving: 'Je werkplaats: VS Code, de AL-extensie, app.json, publiceren en debuggen.', gepland: 8, fase: 1 },
  { nr: 3, titel: 'AL-taal, de basis', kort: 'AL-basis', beschrijving: 'Syntax, variabelen, procedures, triggers, lussen en codeunits.', gepland: 8, fase: 2 },
  { nr: 4, titel: 'Data: Tables & Records', kort: 'Tables', beschrijving: 'Tabellen, TableExtensions, record-functies, FlowFields en keys.', gepland: 8, fase: 2 },
  { nr: 5, titel: 'UI: Pages', kort: 'Pages', beschrijving: 'Paginatypes, layout, PageExtensions, actions en Role Centers.', gepland: 7, fase: 2 },
  { nr: 6, titel: 'Bedrijfslogica & events', kort: 'Events', beschrijving: 'Events, de boekingsroutine, interfaces, foutafhandeling en permissions.', gepland: 8, fase: 2 },
  { nr: 7, titel: 'Rapporten & data-uitwisseling', kort: 'Rapporten', beschrijving: 'Reports, layouts, XMLports en Query-objecten.', gepland: 6, fase: 3 },
  { nr: 8, titel: "API's & integraties", kort: "API's", beschrijving: 'OData, API v2.0, OAuth, custom API pages, HttpClient en JSON.', gepland: 10, fase: 3 },
  { nr: 9, titel: 'Kwaliteit, lifecycle & DevOps', kort: 'DevOps', beschrijving: 'Conventies, analyzers, upgrades, Git, AL-Go, testen en telemetrie.', gepland: 8, fase: 3 },
  { nr: 10, titel: 'AI & Copilot', kort: 'AI', beschrijving: 'GitHub Copilot voor AL en Copilot-features in BC.', gepland: 3, fase: 4 },
  { nr: 11, titel: 'De consultant met technische bagage', kort: 'Consultant', beschrijving: 'Code lezen, specs schrijven, impactanalyses en inschattingen.', gepland: 5, fase: 4 },
  { nr: 12, titel: 'Eindproject: Klantloyaliteit', kort: 'Eindproject', beschrijving: 'Bouw stap voor stap een volledige extensie.', gepland: 5, fase: 4 },
];

export const getModule = (nr: number) => modules.find((m) => m.nr === nr)!;
