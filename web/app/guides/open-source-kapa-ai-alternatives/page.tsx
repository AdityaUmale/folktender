import type { Metadata } from 'next';
import Link from 'next/link';
import { tiers } from '@/components/landing/pricing';
import { LegalPage } from '@/components/legal-page';
import { brand } from '@/lib/brand';
import { site } from '@/lib/site';
import { guides } from '../guides';

const guide = guides.find((g) => g.slug === 'open-source-kapa-ai-alternatives')!;
const [team, growth] = tiers;
const selfHosting = `${brand.sourceUrl}/blob/master/docs/self-hosting.md`;

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: `/guides/${guide.slug}` },
  openGraph: { type: 'article', title: guide.title, url: `/guides/${guide.slug}` },
};

const article = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: guide.title,
  datePublished: '2027-01-01',
  dateModified: '2027-01-01',
  author: { '@type': 'Person', name: 'Aditya Umale', jobTitle: 'Founder' },
  publisher: { '@id': `${site.url}/#organization` },
  mainEntityOfPage: `${site.url}/guides/${guide.slug}`,
};

type Project = { name: string; license: string; answers: string; reads: string; bugs: string };

/** One row per project. Facts come from each project's own GitHub README or site, checked on the date in `guides.ts`. */
const projects: Project[] = [
  {
    name: 'DocsGPT',
    license: 'MIT',
    answers: 'A chat widget on any website, an API and an MCP server. Discord, Slack and Telegram bots live in separate repos',
    reads: 'Files, web pages, and apps such as GitHub, Confluence and Google Drive. Any model, cloud or local',
    bugs: 'Not in its README',
  },
  {
    name: 'Folktender',
    license: 'AGPL',
    answers: 'Discord, Slack and Telegram, in a thread under the question',
    reads: 'Your docs site or repo. Each answer links the page it used',
    bugs: 'Files them in Linear, GitHub, Jira, GitLab, Asana or ClickUp. When the issue closes, it drafts a reply to every reporter',
  },
  {
    name: 'Answer Overflow',
    license: 'MIT',
    answers: 'It doesn’t reply in chat. It turns Discord threads into web pages that Google and AI tools can find',
    reads: 'The Discord channels you pick',
    bugs: 'Not what it’s for',
  },
  {
    name: 'Kapa.ai (for reference)',
    license: 'Not open source',
    answers: 'Your support portal and form, help center and docs, Slack, Discord, and AI tools through MCP',
    reads: '20+ sources, such as docs sites, PDFs, Zendesk, Confluence, Notion, GitHub and Discord',
    bugs: 'Not listed on its site',
  },
];

const setupCommands = `cd /opt/cm/deploy && docker compose -f docker-compose.prod.yml up -d
cd /opt/cm && npm ci
cd server && npx prisma generate && npx prisma migrate deploy && npm run build
cd ../web && npm run build`;

/** `/guides/open-source-kapa-ai-alternatives`: open source options and how to self-host, answer first. */
export default function OpenSourceKapaAlternativesPage() {
  return (
    <LegalPage title={guide.title} updated={guide.updated}>
      {/* `<` is escaped so no text in the data can close the script tag. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }} />
      <p className="text-fg-3">By Aditya Umale, founder of Folktender</p>
      <p>
        Kapa.ai isn’t open source. If you want an AI bot whose code you can read and run on your own server, there are three real options. DocsGPT puts answers on your docs site. Folktender answers in Discord, Slack and Telegram, and files bug reports. Answer Overflow turns
        old Discord answers into pages people can search.
      </p>
      <p>We make Folktender, so read our row with that in mind. Every other fact comes from that project’s own GitHub page or site, checked on {guide.updated}.</p>

      <h2>Is Kapa.ai open source?</h2>
      <p>
        No. Kapa is a hosted product. Its FAQ says it can run on-prem or in your own VPC after you book a call to plan the setup. Starter is free for 14 days. Growth and Enterprise are priced on request.
      </p>

      <h2>Which open source Kapa.ai alternatives are there?</h2>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5">
          <thead className="bg-surface text-fg">
            <tr>
              <th scope="col" className="p-3 font-semibold">
                Project
              </th>
              <th scope="col" className="p-3 font-semibold">
                License
              </th>
              <th scope="col" className="p-3 font-semibold">
                Where it answers
              </th>
              <th scope="col" className="p-3 font-semibold">
                What it reads
              </th>
              <th scope="col" className="p-3 font-semibold">
                Bug reports in chat
              </th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.name} className="border-t border-border align-top">
                <th scope="row" className="p-3 font-semibold text-fg">
                  {project.name}
                </th>
                <td className="p-3">{project.license}</td>
                <td className="p-3">{project.answers}</td>
                <td className="p-3">{project.reads}</td>
                <td className="p-3">{project.bugs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        DocsGPT and Folktender both run with Docker on your own server. DocsGPT also works with local models. Folktender uses Claude for answers and OpenAI for search, on your own API keys.
      </p>

      <h2>Which one fits your project?</h2>
      <ul>
        <li>
          <strong>You want “Ask AI” on your docs site.</strong> Start with DocsGPT. Its widget is the closest thing to Kapa’s, added with a script tag.
        </li>
        <li>
          <strong>Your users ask in Discord, Slack or Telegram.</strong> Use Folktender, especially if people also post bug reports there. It files them, and when the issue closes it drafts a reply to everyone who reported it.
        </li>
        <li>
          <strong>Your Discord already has good answers nobody can find.</strong> Add Answer Overflow. It doesn’t answer anyone, so it works next to any of the others.
        </li>
      </ul>
      <p>
        Want hosted options too? Our list of <Link href="/guides/best-discord-bots-answer-questions-from-docs">Discord bots that answer questions from your docs</Link> compares six, and <Link href="/guides/folktender-vs-kapa-ai">Folktender vs Kapa.ai</Link> goes
        row by row.
      </p>

      <h2>What does self-hosting really cost?</h2>
      <p>The code is free. Running it isn’t. You pay for:</p>
      <ul>
        <li>A server. For Folktender, 2 vCPUs and 4 GB of memory is enough to start.</li>
        <li>AI usage, billed to your own API keys, per question.</li>
        <li>Your time: updates, backups and fixing it when it breaks on a Sunday.</li>
      </ul>
      <p>
        My honest take: if nobody on your team wants to look after a bot, pay for a hosted plan. Self-host when your data has to stay on your servers, or when you want to change how the bot works.
      </p>

      <h2>How do you self-host Folktender?</h2>
      <p>You need a Linux server, a domain that points at it, an Anthropic API key, an OpenAI API key, and at least one chat app: a Discord app, a Telegram bot from BotFather, or a Slack app.</p>
      <ol className="ml-5 flex list-decimal flex-col gap-2">
        <li>
          Install Node 22 or newer, Docker, Caddy and git. Clone <a href={brand.sourceUrl}>the repo</a> to <code>/opt/cm</code>.
        </li>
        <li>
          Copy <code>.env.example</code> to <code>/opt/cm/.env</code>. Fill in your domain, the database and Redis addresses, your chat app tokens and your two API keys.
        </li>
        <li>Set up the encrypted data volume. Member data must be encrypted on disk, and the database won’t start without it.</li>
        <li>Start the database and Redis, then build the server and the dashboard:</li>
      </ol>
      <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs leading-5 text-fg-2">{setupCommands}</pre>
      <ol start={5} className="ml-5 flex list-decimal flex-col gap-2">
        <li>
          Copy the files in <code>deploy/systemd</code> to <code>/etc/systemd/system</code> and turn on <code>cm-api</code>, <code>cm-bot</code>, <code>cm-worker</code> and <code>cm-web</code>.
        </li>
        <li>
          Put your domain in <code>deploy/Caddyfile</code>, copy it to <code>/etc/caddy/Caddyfile</code> and reload Caddy.
        </li>
        <li>For Discord, add <code>https://your-domain/api/auth/callback/discord</code> as a redirect in the Discord developer portal.</li>
        <li>
          Open <code>https://your-domain/health</code>. It shows <code>{'{"ok":true}'}</code> when the API can reach the database.
        </li>
      </ol>
      <p>
        To file issues in Linear, GitHub or the other trackers, you also need a Composio API key. The full steps, backups included, are in our <a href={selfHosting}>self-hosting guide</a>.
      </p>

      <h2>What should you change before others use your copy?</h2>
      <ul>
        <li>
          Leave <code>BILLING=off</code>. Every workspace then works without a plan or limits.
        </li>
        <li>Use your own name and logo. “Folktender” and the mascot are trademarks.</li>
        <li>
          Point the source link at your code. The AGPL says a changed copy that serves other people must offer them its source. Set <code>sourceUrl</code> in <code>web/lib/brand.ts</code>.
        </li>
        <li>Replace the privacy, terms and refund pages. They describe our hosted service, not yours.</li>
      </ul>

      <h2>What if you don’t want to run it yourself?</h2>
      <p>
        {team.name} is {team.price} a month for one Discord, Slack or Telegram community, after a 7-day free trial. {growth.name} is {growth.price} a month for up to 3 communities. <Link href="/pricing">See pricing</Link>.
      </p>
    </LegalPage>
  );
}
