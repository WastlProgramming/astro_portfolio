import type { Localized, Tone } from './site';

export interface Project {
  id: string;
  tone: Tone;
  /** Karte über die volle Breite des Rasters. */
  wide?: boolean;
  badge?: 'live' | 'hobby' | 'dev';
  name: string;
  meta: Localized;
  /** Mit vorangestelltem "Aufgabe:". */
  task?: Localized;
  /** Freitext ohne "Aufgabe:", für Projekte ohne Details. */
  description?: Localized;
  tags?: string[];
  challenge?: Localized;
  learning?: Localized;
  /** Live-Adresse. */
  url?: string;
  /** Quellcode. */
  github?: string;
  /** Slug des Blog-Beitrags zum Projekt, je Sprache. */
  post?: Localized;
}

export const projects: Project[] = [
  {
    id: "shotpost",
    tone: "amber",
    wide: true,
    badge: "dev",
    name: "ShotPost",
    meta: {
      de: "Desktop-App · Open Source",
      en: "Desktop app · open source",
    },
    task: {
      de: "Schießergebnisse aus der Datenbank einer Meyton-Anlage (SSMDB2) lesen und automatisch an einen eigenen Server übertragen, zum Beispiel an die Vereinshomepage.",
      en: "Read shooting results from the database of a Meyton range system (SSMDB2) and send them automatically to your own server, for example the club website.",
    },
    tags: ["C#", ".NET 10", "Avalonia UI", "MVVM", "Dapper", "MariaDB", "SQLite", "GitHub Actions"],
    challenge: {
      de: "Die Datenbank gehört dem Hersteller, kennt ihre eigene Version nicht und darf nicht verändert werden. Die App muss mit mehreren Schemaständen umgehen, nur lesen und trotzdem wissen, was schon gesendet wurde.",
      en: "The database belongs to the vendor, does not know its own version and must not be changed. The app has to cope with several schema versions, only read, and still know what has already been sent.",
    },
    learning: {
      de: "Mein erstes eigenes Projekt in C#/.NET außerhalb des Berufs. Statt nach Versionsnummern zu fragen, prüft die App, welche Spalten vorhanden sind. Den Sync-Stand hält ein lokaler SQLite-Store, damit ein Lauf jederzeit wiederholbar ist, ohne doppelt zu senden.",
      en: "My first personal project in C#/.NET outside of work. Instead of asking for version numbers, the app checks which columns exist. A local SQLite store keeps the sync state, so a run can be repeated at any time without sending anything twice.",
    },
    github: "https://github.com/Devroots-Site/ShotPost",
    post: {
      de: "shotpost-meyton-ergebnisse-automatisch-uebertragen",
      en: "shotpost-syncing-meyton-results",
    },
  },
  {
    id: "sv",
    tone: "green",
    wide: true,
    badge: "live",
    name: "Schützenverein Tannenzapfen",
    meta: {
      de: "Vereinshomepage · produktiv",
      en: "Club website · in production",
    },
    task: {
      de: "Homepage für einen Schützenverein bauen und produktiv bereitstellen.",
      en: "Build a website for a shooting club and put it into production.",
    },
    tags: ["Vue", "TypeScript", "Node.js"],
    challenge: {
      de: "Die Seite sollte für Vereinsmitglieder ohne technischen Hintergrund verständlich sein und sich ohne mich pflegen lassen.",
      en: "The site had to be understandable for club members without a technical background and maintainable without me.",
    },
    learning: {
      de: "Ein Projekt im echten Betrieb verlangt andere Entscheidungen als eine Übung: Inhalte müssen leicht änderbar sein, und Rückmeldungen aus dem Verein zählen mehr als meine Vorlieben beim Code.",
      en: "A project in real use calls for different decisions than an exercise: content has to be easy to change, and feedback from the club counts more than my preferences in the code.",
    },
    url: "https://schuetzenverein-tannenzapfen.de/#/",
  },
  {
    id: "root",
    tone: "amber",
    name: "Rootlink",
    meta: {
      de: "Eigenes Projekt",
      en: "Personal project",
    },
    description: {
      de: "Eigenes Projekt. Details folgen.",
      en: "Personal project. Details to follow.",
    },
  },
  {
    id: "nfc",
    tone: "green",
    badge: "hobby",
    name: "NFC Scanner Simulator",
    meta: {
      de: "Werkzeug zum Testen",
      en: "Testing tool",
    },
    task: {
      de: "Einen NFC-Scanner als Desktop-App simulieren, damit sich NFC-Funktionen ohne Hardware testen lassen.",
      en: "Simulate an NFC scanner as a desktop app so that NFC features can be tested without hardware.",
    },
    tags: ["TypeScript", "React", "Electron", "Socket.IO"],
    challenge: {
      de: "Das Verhalten eines echten Scanners nachbilden, ohne dass der Rest der Anwendung den Unterschied merkt.",
      en: "Reproduce the behaviour of a real scanner without the rest of the application noticing the difference.",
    },
    learning: {
      de: "Wer Hardware simulieren kann, testet früher und unabhängiger. Ich habe dabei Electron und Socket.IO genauer kennengelernt.",
      en: "If you can simulate hardware, you test earlier and more independently. Along the way I got to know Electron and Socket.IO in more detail.",
    },
    github: "https://github.com/Devroots-Site/nfcSimulator",
  },
  {
    id: "coffee",
    tone: "green",
    wide: true,
    badge: "hobby",
    name: "Coffee Digital",
    meta: {
      de: "Hackathon · Team",
      en: "Hackathon · team",
    },
    task: {
      de: "Mein erstes Hackathon-Projekt. Im Team eine digitale Bestelloberfläche für einen Kaffeeshop bauen, unter Zeitdruck.",
      en: "My first hackathon project. Build a digital ordering interface for a coffee shop as a team, under time pressure.",
    },
    tags: ["TypeScript", "React", "Tailwind CSS", "Hono", "Prisma", "PostgreSQL"],
    challenge: {
      de: "In kurzer Zeit gemeinsam ein lauffähiges Ergebnis liefern: Aufgaben aufteilen, Prioritäten setzen, auf Vollständigkeit verzichten.",
      en: "Deliver a working result together in a short time: split up tasks, set priorities, accept that it won't be complete.",
    },
    learning: {
      de: "Bei einem Hackathon zählt ein funktionierender Kern mehr als ein vollständiger Plan. Ich habe gesehen, wie Teamarbeit unter Zeitdruck läuft.",
      en: "At a hackathon a working core counts more than a complete plan. I saw how teamwork works under time pressure.",
    },
    github: "https://github.com/Mansi1/digital-coffee",
  },
];
