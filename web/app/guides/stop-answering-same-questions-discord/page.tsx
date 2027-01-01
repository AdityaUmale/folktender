import type { Metadata } from 'next';
import Link from 'next/link';
import { tiers } from '@/components/landing/pricing';
import { LegalPage } from '@/components/legal-page';
import { site } from '@/lib/site';
import { guides } from '../guides';

const guide = guides.find((g) => g.slug === 'stop-answering-same-questions-discord')!;
const [team] = tiers;

export const metadata: Metadata = {
  title: guide.title,
  description: 'Find the questions that keep coming back, answer each one once in your docs, put those answers where members look first, and let a bot handle the rest. Steps with the real Discord settings.',
  alternates: { canonical: `/guides/${guide.slug}` },
  openGraph: { type: 'article', title: guide.title, url: `/guides/${guide.slug}` },
};

const article = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: guide.title,
  datePublished: '2026-12-16',
  dateModified: '2026-12-16',
  author: { '@type': 'Person', name: 'Aditya Umale', jobTitle: 'Founder' },
  publisher: { '@id': `${site.url}/#organization` },
  mainEntityOfPage: `${site.url}/guides/${guide.slug}`,
};

/** Shown as a code block: a tally of one week of #help, for a made-up product. */
const tally = `How do I export to PDF?            ||||| ||
Is there a dark mode?              ||||
Why is sync stuck on "pending"?    ||||
Does it work on Linux?             |||
How do I cancel my plan?           ||`;

/** Shown as a code block: roughly what an answer looks like in a thread, for a made-up product. */
const exampleAnswer = `#help
  Sam: does driftnote work on linux?
  Folktender: Yes. There's an AppImage and a .deb for
              Ubuntu 22.04 and newer. Install steps here:
              https://example.com/driftnote/docs/linux`;

/** `/guides/stop-answering-same-questions-discord`: a plain how-to, answer first. */
export default function StopAnsweringSameQuestionsPage() {
  return (
    <LegalPage title={guide.title} updated={guide.updated}>
      {/* `<` is escaped so no text in the data can close the script tag. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }} />
      <p className="text-fg-3">By Aditya Umale, founder of Folktender</p>
      <p>
        To stop answering the same questions in Discord, find the ones that keep coming back, answer each one once in your docs, and put those answers where new members look first. Then reply with a link instead of typing it again. What’s left, a bot can answer from
        the same docs.
      </p>
      <p>Most of the work is the first two steps. Skip them and no bot will save you, because it has nothing good to answer from.</p>

      <h2>Why do members keep asking the same thing?</h2>
      <p>Because asking is faster than looking. Discord search is fine if you know the right word, and most people don’t. The answer you typed last week is now buried far up the channel.</p>
      <p>And often the answer isn’t written down anywhere outside chat. It lives in your head, so the only way to get it is to ask you.</p>

      <h2>Which questions come up most?</h2>
      <p>Don’t guess. Count them.</p>
      <ol className="ml-5 flex list-decimal flex-col gap-2">
        <li>Open your busiest help channel and scroll back one week.</li>
        <li>Write down every question, in a few words. When one comes up again, add a mark next to it.</li>
        <li>
          Use Discord search to check the ones you suspect. Type a word like <code>export</code> with <code>in:</code> and your channel name, and see how often it shows up.
        </li>
        <li>Sort the list. The top of it is your to-do list.</li>
      </ol>
      <p>For a made-up note app called Driftnote, a week might look like this:</p>
      <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs leading-5 text-fg-2">{tally}</pre>
      <p>A short list usually does most of the damage. Fix those first and leave the rest.</p>

      <h2>Where should each answer live?</h2>
      <p>
        On a page in your docs, not in a Discord message. A docs page has its own link, shows up in Google, and you fix it in one place when the product changes. A pinned message goes stale and nobody updates it.
      </p>
      <p>For each question on your list:</p>
      <ol className="ml-5 flex list-decimal flex-col gap-2">
        <li>Use the member’s own words as the heading. “Does it work on Linux?” beats “Platform support”.</li>
        <li>Answer in the first sentence. Put the steps after it.</li>
        <li>If the answer is “not yet”, say that too. It still stops the question.</li>
      </ol>
      <p>If you don’t have a docs site, a single FAQ page on your website is fine to start.</p>

      <h2>How do you get answers in front of people before they ask?</h2>
      <p>Put them in the places members see first. Discord has three good ones.</p>
      <p>
        <strong>Server Guide.</strong> New members see it right after they join. Go to <strong>Server Settings</strong>, then <strong>Onboarding</strong>. After the default channels and questions, you set up the Server Guide. Under <strong>Resources</strong>, you can turn a
        read-only channel, like #faq, into a resource page. It’s only for Community servers.
      </p>
      <p>
        <strong>A Forum channel for help.</strong> One post per question keeps answers findable, and the post title is what people search. Write <strong>Post Guidelines</strong> that ask people to search first, and add tags like Install, Billing and Bug. Our guide on{' '}
        <Link href="/guides/discord-bug-reports-to-github-issues">turning Discord bug reports into GitHub issues</Link> walks through setting one up.
      </p>
      <p>
        <strong>The channel topic.</strong> Put your docs link in the topic of every help channel. It sits at the top of the screen, where people actually look.
      </p>

      <h2>What do you do when someone asks anyway?</h2>
      <p>Reply with the link and one line, not the full answer. “Yes, here’s how: link.” Keep your docs links in a note so you can paste them fast.</p>
      <p>
        When a question isn’t in your docs yet, answer it, then add it. That’s how the list shrinks. If you answer something twice in a week, it gets a page.
      </p>
      <p>Don’t tell people to “check the FAQ” without a link. It feels like a brush-off, and they’ll ask someone else.</p>

      <h2>Can a bot answer the repeat questions for you?</h2>
      <p>Yes. There are two kinds.</p>
      <p>
        <strong>Keyword and command bots.</strong> You write the answers, and the bot replies when someone types a command or a word you picked. They’re often free, and they never say anything you didn’t write. But the member has to know the command, and they miss the question when it’s worded
        differently.
      </p>
      <p>
        <strong>AI bots that read your docs.</strong> They answer the question however it’s worded, from the pages you wrote in the steps above. Look for one that links the page it used, and asks your team when your docs don’t cover it. A bot that guesses is worse than no
        bot. Our list of <Link href="/guides/best-discord-bots-answer-questions-from-docs">Discord bots that answer questions from your docs</Link> compares six.
      </p>

      <h2>How does Folktender handle repeat questions?</h2>
      <p>
        You point it at your docs site or GitHub repo and pick the channels it should watch. It answers questions in the thread, from your docs, with a link to the page it used:
      </p>
      <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs leading-5 text-fg-2">{exampleAnswer}</pre>
      <ul className="ml-5 flex list-disc flex-col gap-2">
        <li>It replies only to questions and to messages addressed to it. It stays quiet in read-only channels and limits how often it replies to any one member.</li>
        <li>
          When it isn’t sure, it doesn’t guess. The question lands in your <strong>Inbox</strong> as a card, and your answer goes back to the member in their thread. Save it to Knowledge and it answers the next one itself.
        </li>
        <li>
          Your team can teach it a fact from chat with <code>/cm-remember</code>, like “Linux builds need Ubuntu 22.04 or newer”.
        </li>
        <li>
          <strong>Overview</strong> groups the same questions into topics, so you can see which ones still come up most. Those are the docs pages to write or fix next.
        </li>
      </ul>
      <p>
        It works the same in Slack and Telegram (see <Link href="/guides/telegram-support-bot">how to set up a Telegram support bot</Link>). And when the question is really a bug report, it files it in your issue tracker and later tells the member when the fix is out. See{' '}
        <Link href="/guides/tell-discord-members-when-bug-is-fixed">how it tells members their bug is fixed</Link>.
      </p>

      <h2>Do you need a bot at all?</h2>
      <p>
        My honest take: if you get a few questions a day and someone replies within a few hours, no. A Server Guide, a help forum and good docs will cut most of them. A bot starts to pay off when the same questions come in every day, at night, and the team is answering
        instead of building.
      </p>
      <p>
        If you also need private tickets, see <Link href="/guides/discord-support-bot">ticket bots vs AI answer bots for Discord support</Link>.
      </p>

      <h2>What does Folktender cost?</h2>
      <p>
        Team is {team.price} a month for one community, after a 7-day free trial. <Link href="/pricing">See pricing</Link> for what each plan includes, or read <Link href="/">how Folktender works</Link>.
      </p>
    </LegalPage>
  );
}
