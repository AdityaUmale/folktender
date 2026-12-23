import type { Metadata } from 'next';
import Link from 'next/link';
import { tiers } from '@/components/landing/pricing';
import { LegalPage } from '@/components/legal-page';
import { brand } from '@/lib/brand';
import { site } from '@/lib/site';
import { guides } from '../guides';

const guide = guides.find((g) => g.slug === 'telegram-support-bot')!;
const [team, growth] = tiers;

export const metadata: Metadata = {
  title: guide.title,
  description: 'How to set up a Telegram support bot for your group: let it read every message, point it at your docs, and decide who answers what it can’t. Plus what works differently from Discord.',
  alternates: { canonical: `/guides/${guide.slug}` },
  openGraph: { type: 'article', title: guide.title, url: `/guides/${guide.slug}` },
};

const article = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: guide.title,
  datePublished: '2026-12-23',
  dateModified: '2026-12-23',
  author: { '@type': 'Person', name: 'Aditya Umale', jobTitle: 'Founder' },
  publisher: { '@id': `${site.url}/#organization` },
  mainEntityOfPage: `${site.url}/guides/${guide.slug}`,
};

/** Shown as a code block: roughly how an answer looks in a Telegram group, for a made-up product. */
const exampleAnswer = `Priya
can I export a board to CSV on the free plan?

Folktender (reply to Priya)
Yes. Open the board, then Board menu > Export > CSV.
It works on every plan.
Source: docs.example.com/boards/export
🤖 Automated reply`;

/** `/guides/telegram-support-bot`: a plain how-to, answer first. */
export default function TelegramSupportBotPage() {
  return (
    <LegalPage title={guide.title} updated={guide.updated}>
      {/* `<` is escaped so no text in the data can close the script tag. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }} />
      <p className="text-fg-3">By Aditya Umale, founder of Folktender</p>
      <p>
        A Telegram support bot for a group reads members’ questions, answers from your docs, and passes the rest to your team. To set one up, add the bot to the group, make sure it can read every message, point it at your docs, and choose who answers what it can’t.
      </p>
      <p>The step people miss is the second one. By default, Telegram only shows a bot a small part of what’s said in a group.</p>

      <h2>Which kind of Telegram support bot do you need?</h2>
      <p>“Telegram support bot” means two different things:</p>
      <ul>
        <li>
          <strong>A ticket bot.</strong> Members message the bot in private. Your team sees each message in a private group and replies there, and the bot sends the reply back. There are free, open source ones on GitHub. Pick this if your support happens one to one.
        </li>
        <li>
          <strong>A bot in your group.</strong> It sits in the group where members already ask, and answers in public. Everyone sees the answer, so the next person doesn’t ask again. Pick this if your group is where the questions are.
        </li>
      </ul>
      <p>The rest of this page is about the second kind.</p>

      <h2>Why does a bot in a Telegram group only see some messages?</h2>
      <p>
        Telegram adds every bot to a group in <a href="https://core.telegram.org/bots/features#privacy-mode">privacy mode</a>. In that mode it only sees commands meant for it and replies to its own messages. A member who asks “how do I reset my password?” in plain text is invisible to it.
      </p>
      <p>There are two ways around it:</p>
      <ul>
        <li>Make the bot an admin of the group. Admin bots always see every message.</li>
        <li>The bot’s owner turns privacy mode off in BotFather. This only applies to groups the bot joins afterwards, so you remove the bot and add it again.</li>
      </ul>
      <p>Most members just ask, without an @mention. So check this first if your bot seems to ignore people.</p>

      <h2>How do you set up Folktender in a Telegram group?</h2>
      <p>You need to own the group, or be an admin who can add admins:</p>
      <ol className="ml-5 flex list-decimal flex-col gap-2">
        <li>Sign in at folktender.com. You can sign in with Telegram, Google, Discord or Slack.</li>
        <li>
          In setup, pick <strong>Telegram</strong> and click <strong>Add the bot to a Telegram group</strong>.
        </li>
        <li>
          Click <strong>Open the bot in Telegram</strong> and tap the number the page shows. This links your Telegram account. Cards that need your OK will come to this private chat.
        </li>
        <li>
          Click <strong>Add the bot to your group</strong> and pick the group. The links work for 30 minutes.
        </li>
        <li>Add your docs: a docs site, a GitHub repo, or text you paste in.</li>
        <li>
          If your group uses Topics, tick the topics the bot should read. Each topic shows up once someone posts in it, because Telegram doesn’t let bots list topics.
        </li>
        <li>
          Open <strong>Settings</strong>, then <strong>Communities</strong>. If the group says <strong>Only sees mentions</strong>, make the bot an admin in the group.
        </li>
      </ol>

      <h2>What happens when a member asks a question?</h2>
      <p>
        The bot replies to the question with an answer from your docs and a link to the page it used. Each answer is marked as automated, so nobody thinks it came from your team. Say a member of a made-up app called Acme Boards asks about exports:
      </p>
      <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs leading-5 text-fg-2">{exampleAnswer}</pre>
      <p>If the member replies to that answer with a follow-up, like “and on mobile?”, the bot knows it’s for it and uses the earlier messages.</p>

      <h2>What if your docs don’t cover the question?</h2>
      <p>The bot doesn’t guess. It stays quiet in the group and sends a card to your private chat with the bot:</p>
      <ol className="ml-5 flex list-decimal flex-col gap-2">
        <li>
          Tap <strong>Answer it</strong>.
        </li>
        <li>Reply to the bot’s prompt with your answer.</li>
        <li>The bot posts it in the group and mentions the member who asked.</li>
      </ol>
      <p>
        The same card is in the <strong>Inbox</strong> on the dashboard. Save your answer to <strong>Knowledge</strong> and the bot can answer the next person itself. More on that in{' '}
        <Link href="/guides/stop-answering-same-questions-discord">how to stop answering the same questions</Link>. It’s written for Discord, but the steps are the same.
      </p>

      <h2>What happens to bug reports posted in Telegram?</h2>
      <p>
        The bot thanks the reporter once in the group. Then it files the report in your issue tracker: Linear, GitHub, Jira, GitLab, Asana or ClickUp. If an open issue already covers the bug, the report is added to that issue instead of making a new one.
      </p>
      <p>
        Want to OK each one first? Turn off <strong>File new bug reports and requests automatically</strong>. Then each report waits as a card, and you tap <strong>Create issue</strong>.
      </p>
      <p>
        When the issue closes, the bot drafts a reply to everyone who reported it. Approve it, and it posts in the group. See{' '}
        <Link href="/guides/tell-discord-members-when-bug-is-fixed">how to tell members when their bug is fixed</Link>.
      </p>

      <h2>What works differently from Discord?</h2>
      <p>Telegram’s rules for bots are stricter:</p>
      <ul>
        <li>The bot can’t read old messages. It starts from the moment you add it.</li>
        <li>It has one name and logo in every group. In Discord you can rename it per server.</li>
        <li>It only sees reactions, like a 👍 on an answer, when it’s an admin.</li>
        <li>Your approval cards go to your private chat with the bot, not to a channel.</li>
      </ul>
      <p>
        Also, every group admin counts as your team. If you have admins who aren’t on your team, keep that in mind before you add the bot.
      </p>

      <h2>Do you need a bot at all?</h2>
      <p>
        My honest take: if one person already reads every message in the group each day, start with a pinned message that links your docs and answers the top five questions.
      </p>
      <p>
        A bot is worth it when the same questions keep coming at night, in other time zones, or faster than you can read. It also helps when bug reports get lost in the chat. If your group is small and quiet, you probably don’t need one yet.
      </p>

      <h2>Can one bot cover Telegram and Discord together?</h2>
      <p>
        Yes. One Folktender workspace can hold a Telegram group, a Discord server and a Slack workspace. They share the same docs and the same Inbox. Our{' '}
        <Link href="/guides/best-discord-bots-answer-questions-from-docs">list of bots that answer from docs</Link> also shows which other tools work in Telegram.
      </p>

      <h2>What does Folktender cost?</h2>
      <p>
        {team.name} is {team.price} a month for one Discord, Slack or Telegram community, after a 7-day free trial. {growth.name} is {growth.price} a month for up to 3 communities. <Link href="/pricing">See pricing</Link>.
      </p>
      <p>
        Folktender is also open source. You can <a href={`${brand.sourceUrl}/blob/master/docs/self-hosting.md`}>run it on your own server</a> for free, with your own Telegram bot from BotFather.
      </p>
    </LegalPage>
  );
}
