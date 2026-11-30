import type { Localized, Tone } from './site';

export interface Contribution {
  term: Localized;
  text: Localized;
}

export interface CareerEntry {
  tone: Tone;
  /** Beginn als 'YYYY-MM'. Optional: fehlt er, wird nur "aktuell" angezeigt. */
  start?: string;
  /** Ende als 'YYYY-MM'. Fehlt bei der aktuellen Station. */
  end?: string;
  current?: boolean;
  title: Localized;
  org: string;
  /** Kurzbeschreibung des Unternehmens (nur Erfahrung-Karte). */
  orgNote?: Localized;
  location?: Localized;
  /** Kleines Etikett neben dem Titel in der Timeline. */
  badge?: Localized;
  /** Kurzfassung für die Timeline. */
  summary?: Localized;
  tags?: string[];
  /** Nur Stationen mit diesem Block erscheinen unter "Erfahrung". */
  experience?: {
    tasks: Localized<string[]>;
    contributions?: Contribution[];
  };
}

export const career: CareerEntry[] = [
  {
    tone: 'blue',
    start: '2026-06',
    current: true,
    title: { de: 'Fullstack-Entwickler', en: 'Full-stack developer' },
    org: 'sfm-it GmbH',
    orgNote: { de: 'IT- und Cybersecurity-Unternehmen', en: 'IT and cybersecurity company' },
    location: { de: 'Deggendorf', en: 'Deggendorf' },
    summary: {
      de: 'Business-Anwendungen mit DevExpress XAF (Blazor Server, EF Core): Fachlogik, Fehleranalyse und Stabilisierung. Dazu technische Dokumentation und CI-Pipeline aufgebaut.',
      en: 'Business applications with DevExpress XAF (Blazor Server, EF Core): business logic, troubleshooting and stabilisation. Also set up technical documentation and a CI pipeline.',
    },
    tags: ['C#', '.NET', 'DevExpress XAF', 'Blazor Server', 'EF Core', 'CI'],
    experience: {
      tasks: {
        de: [
          'Entwicklung und Weiterentwicklung von Business-Anwendungen mit DevExpress XAF (Blazor Server, EF Core)',
          'Umsetzung von Fachlogik in Business Objects, Controllern, Actions und angepassten Views',
          'Fehleranalyse und Stabilisierung bestehender Anwendungen (Debugging im XAF-Lebenszyklus, ObjectSpace, Application Model)',
        ],
        en: [
          'Building and extending business applications with DevExpress XAF (Blazor Server, EF Core)',
          'Implementing business logic in business objects, controllers, actions and customised views',
          'Troubleshooting and stabilising existing applications (debugging in the XAF lifecycle, ObjectSpace, Application Model)',
        ],
      },
      contributions: [
        {
          term: { de: 'Dokumentation', en: 'Documentation' },
          text: {
            de: 'Technische Dokumentation aufgebaut, damit Wissen im Team nachvollziehbar und wiederauffindbar bleibt',
            en: 'Set up technical documentation so that knowledge in the team stays traceable and easy to find',
          },
        },
        {
          term: { de: 'Pipeline', en: 'Pipeline' },
          text: {
            de: 'CI-Pipeline implementiert, die Fehler früh sichtbar macht, bevor sie in Produktion gelangen',
            en: 'Implemented a CI pipeline that surfaces errors early, before they reach production',
          },
        },
        {
          term: { de: 'Clean Code', en: 'Clean code' },
          text: {
            de: 'Saubere, lesbare Codebasis mit klaren Namen und kleinen, gut testbaren Einheiten gefördert',
            en: 'Promoted a clean, readable codebase with clear names and small, easily testable units',
          },
        },
        {
          term: { de: 'Projektstruktur', en: 'Project structure' },
          text: {
            de: 'Klare, einheitliche Projektstruktur eingeführt, die das Einarbeiten und Erweitern erleichtert',
            en: 'Introduced a clear, consistent project structure that makes onboarding and extending easier',
          },
        },
        {
          term: { de: 'Vorgehen in der Entwicklung', en: 'Development process' },
          text: {
            de: 'Strukturiertes Vorgehen etabliert, von der Analyse über die Umsetzung bis zum Review',
            en: 'Established a structured process, from analysis through implementation to review',
          },
        },
      ],
    },
  },
  {
    tone: 'blue',
    start: '2024-09',
    end: '2026-05',
    title: { de: 'Software-Entwickler', en: 'Software developer' },
    org: 'Digital Rally GmbH',
    location: { de: 'Plattling', en: 'Plattling' },
    summary: {
      de: 'Full-Stack mit Vue und React, CI-Pipelines, Testinfrastruktur, Dokumentationsrichtlinien.',
      en: 'Full-stack development with Vue and React, CI pipelines, test infrastructure, documentation guidelines.',
    },
    tags: ['Vue', 'React', 'TypeScript', 'Prisma', 'Electron', 'CI/CD'],
    experience: {
      tasks: {
        de: [
          'Eigenverantwortliche Konzeption und Entwicklung responsiver Webanwendungen mit Vue und React, von UI/UX über das Frontend bis zum Backend',
          'Aufbau und Verwaltung automatisierter CI-Pipelines',
          'Ausbau der Testinfrastruktur und der Softwarequalität',
          'Einheitliche Dokumentationsrichtlinien, um die Einarbeitungszeit zu verkürzen',
        ],
        en: [
          'Independently designing and building responsive web applications with Vue and React, from UI/UX through the frontend to the backend',
          'Setting up and maintaining automated CI pipelines',
          'Expanding the test infrastructure and improving software quality',
          'Consistent documentation guidelines to shorten onboarding time',
        ],
      },
    },
  },
  {
    tone: 'green',
    start: '2022-09',
    end: '2024-07',
    title: { de: 'Staatliche Wirtschaftsschule (EDV)', en: 'Staatliche Wirtschaftsschule (state business school, IT track)' },
    org: 'Deggendorf',
    summary: {
      de: 'Java, Python, SAP, Netzwerktechnik, Linux- und Windows-Administration, Wirtschaftsinformatik, IT-Projektmanagement.',
      en: 'Java, Python, SAP, networking, Linux and Windows administration, business informatics, IT project management.',
    },
  },
  {
    tone: 'neutral',
    start: '2021-12',
    end: '2024-07',
    title: { de: 'Fachlagerist', en: 'Warehouse operator' },
    org: 'Bauzentrum Otto Zillinger',
    location: { de: 'Osterhofen', en: 'Osterhofen' },
    badge: { de: 'ab 09/2022 Minijob', en: 'Minijob from 09/2022' },
    summary: {
      de: 'Bis September 2022 in Vollzeit, danach im Minijob neben der Schule.',
      en: 'Full-time until September 2022, then a part-time job (Minijob) alongside school.',
    },
  },
  {
    tone: 'green',
    start: '2017-09',
    end: '2020-07',
    title: { de: 'Ausbildung Fachkraft für Lagerlogistik', en: 'Apprenticeship as warehouse logistics specialist' },
    org: 'HIRSCHVOGEL',
    location: { de: 'Bayern', en: 'Bavaria' },
  },
];
