import type { Metadata } from 'next';
import Link from 'next/link';
import { tiers } from '@/components/landing/pricing';
import { LegalPage } from '@/components/legal-page';
import { brand } from '@/lib/brand';
import { site } from '@/lib/site';
import { guides } from '../guides';

const guide = guides.find((g) => g.slug === 'folktender-vs-kapa-ai')!;
const [team, growth] = tiers;

export const metadata: Metadata = {
  title: guide.title,
  description: 'Folktender and Kapa.ai side by side: where each one answers, what it reads, what happens to bug reports, and what it costs. A Kapa.ai alternative for Discord, Slack and Telegram communities.',
  alternates: { canonical: `/guides/${guide.slug}` },
  openGraph: { type: 'article', title: guide.title, url: `/guides/${guide.slug}` },
};

const article = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: guide.title,
  datePublished: '2026-12-14',
  dateModified: '2026-12-14',
  author: { '@type': 'Person', name: 'Aditya Umale', jobTitle: 'Founder' },
  publisher: { '@id': `${site.url}/#organization` },
  mainEntityOfPage: `${site.url}/guides/${guide.slug}`,
};

type Row = { topic: string; kapa: string; folktender: string };

/** One row per question. Kapa facts are from kapa.ai and docs.kapa.ai, checked on the date in `guides.ts`. */
const rows: Row[] = [
  {
    topic: 'Where it answers',
    kapa: 'A widget on your docs site and help center, your support form, inside Zendesk, Slack and Discord',
    folktender: 'Discord, Slack and Telegram',
  },
  {
    topic: 'When it replies in Discord',
    kapa: 'When someone @mentions it. In a Forum channel it can answer every new post',
    folktender: 'When a message is a question or is addressed to it. It stays quiet in read-only channels',
  },
  {
    topic: 'What it reads',
    kapa: 'More than 20 kinds of sources, such as docs, websites, PDFs, GitHub, Zendesk, Salesforce, Confluence and Notion. It can also read old Discord Forum threads',
    folktender: 'Your docs site or repo. Each answer links to the page it used',
  },
  {
    topic: 'When the docs don’t have the answer',
    kapa: 'It says it doesn’t have enough information, and a report lists the questions your docs miss',
    folktender: 'It asks your team instead of guessing',
  },
  {
    topic: 'Bug reports posted in chat',
    kapa: 'Filing them in an issue tracker isn’t on its feature list',
    folktender: 'Files them in Linear, GitHub, Jira, GitLab, Asana or ClickUp, on its own or after your OK',
  },
  {
    topic: 'When a fix ships',
    kapa: 'Not on its feature list',
    folktender: 'Drafts a reply to everyone who reported the bug. Once you approve it, it posts in their threads',
  },
  {
    topic: 'Other uses',
    kapa: 'An MCP server so coding agents can read your docs, plus an API and SDKs',
    folktender: 'A dashboard with an Inbox where your team approves or skips each report',
  },
  {
    topic: 'Security listed on the site',
    kapa: 'SOC 2 Type II, GDPR, PII masking. SSO, SCIM and EU hosting on Enterprise',
    folktender: 'A privacy policy. No SOC 2 report or SSO listed',
  },
  {
    topic: 'Code and hosting',
    kapa: 'Hosted by Kapa',
    folktender: 'Hosted by us, or run it on your own server for free. Open source under the AGPL',
  },
  {
    topic: 'Price',
    kapa: 'Starter is free for 14 days. Growth: price on request. Enterprise: talk to sales. Discounts for open source projects that qualify',
    folktender: `Team ${team.price} a month (one community, 2,000 answers). Growth ${growth.price} a month (up to 3 communities, 5,000 answers). Scale: custom. 7-day free trial`,
  },
];

/** `/guides/folktender-vs-kapa-ai`: a plain comparison, answer first. */
export default function FolktenderVsKapaPage() {
  return (
    <LegalPage title={guide.title} updated={guide.updated}>
      {/* `<` is escaped so no text in the data can close the script tag. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }} />
      <p className="text-fg-3">By Aditya Umale, founder of Folktender</p>
      <p>
        Kapa.ai and Folktender both answer questions in Discord and Slack from your docs. Kapa answers in more places: your docs site, your support form, Zendesk, Slack and Discord. Folktender stays in community chats, adds Telegram, and also files the bug
        reports people post there, then replies to them when the fix is live. Folktender shows its prices and its code. Kapa’s paid plans are priced on request.
      </p>
      <p>
        We make Folktender, so read our side with that in mind. Every Kapa fact below comes from kapa.ai and its docs, checked on {guide.updated}. Products change, so check their site before you buy.
      </p>

      <h2>How do Folktender and Kapa.ai compare?</h2>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[40rem] border-collapse text-left text-xs leading-5">
          <thead className="bg-surface text-fg">
            <tr>
              <th scope="col" className="p-3 font-semibold">
                <span className="sr-only">Question</span>
              </th>
              <th scope="col" className="p-3 font-semibold">
                Kapa.ai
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
                <td className="p-3">{row.kapa}</td>
                <td className="p-3">{row.folktender}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>When is Kapa.ai the right pick?</h2>
      <ul>
        <li>You want the same AI answers on your docs site and support form, not only in chat.</li>
        <li>Your answers live in many tools, like Confluence, Salesforce or old Zendesk tickets.</li>
        <li>Your buyers ask for SOC 2, SSO or EU hosting.</li>
        <li>You want coding agents like Claude Code or Cursor to read your docs through an MCP server.</li>
      </ul>

      <h2>When is Folktender the right pick?</h2>
      <ul>
        <li>Your community is on Telegram, or on more than one chat app at once.</li>
        <li>Bug reports get lost in the chat and someone copies them into your tracker by hand.</li>
        <li>You want people who reported a bug to hear back when it’s fixed, in the thread where they reported it.</li>
        <li>You want to see the price before you sign up, or read the code first.</li>
      </ul>

      <h2>What happens to a bug report posted in Discord?</h2>
      <p>
        Say a member of the Driftnote server posts: “Export to CSV crashes since 2.3.” Two more people say the same thing that week.
      </p>
      <p>
        <strong>With Kapa,</strong> the bot answers if your docs or past threads cover the crash. If they don’t, it says so. Someone on your team still has to notice the report, open your tracker and file it, then remember to tell the three people when it’s fixed.
      </p>
      <p>
        <strong>With Folktender,</strong> the bot sees it’s a bug, not a question. It groups the three reports and puts one card in your Inbox. You click yes, and it files one issue in Linear. When the issue closes, it drafts a
        reply. You approve it, and it posts in each of the three threads.
      </p>
      <p>
        Our guides on <Link href="/guides/discord-bug-reports-to-github-issues">filing Discord bug reports to GitHub</Link> and <Link href="/guides/tell-discord-members-when-bug-is-fixed">telling members their bug is fixed</Link> cover the same steps without
        a bot.
      </p>

      <h2>Is there an open source Kapa.ai alternative?</h2>
      <p>
        Folktender is open source under the AGPL. You can <a href={brand.sourceUrl}>read the code</a> before you add it to your server, or <a href={`${brand.sourceUrl}/blob/master/docs/self-hosting.md`}>run it on your own server</a> for free. The hosted plans
        are for teams that don’t want to run it themselves. For the other open source options and their licenses, see <Link href="/guides/open-source-kapa-ai-alternatives">open source Kapa.ai alternatives you can self-host</Link>.
      </p>
      <p>
        If you need a bot that answers on your docs site too, our list of <Link href="/guides/best-discord-bots-answer-questions-from-docs">Discord bots that answer questions from your docs</Link> compares six options, Kapa and Folktender included.
      </p>

      <h2>Can you use both?</h2>
      <p>
        Yes, if you keep them apart. Put Kapa’s widget on your docs site and support form, and let Folktender handle the community chat and its bug reports. Don’t put two answer bots in the same Discord channel: members get two replies and trust neither.
      </p>

      <h2>How do you switch without annoying your members?</h2>
      <ol className="ml-5 flex list-decimal flex-col gap-2">
        <li>Point Folktender at the same docs Kapa reads, and add it to one help channel first.</li>
        <li>Ask both bots your 20 most common questions and compare the answers side by side.</li>
        <li>Fix the docs where either one got it wrong. Both answer from your docs, so better docs help either way.</li>
        <li>Turn on automatic bug filing only after a week of approving reports by hand.</li>
        <li>Remove the old bot from the channel, then tell members where to ask and how to reach a person.</li>
      </ol>

      <h2>What does Folktender cost?</h2>
      <p>
        Team is {team.price} a month for one community, after a 7-day free trial. Growth is {growth.price} a month for up to 3 communities. <Link href="/pricing">See pricing</Link> for what each plan includes, or read{' '}
        <Link href="/">how Folktender works</Link>.
      </p>
    </LegalPage>
  );
}
