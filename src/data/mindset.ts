import type { Localized } from './site';

export const mindset: { title: Localized; text: Localized }[] = [
  {
    title: { de: 'Ich lerne am Projekt', en: 'I learn by building' },
    text: {
      de: 'Neue Werkzeuge probiere ich in kleinen Projekten aus, bevor sie in größere kommen. Beispiele sind Electron, Prisma oder die OpenAI API.',
      en: 'I try out new tools in small projects before they go into larger ones. Examples are Electron, Prisma and the OpenAI API.',
    },
  },
  {
    title: { de: 'Ich baue so, dass andere weiterarbeiten können', en: 'I build so that others can pick up the work' },
    text: {
      de: 'Bei der Digital Rally habe ich einheitliche Dokumentationsrichtlinien eingeführt, um die Einarbeitungszeit zu verkürzen. Bei sfm-it habe ich die technische Dokumentation aufgebaut, damit Wissen im Team wiederauffindbar bleibt.',
      en: 'At Digital Rally I introduced consistent documentation guidelines to shorten onboarding time. At sfm-it I set up the technical documentation so that knowledge in the team stays easy to find.',
    },
  },
  {
    title: { de: 'Qualität gehört zum Bauen dazu', en: 'Quality is part of building' },
    text: {
      de: 'Tests und automatisierte CI-Pipelines habe ich bei der Digital Rally aufgebaut und ausgebaut. Bei sfm-it habe ich eine CI-Pipeline implementiert, die Fehler früh sichtbar macht. Für mich gehört beides zum Standard.',
      en: 'At Digital Rally I set up and expanded tests and automated CI pipelines. At sfm-it I implemented a CI pipeline that surfaces errors early. To me, both are standard practice.',
    },
  },
  {
    title: { de: 'Ich komme aus der Praxis', en: 'I have a hands-on background' },
    text: {
      de: 'Aus Lager und Logistik kenne ich Abläufe, Zeitdruck und Verantwortung. Ich erkläre lieber, was ich gebaut habe und wo es schwierig war, als alles glatt darzustellen.',
      en: 'From warehouse and logistics work I know processes, time pressure and responsibility. I would rather explain what I built and where it got difficult than make everything look smooth.',
    },
  },
];
