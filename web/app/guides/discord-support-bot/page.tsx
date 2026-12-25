import type { Metadata } from 'next';
import Link from 'next/link';
import { tiers } from '@/components/landing/pricing';
import { LegalPage } from '@/components/legal-page';
import { brand } from '@/lib/brand';
import { site } from '@/lib/site';
import { guides } from '../guides';

const guide = guides.find((g) => g.slug === 'discord-support-bot')!;
const [team, growth] = tiers;

export const metadata: Metadata = {
  title: guide.title,
  description: 'A Discord support bot either opens private tickets for your team or answers questions in public from your docs. What each kind does, what it costs, and how to run both in one server.',
  alternates: { canonical: `/guides/${guide.slug}` },
  openGraph: { type: 'article', title: guide.title, url: `/guides/${guide.slug}` },
};

const article = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: guide.title,
  datePublished: '2026-12-25',
  dateModified: '2026-12-25',
  author: { '@type': 'Person', name: 'Aditya Umale', jobTitle: 'Founder' },
  publisher: { '@id': `${site.url}/#organization` },
  mainEntityOfPage: `${site.url}/guides/${guide.slug}`,
};

type Bot = { name: string; kind: string; ai: string; tickets: string; price: string };

/** One row per bot. Every fact is from that company's own site, checked on the date in `guides.ts`. */
const bots: Bot[] = [
  {
    name: 'Ticket Tool',
    kind: 'Ticket bot',
    ai: 'No',
    tickets: 'Yes. Panels with buttons, forms before a ticket opens, transcripts, saved replies',
    price: 'Free. Premium is €7.46 a month on its site',
  },
  {
    name: 'Tickets',
    kind: 'Ticket bot',
    ai: 'No. Premium suggests your Knowledge Base articles when a ticket opens',
    tickets: 'Yes. Panels, forms, transcripts, claiming, a team per ticket type',
    price: 'Free. Premium is $2.99 a month per server',
  },
  {
    name: 'Mava',
    kind: 'Help desk with AI',
    ai: 'Yes, in public channels and in tickets, with hand-over to a person',
    tickets: 'Yes, in one inbox with Telegram, Slack, email and web chat',
    price: 'Free for 30 requests a month. Then $39, $99 or $199 a month',
  },
  {
    name: 'Folktender',
    kind: 'AI answers in public',
    ai: 'Yes, from your docs site or repo, with a link to the page it used. Asks your team when the docs don’t cover it',
    tickets: 'No private tickets. Files bug reports in your issue tracker and replies when the fix is live',
    price: `${team.price} or ${growth.price} a month. 7-day free trial`,
  },
];

/** `/guides/discord-support-bot`: ticket bots vs AI answer bots, answer first. */
export default function DiscordSupportBotPage() {
  return (
    <LegalPage title={guide.title} updated={guide.updated}>
      {/* `<` is escaped so no text in the data can close the script tag. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }} />
      <p className="text-fg-3">By Aditya Umale, founder of Folktender</p>
      <p>
        A Discord support bot does one of two jobs. A ticket bot opens a private space where a member talks to your team. An AI support bot answers questions in your public channels from your docs, and hands the rest to you. Many servers use both: AI for how-to
        questions, tickets for private ones.
      </p>
      <p>We make Folktender, which is the second kind. So read our row with that in mind.</p>

      <h2>What does a ticket bot do?</h2>
      <p>It turns a question into a private conversation:</p>
      <ol className="ml-5 flex list-decimal flex-col gap-2">
        <li>You post a panel in a channel, with a button for each topic, like Billing or Appeals.</li>
        <li>A member clicks a button. Some bots ask a few questions first.</li>
        <li>The bot opens a private channel or thread that only that member and your support team can see.</li>
        <li>A person on your team answers.</li>
        <li>Someone closes the ticket, and the bot can save a transcript.</li>
      </ol>
      <p>Use it for anything a member shouldn’t post in public: payments, account problems, ban appeals, reports about other members.</p>

      <h2>What does an AI support bot do?</h2>
      <p>
        It reads the channels where members already ask, and replies with an answer from your docs. Everyone sees the answer, so the next person finds it instead of asking again. A good one links the page it used and asks your team when your docs don’t
        cover the question, instead of guessing.
      </p>
      <p>Use it for how-to questions that have one right answer: install steps, settings, limits, “does it work with X?”.</p>

      <h2>How do these Discord support bots compare?</h2>
      <p>Facts from each company’s own site, checked on {guide.updated}. Prices change, so check theirs before you pick.</p>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5">
          <thead className="bg-surface text-fg">
            <tr>
              <th scope="col" className="p-3 font-semibold">
                Bot
              </th>
              <th scope="col" className="p-3 font-semibold">
                Kind
              </th>
              <th scope="col" className="p-3 font-semibold">
                AI answers
              </th>
              <th scope="col" className="p-3 font-semibold">
                Private tickets
              </th>
              <th scope="col" className="p-3 font-semibold">
                Price
              </th>
            </tr>
          </thead>
          <tbody>
            {bots.map((bot) => (
              <tr key={bot.name} className="border-t border-border align-top">
                <th scope="row" className="p-3 font-semibold text-fg">
                  {bot.name}
                </th>
                <td className="p-3">{bot.kind}</td>
                <td className="p-3">{bot.ai}</td>
                <td className="p-3">{bot.tickets}</td>
                <td className="p-3">{bot.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Want more AI options? Our <Link href="/guides/best-discord-bots-answer-questions-from-docs">list of Discord bots that answer from your docs</Link> compares six of them.
      </p>

      <h2>Which kind do you need?</h2>
      <ul>
        <li>
          <strong>Most questions are private.</strong> Payments, accounts, appeals. Start with a free ticket bot. AI won’t help much here.
        </li>
        <li>
          <strong>Most questions are how-to.</strong> The same ten questions, asked in different words. Use an AI bot in your help channels.
        </li>
        <li>
          <strong>Both.</strong> Run a ticket bot and an AI bot side by side, as below. Or pick a help desk like Mava that does both in one inbox.
        </li>
      </ul>

      <h2>How do you run a ticket bot and an AI bot in one server?</h2>
      <ol className="ml-5 flex list-decimal flex-col gap-2">
        <li>Keep one public place for questions, like #help or a Forum channel. The AI bot answers there.</li>
        <li>Post the ticket panel in its own channel, like #private-support, with buttons only for private topics.</li>
        <li>Don’t let the AI bot read the ticket channels. They hold private details, and your team answers those.</li>
        <li>Put one line in the #help channel topic: “Payment or account problem? Open a ticket in #private-support.”</li>
        <li>When someone posts a private problem in #help, point them to the panel. Don’t ask for details in public.</li>
      </ol>

      <h2>How do you set up Folktender as the AI side?</h2>
      <ol className="ml-5 flex list-decimal flex-col gap-2">
        <li>Sign in at folktender.com and pick Discord.</li>
        <li>
          Click <strong>Add the bot to your server</strong> and pick your server.
        </li>
        <li>
          In the channel list, tick <strong>Read</strong> and <strong>Answer</strong> for your help channels. Leave the ticket channels unticked. Click <strong>Save channels</strong>.
        </li>
        <li>Add your docs: a docs site, a GitHub repo, or text you paste in.</li>
        <li>Start the 7-day trial. The bot starts answering once it has read your docs.</li>
      </ol>
      <p>
        It answers in a thread under the question, with a link to the doc it used. When the docs don’t cover a question, it doesn’t guess. A card shows up in a private channel it makes, {brand.approvalChannel}, and in your <strong>Inbox</strong>. Your
        answer goes back to the member in their thread.
      </p>

      <h2>What happens to bug reports?</h2>
      <p>
        In a ticket, a bug report is between one member and your team. Unless your ticket bot is connected to your tracker, someone copies it over by hand. And nobody else sees it, so the next person reports the same bug.
      </p>
      <p>
        Folktender spots bug reports in your public channels and files them in Linear, GitHub, Jira, GitLab, Asana or ClickUp. When the fix is live, it drafts a reply to each person in the thread where they reported it, and posts it after your OK. See{' '}
        <Link href="/guides/discord-bug-reports-to-github-issues">how to turn Discord bug reports into GitHub issues</Link>.
      </p>

      <h2>Do you need a bot at all?</h2>
      <p>
        My honest take: if you get a few questions a day and someone answers within a few hours, you don’t. Use a Forum channel for help and pin your docs link. Our guide on{' '}
        <Link href="/guides/stop-answering-same-questions-discord">how to stop answering the same questions in Discord</Link> has the steps.
      </p>
      <p>Add a ticket bot when private questions start showing up in public. Add an AI bot when the same questions come in every day and nobody is online at night.</p>

      <h2>What does Folktender cost?</h2>
      <p>
        {team.name} is {team.price} a month for one Discord, Slack or Telegram community, after a 7-day free trial. {growth.name} is {growth.price} a month for up to 3 communities. <Link href="/pricing">See pricing</Link>.
      </p>
      <p>
        It’s also open source. You can <a href={`${brand.sourceUrl}/blob/master/docs/self-hosting.md`}>run it on your own server</a> for free.
      </p>
    </LegalPage>
  );
}
