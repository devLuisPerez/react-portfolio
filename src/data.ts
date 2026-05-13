import type { PortfolioData } from './types';

export const data: PortfolioData = {
  name: 'Luis María Pérez Duran',
  handle: 'luismpd',
  role: 'Full-stack developer',
  location: 'Madrid, ES',
  timezone: 'GMT+1',
  status: 'Available — Q3 2026',
  email: 'hello@luismpd.dev',
  bio_short:
    'Full-stack developer building reliable web products. Comfortable across the stack — TypeScript, Node, Postgres, infra — with a bias toward shipping small, fast, observable systems.',
  bio_long: [
    'I write software for the web. Mostly product engineering — taking a fuzzy idea, finding the shortest path to a thing people can use, then iterating until it stops being embarrassing.',
    'Lately: TypeScript end-to-end, Postgres + Drizzle, Tailwind, Cloudflare Workers. Comfortable in Go and Rust when the workload calls for it. Strong opinions, loosely held, about boring stacks.',
    'Before this I spent six years inside two early-stage startups doing whatever the day needed — frontend, infra, hiring, on-call.',
  ],
  currently: [
    'Consulting w/ two seed-stage teams',
    'Maintaining Halfpipe (v1.4 → v2.0)',
    'Writing about boring databases',
    'Learning distributed systems, deeper',
    'Reading Hennessy & Patterson, slowly',
  ],
  stack: {
    languages: ['TypeScript', 'JavaScript', 'Go', 'Rust', 'Python', 'SQL'],
    frontend: ['React', 'Next.js', 'Remix', 'Astro', 'Tailwind', 'Radix'],
    backend: ['Node.js', 'Hono', 'Bun', 'Postgres', 'Redis', 'Drizzle', 'tRPC'],
    infra: ['Cloudflare', 'AWS', 'Terraform', 'Docker', 'GitHub Actions'],
    tooling: ['Neovim', 'Linear', 'Figma', 'Sentry', 'PostHog'],
  },
  projects: [
    {
      n: '01',
      name: 'Ledgerline',
      tag: 'fintech · personal',
      year: '2025',
      role: 'Solo',
      stack: 'TS · Remix · Postgres · Stripe',
      blurb:
        'Double-entry accounting for freelancers. CSV → categorized books in under five minutes. ~1.2k MAU.',
      url: 'ledgerline.app',
      status: 'live',
    },
    {
      n: '02',
      name: 'Halfpipe',
      tag: 'devtools · open source',
      year: '2024',
      role: 'Maintainer',
      stack: 'Go · Bubble Tea',
      blurb:
        'Terminal client for inspecting CI pipelines across GitHub, GitLab, and CircleCI from one keymap.',
      url: 'github.com/luismpd/halfpipe',
      status: 'v1.4',
    },
    {
      n: '03',
      name: 'Querino',
      tag: 'data · contract',
      year: '2024',
      role: 'Lead',
      stack: 'TS · DuckDB · Astro',
      blurb:
        'In-browser SQL notebook for product analysts. Embeds in any docs site. Shipped for two clients.',
      url: 'querino.dev',
      status: 'live',
    },
    {
      n: '04',
      name: 'Mosswork',
      tag: 'productivity · saas',
      year: '2023',
      role: 'Co-founder',
      stack: 'TS · Next · Postgres',
      blurb:
        'Async standup tool for distributed engineering teams. Sold to a B2B HR platform in late 2024.',
      url: 'mosswork.com',
      status: 'acquired',
    },
    {
      n: '05',
      name: 'Tidemark',
      tag: 'tooling · open source',
      year: '2023',
      role: 'Solo',
      stack: 'Rust · WASM',
      blurb:
        'Markdown linter that runs in your editor or your CI. 4.1k stars. Used inside two open source orgs.',
      url: 'github.com/luismpd/tidemark',
      status: 'v0.9',
    },
  ],
  experience: [
    {
      from: '2024',
      to: '—',
      org: 'Independent',
      role: 'Consulting · product engineering',
      detail:
        'Embedded with seed-stage teams. Greenfield architecture, hiring, going from prototype to first paying users.',
    },
    {
      from: '2021',
      to: '2024',
      org: 'Mosswork',
      role: 'Co-founder, CTO',
      detail:
        'Built the product from blank repo to acquisition. Hired eight, on-call lead, ran infra.',
    },
    {
      from: '2019',
      to: '2021',
      org: 'Cabify',
      role: 'Senior software engineer',
      detail:
        'Driver-side platform. Realtime dispatch, fraud signals, internal tools for ops.',
    },
    {
      from: '2017',
      to: '2019',
      org: 'Tuenti',
      role: 'Software engineer',
      detail:
        'Web team. Replatformed account dashboard from PHP to a typed Node service.',
    },
  ],
  notes: [
    {
      date: '2026-04-22',
      title: 'On boring databases',
      tag: 'engineering',
      blurb:
        'Why I keep reaching for Postgres in 2026, even when the project would technically be fine with SQLite.',
      mins: 6,
      slug: 'on-boring-databases',
      body: [
        {
          type: 'p',
          text: 'Every six months or so, someone on the team asks why we\'re not using SQLite. The new edge runtimes support it. The latency is absurdly low. The operational surface is nearly zero. All of that is true.',
        },
        {
          type: 'p',
          text: 'And yet I keep picking Postgres. Not because Postgres is better in every dimension — it obviously isn\'t — but because the decision is almost never about the database itself. It\'s about what you\'re betting your next two years on.',
        },
        {
          type: 'h2',
          text: 'The write-path problem',
        },
        {
          type: 'p',
          text: 'SQLite is single-writer. For read-heavy workloads this is mostly fine, but the moment you have any concurrency on writes — even modest stuff like background jobs plus user mutations — you\'re managing a queue that SQLite doesn\'t provide. You end up building that layer yourself, and now you\'ve recreated part of Postgres, badly.',
        },
        {
          type: 'p',
          text: 'Postgres gives you serializable isolation, row-level locking, and a write-ahead log that actually composes with the rest of your stack. You don\'t think about it until you need it. When you need it, you really need it.',
        },
        {
          type: 'h2',
          text: 'Ecosystem gravity',
        },
        {
          type: 'p',
          text: 'Every ORM, every migration tool, every query builder in 2026 has a first-class Postgres dialect. Drizzle, Prisma, Kysely — they all treat Postgres as the primary target. SQLite support is usually good, but it\'s never the one that gets the new features first.',
        },
        {
          type: 'quote',
          text: 'Boring tech is tech that everyone already understands how to debug at 2am.',
        },
        {
          type: 'p',
          text: 'That matters more than I used to think. When something breaks in production, the answer is almost always in a Stack Overflow post from 2019. Postgres has that. Most newer things don\'t.',
        },
        {
          type: 'h2',
          text: 'When I would choose SQLite',
        },
        {
          type: 'ul',
          items: [
            'Truly embedded, single-user data (a CLI tool, a local-first app)',
            'Read-mostly public datasets you control entirely',
            'Prototypes where you\'ll throw away the schema in a week',
            'Edge deployments where the data lives with the user',
          ],
        },
        {
          type: 'p',
          text: 'Everything else: Postgres. The boring choice is usually the right one.',
        },
      ],
    },
    {
      date: '2026-03-08',
      title: 'A small case for in-tree migrations',
      tag: 'engineering',
      blurb:
        'Migration files belong next to the schema they migrate, not in their own world.',
      mins: 4,
      slug: 'in-tree-migrations',
      body: [
        {
          type: 'p',
          text: 'Most projects I inherit have a top-level `migrations/` folder. A hundred numbered SQL files, far from the code they affect, with commit messages like "add column" and no context about why the column was added.',
        },
        {
          type: 'p',
          text: 'I think this is wrong. Not catastrophically wrong — it works — but it creates an unnecessary split between your schema definition and the code that uses it.',
        },
        {
          type: 'h2',
          text: 'What in-tree looks like',
        },
        {
          type: 'p',
          text: 'Instead of a flat `migrations/` folder at root, migrations live inside the module they belong to:',
        },
        {
          type: 'code',
          lang: 'bash',
          text: `src/
  users/
    schema.ts
    migrations/
      0001_create_users.sql
      0002_add_email_verified.sql
  billing/
    schema.ts
    migrations/
      0001_create_subscriptions.sql`,
        },
        {
          type: 'p',
          text: 'When you\'re reading the billing module, the history of its schema is right there. When you grep for "subscriptions", you find the migration too. When you delete a feature, you know exactly which migration files to archive.',
        },
        {
          type: 'h2',
          text: 'The objection',
        },
        {
          type: 'p',
          text: 'The usual pushback: "but the migration runner needs a single ordered list." True. But that\'s a tooling problem, and it\'s a solved one. Drizzle handles it. You can write a ten-line glob script that collects and sorts them by timestamp prefix. The convention is slightly non-standard; the payoff is a codebase where the schema changes live with the code.',
        },
        {
          type: 'quote',
          text: 'Locality of reference isn\'t just a CPU concept. It applies to how humans read codebases too.',
        },
        {
          type: 'p',
          text: 'Try it on the next greenfield. I haven\'t gone back.',
        },
      ],
    },
    {
      date: '2026-01-15',
      title: 'What I learned selling a small company',
      tag: 'work',
      blurb:
        'Notes from the acquisition of Mosswork — the boring legal parts that nobody writes about.',
      mins: 11,
      slug: 'selling-mosswork',
      body: [
        {
          type: 'p',
          text: 'In October 2024, Mosswork was acquired by a B2B HR platform. The deal took four months from first conversation to wires clearing. My co-founder and I have talked about writing this up since December; here it finally is.',
        },
        {
          type: 'p',
          text: 'I\'m going to skip the inspirational arc — there are enough "we built a thing and sold it" posts. This is the boring legal and logistical part that I couldn\'t find written plainly when I was going through it.',
        },
        {
          type: 'h2',
          text: 'The LOI is not a deal',
        },
        {
          type: 'p',
          text: 'The Letter of Intent is non-binding except for a few provisions (exclusivity, confidentiality). When you sign it, you feel like the deal is done. It isn\'t. The LOI is the start of due diligence, which is where acquirers find reasons to reprice or walk.',
        },
        {
          type: 'p',
          text: 'Our DD took six weeks. They wanted three years of financials, every contract we\'d ever signed, cap table history, employment agreements, IP assignments, and a list of every tool we used with confirmation we had proper licenses. We had most of it. The stuff we didn\'t have cost us two weeks and one lawyer invoice to reconstruct.',
        },
        {
          type: 'h2',
          text: 'Get a lawyer before you need one',
        },
        {
          type: 'p',
          text: 'We used a corporate attorney who had done M&A before. This was not cheap — total legal fees were in the low five figures — but it was worth every cent. They caught three clauses in the purchase agreement that would have been painful: an overly broad non-compete, an indemnity basket with no cap, and an earnout definition that was vague enough to be meaningless.',
        },
        {
          type: 'quote',
          text: 'The acquirer\'s lawyer is not your friend. They are very good at their job. You need someone equally good at theirs.',
        },
        {
          type: 'h2',
          text: 'The earnout',
        },
        {
          type: 'p',
          text: 'Part of our consideration was an earnout — additional payment contingent on hitting metrics over 18 months post-close. Earnouts are almost always bad for the seller. You no longer control the product, the pricing, or the team, but your payout depends on a number that the acquirer controls.',
        },
        {
          type: 'p',
          text: 'We negotiated ours to be based on a metric the acquirer couldn\'t easily manipulate (contracted ARR from accounts we had pre-close), with a floor payment if they changed the product substantially. It\'s not perfect, but it\'s better than an earnout tied to "product revenue" with no definition of what counts.',
        },
        {
          type: 'h2',
          text: 'What I\'d do differently',
        },
        {
          type: 'ul',
          items: [
            'Keep a data room from day one — a shared folder with all the docs you\'d need in DD, updated quarterly',
            'Sign IP assignment agreements with every contractor immediately, not later',
            'Know your walk-away number before the first call',
            'Have a personal financial advisor, not just a corporate one',
            'Take a week off after close before starting anything new',
          ],
        },
        {
          type: 'p',
          text: 'The last one sounds obvious. It isn\'t. We didn\'t do it. We started consulting calls the week after wires cleared and spent the following month in a weird fog. The process takes more out of you than you expect.',
        },
      ],
    },
    {
      date: '2025-11-02',
      title: 'Reading list, autumn',
      tag: 'misc',
      blurb: 'Books and longforms. Mostly about systems, a little about cities.',
      mins: 3,
      slug: 'reading-list-autumn-2025',
      body: [
        {
          type: 'p',
          text: 'Things I read between September and November that I\'d recommend. No scores, no summaries — just what stuck.',
        },
        {
          type: 'h2',
          text: 'Books',
        },
        {
          type: 'ul',
          items: [
            'Computer Architecture: A Quantitative Approach — Hennessy & Patterson. Dense. Working through it slowly. Worth it.',
            'The Data Model Resource Book Vol. 1 — Silverston. Old but the patterns are timeless. Every data model problem you\'ll face is in here.',
            'Working in Public — Nadia Eghbal. On open source maintenance. Clear-eyed and not romantic about it.',
            'City: A Guidebook for the Urban Age — Ricky Burdett & Deyan Sudjic. Big, beautiful, and makes you think differently about where software actually gets used.',
          ],
        },
        {
          type: 'h2',
          text: 'Longforms',
        },
        {
          type: 'ul',
          items: [
            '"The Mess We\'re In" — Joe Armstrong (2014). On software entropy and why clean-up is a moral question.',
            '"Falsehoods Programmers Believe About Names" — Patrick McKenzie. Still relevant. Still violated daily.',
            '"Notes on Distributed Systems for Young Bloods" — Jeff Hodges. Required reading for anyone moving from single-machine thinking.',
            '"The Log: What every software engineer should know about real-time data\'s unifying abstraction" — Jay Kreps. Long. Worth it.',
          ],
        },
        {
          type: 'p',
          text: 'Next up: finally reading DDIA all the way through instead of referencing individual chapters.',
        },
      ],
    },
  ],
  social: [
    { label: 'github', handle: '@luismpd', url: 'https://github.com/luismpd' },
    { label: 'mail', handle: 'hello@luismpd.dev', url: 'mailto:hello@luismpd.dev' },
    { label: 'linkedin', handle: 'in/luismpd', url: 'https://linkedin.com/in/luismpd' },
    { label: 'rss', handle: '/feed.xml', url: '/feed.xml' },
  ],
};
