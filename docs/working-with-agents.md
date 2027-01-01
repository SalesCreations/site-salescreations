# Ask an AI agent for a change

For whoever asks Claude Code, Codex, Cursor or another agent to work on this site. The rules the agent follows are in [AGENTS.md](../AGENTS.md); this page is about what you write.

## Write the request in four parts

An agent starts without knowing what you want or how you will judge it. AGENTS.md covers what is true for every task, so write only what is specific to this one:

| Part | Answers |
|---|---|
| **Goal** | Who has which problem, and what changes for them? |
| **Method** | Where should it start, and what should it copy? |
| **Do not** | What must stay as it is? |
| **Validate** | What must be true at the end, and how is it checked? |

Example:

```
Goal: Brazilian visitors click the résumé button on /pt-br/about and get the
English PDF. They should get the Portuguese one.

Method: The button is app/components/banners/BannerCta.vue. Both PDFs are
already in public/. Put the button text in the locale files.

Do not: Rename the PDFs, or change the open_my_resume event.

Validate: pnpm generate finishes. /about links to cv-rafael-en.pdf and
/pt-br/about links to cv-rafael-pt-br.pdf, by direct link and through the menu.
```

## Review before merging

Merging to `main` publishes the site, and there are no automated tests. You are the last check. In a new session, so the agent does not defend its own work, ask:

```
Review this branch against main. Do not trust the pull request description: read
the code. Look for regressions in either language, private values that reach the
browser, duplicated or unused code, and docs/ pages that no longer match.
List the problems by severity and recommend: merge, fix or reject.
```

Then open the Netlify preview yourself.

## Keep what was learned

A chat is lost when it ends. Before closing a session, decide where each thing goes:

| What | Where |
|---|---|
| A decision and its reason | [Architecture](architecture.md#decisions) |
| A failure and its fix | [Troubleshooting](troubleshooting.md) |
| A rule every agent must follow | [AGENTS.md](../AGENTS.md) |
| Unfinished work, or what to do next | The pull request, or your memory tool |
