export interface StackEntry {
  label: string
  value: string
  href?: string
}

export interface ProjectOutcome {
  lead: string
  rest: string
}

export interface Project {
  title: string
  stack: StackEntry[]
  body: string[]
  outcome: ProjectOutcome
  link?: string
}

export interface ApproachBlock {
  num: string
  heading: string
  body: string
}

export interface CurrentlyItem {
  heading: string
  body: string
}

export interface ContactLink {
  label: string
  href: string
  external?: boolean
}
