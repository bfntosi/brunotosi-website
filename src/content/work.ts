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
    title: 'Reporting model for an internal AI program',
    stack: [
      { label: 'Data', value: 'SharePoint Lists' },
      { label: 'Provisioning', value: 'PnP PowerShell' },
      { label: 'Transform', value: 'Power Query, Excel' },
      { label: 'Model', value: 'Power BI, DAX' },
      { label: 'Data', value: 'Synthetic, generated in Python' },
      {
        label: 'Repo',
        value: 'github.com/bfntosi/maple-tower-ai-ops',
        href: 'https://github.com/bfntosi/maple-tower-ai-ops',
      },
    ],
    body: [
      'An organization runs an internal AI program. Initiatives get funded, vendors get contracted, requests pile up from business units who want something built. Then someone asks how the program is doing, and the answer lives in whichever spreadsheet the person running it happens to own.',
      'I built the reporting layer for that end to end, on a tenant with no premium licensing. Five SharePoint Lists as the foundation, provisioned with a PnP PowerShell script rather than by hand. Power Query pulling into three Excel workbooks for budget, vendor spend and ROI. Then a Power BI model on the same source, star schema, dedicated calendar and business unit dimensions, every relationship audited rather than eyeballed.',
      'Most of the interesting work was about what the data could not support. The business unit dimension is built separately because the initiatives table only knows seven of the nine units, so letting it act as the authority would quietly drop two. One relationship is left inactive on purpose to kill an ambiguous filter path. Workshops cannot join on business unit at all, because the source records how many units attended and not which ones, so it connects on date and I stopped trying to make it do more.',
      "The reporting also found a problem the program's own tracking was structurally blind to. Renewal is flagged on contract end date, which has nothing to do with whether the money runs out first. Three contracts exhaust their remaining value inside three months and none of them is flagged. The one contract that is flagged has nearly twelve months of runway.",
    ],
    outcome: {
      lead: 'The data is synthetic and the tenant is Business Basic, so nothing is published to the Power BI Service.',
      rest: ' The intake form and the automation that categorises new requests are scoped and not built, because AI Builder is premium on this licence and that step would have to run through an API call instead. I have not settled which way to do it.',
    },
  },
]
