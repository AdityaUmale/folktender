import type { Metadata } from 'next';
import Link from 'next/link';
import { tiers } from '@/components/landing/pricing';
import { LegalPage } from '@/components/legal-page';
import { brand } from '@/lib/brand';
import { site } from '@/lib/site';
import { guides } from '../guides';

const guide = guides.find((g) => g.slug === 'folktender-vs-inkeep')!;
const [team, growth] = tiers;

export const metadata: Metadata = {
  title: guide.title,
  description: 'Folktender and Inkeep side by side for community support: where each one answers, what it reads, what happens to bug reports, what is open source, and what it costs. Plus how Inkeep compares with Kapa.ai.',
  alternates: { canonical: `/guides/${guide.slug}` },
  openGraph: { type: 'article', title: guide.title, url: `/guides/${guide.slug}` },
};

const article = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: guide.title,
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  author: { '@type': 'Person', name: 'Aditya Umale', jobTitle: 'Founder' },
  publisher: { '@id': `${site.url}/#organization` },
  mainEntityOfPage: `${site.url}/guides/${guide.slug}`,
};

type Row = { topic: string; inkeep: string; folktender: string };

/** One row per question. Inkeep facts are from inkeep.com and its public GitHub repo, checked on the date in `guides.ts`. */
const rows: Row[] = [
  {
    topic: 'Where it answers',
    inkeep: 'Discord, Slack, Microsoft Teams, Discourse and Bettermode, a widget on your docs site, and help desks such as Zendesk, Intercom and Freshdesk',
    folktender: 'Discord, Slack and Telegram',
  },
  {
    topic: 'When it replies in Discord',
    inkeep: 'When someone @mentions it. It can also auto-reply to new threads in the channels you pick, or work in a #ask-ai channel',
    folktender: 'When a message is a question or is addressed to it. It stays quiet in read-only channels',
  },
  {
    topic: 'What it reads',
    inkeep: 'Docs sites (Mintlify, GitBook, Docusaurus and more), Notion, Confluence, SharePoint, Google Drive, Jira, help desks and website builders',
    folktender: 'Your docs site or repo. Each answer links to the page it used',
  },
  {
    topic: 'When the bot can’t answer',
    inkeep: 'Escalation buttons let the member tag a person, a role or another bot. Gap reports show what your docs miss',
    folktender: 'It asks your team instead of guessing. The question lands in your Inbox, and your answer goes back to the member in their thread',
  },
  {
    topic: 'Checking answers before they post',
    inkeep: 'AI Draft Mode: your team reviews an answer before the bot posts it',
    folktender: 'Answers post on their own. You can make bug reports and requests wait in your Inbox for your OK before anything is filed',
  },
  {
    topic: 'Bug reports posted in chat',
    inkeep: 'You can build an agent that creates tickets in Jira, Linear or GitHub, with you approving each action',
    folktender: 'Built in. Files them in Linear, GitHub, Jira, GitLab, Asana or ClickUp, on its own or after your OK',
  },
  {
    topic: 'When a fix ships',
    inkeep: 'Not on its Discord or Slack feature list',
    folktender: 'Drafts a reply to everyone who reported the bug. Once you approve it, it posts in their threads',
  },
  {
    topic: 'Other uses',
    inkeep: 'A platform for building your own AI agents, with a no-code builder, a TypeScript SDK, MCP tools and an agent that drafts docs updates',
    folktender: 'A dashboard with an Inbox where your team approves or skips each report',
  },
  {
    topic: 'Security listed on the site',
    inkeep: 'SOC 2 Type II, PII removal, per-user permissions for agents',
    folktender: 'A privacy policy. No SOC 2 report or SSO listed',
  },
  {
    topic: 'Code and hosting',
    inkeep: 'The agent builder and SDK are on GitHub under the Elastic License 2.0. The Discord and Slack apps and managed search are part of the Enterprise plan, hosted by Inkeep',
    folktender: 'Hosted by us, or run it on your own server for free. All of it is open source under the AGPL, the Discord, Slack and Telegram bots included',
  },
  {
    topic: 'Price',
    inkeep: 'No public price. You book a demo',
    folktender: `Team ${team.price} a month (one community, 2,000 answers). Growth ${growth.price} a month (up to 3 communities, 5,000 answers). Scale: custom. 7-day free trial`,
  },
];

/** `/guides/folktender-vs-inkeep`: a plain comparison, answer first. */
export default function FolktenderVsInkeepPage() {
  return (
    <LegalPage title={guide.title} updated={guide.updated}>
      {/* `<` is escaped so no text in the data can close the script tag. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }} />
      <p className="text-fg-3">By Aditya Umale, founder of Folktender</p>
      <p>
        Inkeep and Folktender both answer questions in Discord and Slack from your docs. Inkeep is a platform for building AI agents, and its community bot is one part of it: it also answers on your docs site, in Microsoft Teams and in your help desk.
        Folktender only does community chat, adds Telegram, and files the bug reports people post there. Folktender shows its prices. Inkeep’s are on request.
      </p>
      <p>
        We make Folktender, so read our side with that in mind. Every Inkeep fact below comes from inkeep.com and its public GitHub repo, checked on {guide.updated}. Products change, so check their site before you buy.
      </p>

      <h2>How do Folktender and Inkeep compare?</h2>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[40rem] border-collapse text-left text-xs leading-5">
          <thead className="bg-surface text-fg">
            <tr>
              <th scope="col" className="p-3 font-semibold">
                <span className="sr-only">Question</span>
              </th>
              <th scope="col" className="p-3 font-semibold">
                Inkeep
              </th>
              <th scope="col" className="p-3 font-semibold">
                Folktender
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.topic} className="border-t border-border align-top">
                <th scope="row" className="p-3 font-semibold text-fg">
                  {row.topic}
                </th>
                <td className="p-3">{row.inkeep}</td>
                <td className="p-3">{row.folktender}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>When is Inkeep the right pick?</h2>
      <ul>
        <li>You want one AI that answers on your docs site, in your help desk and in Slack or Discord.</li>
        <li>Your answers live in Confluence, Notion, SharePoint or old help desk tickets, not only in public docs.</li>
        <li>You want your team to check each bot answer before members see it.</li>
        <li>You plan to build more agents later, for support tickets or docs updates, on the same platform.</li>
        <li>Your buyers ask for SOC 2.</li>
      </ul>

      <h2>When is Folktender the right pick?</h2>
      <ul>
        <li>Your community is on Telegram, or on more than one chat app.</li>
        <li>Bug reports get lost in the chat and someone copies them into your tracker by hand.</li>
        <li>You want people who reported a bug to hear back in their thread when it’s fixed.</li>
        <li>You want to see the price before a sales call, or run the whole bot on your own server.</li>
      </ul>

      <h2>What happens to a bug report posted in Discord?</h2>
      <p>Say a member of the Acme Boards server posts: “Dark mode resets every time I log in.” Two more people say the same that week.</p>
      <p>
        <strong>With Inkeep,</strong> the bot answers if your docs cover it, or shows escalation buttons so the member can tag your team. Inkeep can create tickets in Linear or GitHub if you build an agent for that job. Out of the box, someone on your team
        files the report and later tells the three people it’s fixed.
      </p>
      <p>
        <strong>With Folktender,</strong> the bot sees a bug, not a question. It groups the three reports into one card and files one issue in Linear, or holds the card in your Inbox until you say yes if you turned that on. When the issue closes, it drafts a reply, and after you approve it, it
        posts in each of the three threads.
      </p>
      <p>
        Our guides on <Link href="/guides/discord-bug-reports-to-github-issues">turning Discord bug reports into GitHub issues</Link>, <Link href="/guides/discord-bug-reports-to-linear">tracking them in Linear</Link> and <Link href="/guides/tell-discord-members-when-bug-is-fixed">telling members their bug is fixed</Link> cover the same steps without a bot.
      </p>

      <h2>How does Inkeep compare with Kapa.ai for community support?</h2>
      <p>
        Both answer in Discord and Slack from your docs, add a widget to your docs site, and price paid plans through sales. Kapa offers a 14-day free Starter trial on its site. Inkeep goes further into building your own agents, with a no-code builder and an
        SDK, and has Draft Mode for checking answers first. Kapa can also read your old Discord Forum threads as a source. Neither files community bug reports or replies when the fix ships without extra work. Our{' '}
        <Link href="/guides/folktender-vs-kapa-ai">Folktender vs Kapa.ai</Link> page has the Kapa details.
      </p>

      <h2>Is Inkeep open source?</h2>
      <p>
        Partly. Inkeep’s agent builder and SDK are on GitHub under the Elastic License 2.0, which lets you run them but not sell them as a hosted service. Its own comparison page lists the Slack, Teams and Discord apps and its managed search under the paid
        Enterprise plan, not the open source one.
      </p>
      <p>
        Folktender is open source under the AGPL, bots included. You can <a href={brand.sourceUrl}>read the code</a> or <a href={`${brand.sourceUrl}/blob/master/docs/self-hosting.md`}>run it on your own server</a> for free. The hosted plans are for teams
        that don’t want to run it themselves.
      </p>

      <h2>Can you use both?</h2>
      <p>
        Yes, if you keep them apart. Put Inkeep on your docs site and in your help desk, and let Folktender handle the community chat and its bug reports. Don’t put two answer bots in the same channel: members get two replies and trust neither.
      </p>

      <h2>What does Folktender cost?</h2>
      <p>
        Team is {team.price} a month for one community, after a 7-day free trial. Growth is {growth.price} a month for up to 3 communities. <Link href="/pricing">See pricing</Link> for what each plan includes, or our list of{' '}
        <Link href="/guides/best-discord-bots-answer-questions-from-docs">Discord bots that answer questions from your docs</Link> to compare more options.
      </p>
    </LegalPage>
  );
}
