import type { Project } from './types'

export const projects: Project[] = [
  {
    title: 'Closing coordination dashboard',
    stack: [
      { label: 'Built with', value: 'React, TypeScript' },
      { label: 'AI', value: 'Anthropic API' },
      { label: 'Deployed', value: 'Vercel' },
      { label: 'Status', value: 'Live' },
    ],
    body: [
      "Real estate closings run on a sequence of documents, dates and handoffs between parties who don't share a system. Things slip because nobody owns the whole picture, and the person who notices is usually the client.",
      'I built a dashboard that tracks a closing end to end, with an AI layer that reads the incoming detail and produces a plain summary of where a file actually stands and what is outstanding. It replaced the mental checklist I had been carrying with something a person could open and understand in ten seconds.',
    ],
    outcome: {
      lead: 'Shared publicly and picked up by the CEO of Ownright',
      rest: ', a Canadian real estate law firm working on the same problem from the legal side.',
    },
    link: 'https://ownright-dashboard.vercel.app',
  },
  {
    title: 'Operations platform on Microsoft Power Platform',
    stack: [
      { label: 'Data', value: 'SharePoint Lists' },
      { label: 'Automation', value: 'Power Automate' },
      { label: 'Interface', value: 'Power Apps' },
      { label: 'Reporting', value: 'Power BI' },
      { label: 'AI', value: 'Python digest, Anthropic API' },
    ],
    body: [
      "An operations workflow held together by spreadsheets, email threads and one person's memory. Status was only knowable by asking, which meant it was usually out of date by the time anyone acted on it.",
      'I designed and built a connected system on the Microsoft stack: structured data in SharePoint Lists, automated workflows handling the repetitive movement between steps, a Power Apps interface so capture happened once at the source, and Power BI reporting on top. A Python digest with an AI integration summarises activity into something readable rather than another dashboard to interpret.',
    ],
    outcome: {
      lead: 'Manual tracking removed entirely.',
      rest: ' The point was never the tooling. It was that entering information once, in the place the work already happens, is the only version people stick with.',
    },
  },
]
