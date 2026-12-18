import type { Metadata } from 'next';
import Link from 'next/link';
import { tiers } from '@/components/landing/pricing';
import { LegalPage } from '@/components/legal-page';
import { site } from '@/lib/site';
import { guides } from '../guides';

const guide = guides.find((g) => g.slug === 'discord-bug-reports-to-linear')!;
const [team] = tiers;

export const metadata: Metadata = {
  title: guide.title,
  description: 'Three ways to get Discord bug reports into Linear: Linear’s own Discord integration, Zapier, or a bot that files them for you. What each one does, and what it leaves to you.',
  alternates: { canonical: `/guides/${guide.slug}` },
  openGraph: { type: 'article', title: guide.title, url: `/guides/${guide.slug}` },
};

const article = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: guide.title,
  datePublished: '2026-12-18',
  dateModified: '2026-12-18',
  author: { '@type': 'Person', name: 'Aditya Umale', jobTitle: 'Founder' },
  publisher: { '@id': `${site.url}/#organization` },
  mainEntityOfPage: `${site.url}/guides/${guide.slug}`,
};

/** Shown as a code block: roughly what a filed Linear issue looks like, for a made-up product. */
const exampleIssue = `DRI-142  Sync stuck on "pending" after sign-in

What happened
Notes stay on "pending" and never sync.

Expected
Notes sync within a few seconds.

Steps to reproduce
1. Sign out and sign in again
2. Edit any note

Not provided yet
App version, operating system

Reported by 2 people in the community:
> sync has been stuck on pending since this morning
Sam · 2026-12-17 09:12 UTC · Discord
> same for me after I signed back in
Lena · 2026-12-17 09:40 UTC · Discord

Filed by Folktender from Discord`;

/** `/guides/discord-bug-reports-to-linear`: a plain how-to, answer first. */
export default function DiscordBugReportsToLinearPage() {
  return (
    <LegalPage title={guide.title} updated={guide.updated}>
      {/* `<` is escaped so no text in the data can close the script tag. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }} />
      <p className="text-fg-3">By Aditya Umale, founder of Folktender</p>
      <p>
        To track Discord bug reports in Linear, use Linear’s own Discord integration, a Zapier flow, or a bot that spots reports in chat and files them for you. Linear’s integration only works for people with a Linear account. So it suits your team, not your members.
      </p>
      <p>That last part decides most of this. Your members will never have Linear accounts, so someone has to carry their reports across.</p>

      <h2>What does Linear’s own Discord integration do?</h2>
      <p>Linear makes it. It adds three slash commands to your server:</p>
      <ul>
        <li>
          <code>/linear issue</code> creates an issue. You fill in the title and team, and can add a description, status, assignee and project.
        </li>
        <li>
          <code>/linear search</code> finds an issue and posts a link to it in the channel.
        </li>
        <li>
          <code>/linear wrap</code> posts what you started or finished in the last 24 hours.
        </li>
      </ul>
      <p>
        To set it up, a Linear admin turns it on for the workspace. Then each person goes to <strong>Settings &gt; Integrations &gt; Discord</strong> in Linear and links their own Discord account. Only linked people can use the commands.
      </p>

      <h2>How do you move member reports into Linear by hand?</h2>
      <ol className="ml-5 flex list-decimal flex-col gap-2">
        <li>Make a Forum channel called #bug-reports, so each report gets its own post.</li>
        <li>Use the post guidelines to ask for steps, the error and the app version.</li>
        <li>
          Someone on your team reads new posts and runs <code>/linear issue</code> for each real bug. Paste the post’s link in the description.
        </li>
        <li>
          To link more messages later, open the issue in Linear and use <strong>Link Discord message</strong> from its menu.
        </li>
        <li>Reply in the post with the issue ID, so the reporter knows it was seen.</li>
      </ol>
      <p>
        Two Linear settings help here. In any view, press <strong>F</strong>, then <strong>Links</strong>, then <strong>Discord</strong> to see every issue that came from Discord. And if you want reports checked before they reach the backlog, turn on Triage in{' '}
        <strong>Team Settings &gt; Automations &gt; Triage</strong>. Linear puts issues made by integrations there first.
      </p>
      <p>This works when reports stay in one channel and someone checks it every day. It breaks when bugs come up in #general, or that person is away.</p>

      <h2>Can Zapier send Discord messages to Linear?</h2>
      <p>
        Yes. Use the Discord trigger <strong>New Message Posted to Channel</strong> and the Linear action <strong>Create Issue</strong>, which needs a team. Map the message text to the description. On Zapier’s free plan it checks for new messages every 15 minutes.
      </p>
      <p>
        Every message in that channel becomes an issue, including “same here” replies, unless you add filters. Nothing checks for an issue that already exists, so one bug can become five issues. Use it when reports already come in a fixed shape, like a form.
      </p>

      <h2>Does Linear tell the reporter when the bug is fixed?</h2>
      <p>
        No. Linear’s Discord integration creates and finds issues, but it doesn’t post updates back. Linear’s docs say update notifications for Discord have no date yet. Someone has to go back to the thread and reply.
      </p>
      <p>
        Also, Done in Linear often isn’t the same as live. The fix may still be waiting for a deploy or a release. Reply too early and people update, still see the bug, and report it again. We wrote more on this in{' '}
        <Link href="/guides/tell-discord-members-when-bug-is-fixed">how to tell Discord members when their bug is fixed</Link>.
      </p>

      <h2>How does Folktender file Discord bug reports to Linear?</h2>
      <p>Folktender is a bot for Discord, Slack and Telegram. It answers questions from your docs, notices bug reports in normal chat and files them. Your members don’t need a Linear account. Setup for Linear:</p>
      <ol className="ml-5 flex list-decimal flex-col gap-2">
        <li>
          Add the bot to your Discord server and choose its channels. <strong>Read</strong> means it reads questions, bug reports and requests there. <strong>Answer</strong> means it may reply.
        </li>
        <li>
          In <strong>Settings</strong>, under <strong>Issue tracker</strong>, click <strong>Connect a tracker</strong>, pick Linear and allow access. Then choose the <strong>Team for new issues</strong> and click <strong>Save destination</strong>.
        </li>
        <li>
          Choose who approves. With <strong>File new bug reports and requests automatically</strong> on, the bot files each report itself and tells your team. Turn it off and each report waits for your OK in the <strong>Inbox</strong>.
        </li>
      </ol>
      <p>
        The issue has what happened, what was expected, steps, the error and the environment, plus what the reporter hasn’t said yet. Below that it quotes each reporter and links to their message. If an open issue already covers the bug, the new report is added to that issue instead.
      </p>
      <p>Say two members of a made-up app called Driftnote say sync is stuck. The Linear issue looks roughly like this:</p>
      <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs leading-5 text-fg-2">{exampleIssue}</pre>

      <h2>How does Folktender know a Linear fix is live?</h2>
      <p>
        With only Linear connected, it can’t see your deploys. So when the issue moves to Done, the bot asks you whether the fix is live.
      </p>
      <p>
        Connect GitHub too and it checks for you. It looks at the pull requests linked to the Linear issue and waits until that code reaches a production deploy or a release. Then it drafts an “It shipped” reply in each reporter’s thread, and those wait for your OK in the Inbox.
      </p>

      <h2>Which way should you pick?</h2>
      <p>
        My honest take: if the people reporting bugs are your own team, Linear’s integration is enough. Same if your server is small and one person already reads every report.
      </p>
      <p>
        Use Zapier when reports arrive in a fixed shape and you only need them moved. Use Folktender when members report bugs all over the server, the same bug comes in more than once, and you want reporters told when the fix is live. Filing to GitHub instead? See{' '}
        <Link href="/guides/discord-bug-reports-to-github-issues">how to turn Discord bug reports into GitHub issues</Link>.
      </p>

      <h2>What does Folktender cost?</h2>
      <p>
        Team is {team.price} a month for one community, after a 7-day free trial. <Link href="/pricing">See pricing</Link> for what each plan includes, or read <Link href="/">how Folktender works</Link>.
      </p>
    </LegalPage>
  );
}
