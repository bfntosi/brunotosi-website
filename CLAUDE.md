# brunotosi.com

Personal site for Bruno Tosi. Toronto.

## What this site is for

It has one job: convince a hiring manager, in about ninety seconds, that I understand how AI actually gets adopted inside an organization, not just how to use it.

The audience is specific. AI product owners, IT directors and VPs, digital transformation leads, and heads of innovation at construction firms, insurers, banks and consultancies. These people read a lot of applications. They are not looking to be impressed by tooling. They are checking whether I can explain a system clearly and whether I have done this before.

The site is not a career history. It does not need employment dates, a full CV, or every project I have touched. Summary, point of view, and a few pieces of work explained properly.

## Positioning

The core line, and the thing everything else supports:

**Most tools in a business work fine. They just sit there unused.**

I work on the other half of that problem. Finding where the work actually breaks, building something that fixes it, and staying with it until people use it.

The background that makes this credible:
- Seven years running technology adoption inside large regulated institutions, including a full transition from paper-based processes to digital systems
- Nine years in construction, starting on the tools and moving into coordination
- Daily hands-on use of Claude, ChatGPT and Microsoft Copilot, and building with them rather than reading about them

The unusual part is being able to talk to a foreman and an IT manager in the same afternoon. Most people in this space have only ever worked with office staff.

## Tone and writing rules

These are firm.

- **No em-dashes.** Use commas, periods, or rewrite the sentence. Check every draft.
- Plain language. Say the thing rather than framing the thing.
- Avoid: "actually" as filler, "particularly", "I believe", "I am confident", "leverage", "passionate about", "cutting-edge", "seamless", "robust", "unlock", "elevate".
- Avoid tidy closers that wrap a section up neatly. It is fine to end on a plain statement.
- Vary sentence length. Matched paragraph lengths and parallel phrasing read as generated.
- Write from the reader's side. Describe what something does, not how impressive it is.
- Specific beats clever, every time.
- Sentence case for headings, not title case.

If a draft reads smooth and forgettable, it is wrong. Loosen it.

## Content sections

**Hero.** The positioning statement, then a short paragraph on who I am. No title, no tagline formula.

**How I work.** Three short blocks: find the friction before proposing a tool, build something small that works, measure honestly whether it is used.

**Selected work.** Three projects, each with a real write-up. Problem, what I built, what changed. Not tiles with one-line descriptions. The write-up is the work sample, because the roles I am targeting involve documenting how systems work.

Current three:
1. Closing coordination dashboard. React, TypeScript, Anthropic API, deployed on Vercel. Picked up by the CEO of Ownright.
2. Operations platform on Microsoft Power Platform. SharePoint Lists, Power Automate, Power Apps, Power BI, Python digest with an Anthropic API integration. Replaced manual tracking entirely.
3. Canadian fuel price analysis. Python, Pandas, 2000 to 2026, 82 cities, 132 engineered features.

**Currently.** IAPP AI Governance Professional (working toward), Lean Six Sigma Green Belt IASSC (in progress), Bachelor of Commerce in Business Technology Management at Athabasca (in progress, part time), Data Science Diploma at BrainStation (completed February 2026).

Frame these as direction and interest, not as completed credentials. Accuracy matters here.

**Contact.** Email, LinkedIn, GitHub. Visible without hunting.

## What not to put on the site

- Skills bars or percentage ratings
- Long grids of technology logos
- A wall of small projects
- Employment history and dates
- Anything that reads like a bootcamp capstone gallery
- Stock photography

## Design direction

The visual language borrows from technical drawing and site markup rather than the usual portfolio look. Drafting blue for annotations and labels, hi-vis yellow used sparingly as a hand-marked highlight, monospace for small technical labels. Grounded in the construction background without being literal about it.

Avoid the current defaults: cream background with a high-contrast serif and terracotta accent, near-black with an acid accent, or a broadsheet layout with hairline rules everywhere.

Quality floor, not negotiable: responsive to mobile, visible keyboard focus, reduced motion respected.

## Working practice

- Work on a branch, not main. Vercel gives a preview URL per branch.
- Read the existing components before changing anything. Match what is there rather than rewriting the site.
- Keep it one page unless there is a real reason to split it.
- Fast load matters. Limit web fonts and avoid heavy dependencies.

## Facts to keep accurate

- Based in Etobicoke, Toronto
- bfntosi@gmail.com
- linkedin.com/in/bruno-ftosi/
- github.com/bfntosi
- Portuguese (native), English (fluent), Spanish (conversational)

## Current status

Branch: rbc-revision. Design port from the static file is
complete and pushed. Site is React, Vite and TypeScript.
Copy lives in src/content/ as typed data files.

Pending:
- Copy pass on hero lede, third approach block, and the
  Currently section. Copy currently on the site is
  placeholder carried over from the static file.
- Third project to be added to src/content/work.ts. It is
  an agent over Toronto building permit data, not yet built.

Context: this revision is aimed at a hiring manager for an
agentic AI product role. Agent vocabulary and clear written
documentation matter more than visual polish.
