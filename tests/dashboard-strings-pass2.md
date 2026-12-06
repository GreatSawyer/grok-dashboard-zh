# Pass 2: additional real strings from grok.com/dashboard (tabs, dropdowns, dialogs). Verbatim.

## Billing > Invoices (/dashboard/billing/invoices)
Date range | All | Today | Last 7 days | Last 30 days | This month | Last month | November 2026 | December 2026 | Su Mo Tu We Th Fr Sa (weekday headers) | No invoices yet | Your invoices | Invoices appear here once you are billed. | used this month

## Storage (?view=collections)
Storage | Collections | Create collection | No collections yet | Create a collection so Grok can search the files in it. | File | Collections | Type | Size | Uploaded | Actions

## Plugins
Plugins | Name | Type | Category | Tools enabled | Permissions | Users enabled | Actions | Suggested | Create menu: Plugin | Custom MCP
Skills tab (/dashboard/plugins/skills): Search skills | Built-in skills | Show 37 more | Show less
Skill names stay untranslated (agent-sdk-audit ... walkthrough-artifacts). Skill descriptions, translate each:
- Audit an existing Agent SDK agent without changing it: version and upgrade path, hosted state and secrets, retries and duplicate side effects, the deterministic-path budget, channels, evals, and latency.
- Guardrails for running the BDK CLI from an agent: --json output, exit codes, --fields and --limit, --dry-run before every change, --yes only after the person approves, secrets off argv, and command output as untrusted data.
- Create, build, or scaffold a new agent or bot, including first-time requests like "create my first agent" and projects using Agent SDK, `agent-sdk`, `@grok/agent-sdk`, or BDK.
- Diagnose a misbehaving local Agent SDK agent: blank playground, missing sessions, failed reads, webhook 401s, 403/409.
- Deploy or redeploy an Agent SDK project to Cursor-managed hosting using the cursor-agent-sdk MCP tools in Cloud Agents, or the CLI with an attached service account in CI.
- Author and run defineEval cases.
- Orient on Agent SDK layout, local runtime, sessions, and invariants (Node not Bun, root evals/, typecheck after tsx, memory in host.kv).
- Build and test GitHub-driven Agent SDK agents: githubChannel hooks (auth turn vs host task), cursorAccount / --cursor-events, and local test tiers (fixtures, replay, forward).
- Improve one existing Agent SDK agent: pin fixtures, measure, change one lever, remeasure, lock the win with an eval.
- Authorize host MCP OAuth for defineConnection({ url, oauth: true }): npx --yes "@grok/agent-sdk@0.7.7" mcp oauth, local tokens, advertiseTools, egress, and the hosted cursorAccount path.
- Migrate an Agent SDK project from hosted architecture v1 to v2: upgrade the package, remove v1-only code, and redeploy.
- Wire OpenTelemetry export with OTEL_* environment variables.
- Wire Slack to an Agent SDK agent.
- Wire Microsoft Teams to an Agent SDK agent with an Azure Bot the user owns.
- Give an app published with publish-app its own Postgres database.
- Know who is viewing an app published with publish-app as private or team.
- Keep a PR merge-ready by triaging comments, resolving clear conflicts, and fixing CI in a loop.
- A Cursor Canvas is a live React app that the user can open beside the chat.
- Create Cursor hooks.
- Create Cursor rules for persistent AI guidance.
- Create Cursor Agent Skills.
- Create custom subagents for specialized AI tasks.
- Link this repository to a Vercel project and deploy it using the Vercel MCP tools.
- Explain, inspect, configure, and troubleshoot Cloud Agent development environments.
- Set a goal that Grok Build will pursue to completion.
- Run a prompt or skill in this session on a recurring or variable interval (e.g. /loop 5m /foo).
- Verify that a Cloud Agent environment works with prebuilt environment builds and recommend any required changes.
- Convert 'Applied intelligently' Cursor rules (.cursor/rules/*.mdc) and slash commands (.cursor/commands/*.md) to Agent Skills format (.cursor/skills/).
- Create a Cursor-hosted repo for the current project and push it.
- Install, sign in, update, or repair the origin CLI for repos hosted on Cursor (origin.cursor.com).
- Rename the current chat to match its focus.
- Review code changes with the Bugbot or Security Review subagent.
- Review code changes with Bugbot subagent.
- Review code changes with Security Review subagent.
- Guide users building apps, scripts, CI pipelines, or automations on top of the Cursor SDK - TypeScript (`@cursor/sdk`) or Python (`cursor-sdk` / `cursor_sdk`).
- Save, back up, or share the current project on Cursor — creates a repo (a saved, versioned copy that isn't public) even for users who have never used git, handling all setup automatically.
- Runs the rest of a /shell request as a literal shell command.
- Split current work into small reviewable PRs.
- Configure a custom status line in the CLI.
- Wait for external events (GitHub or Origin CI/PR, Slack messages, Linear issues) by subscribing with the cursor-subscriptions MCP tools instead of polling.
- View and modify Cursor CLI configuration settings in ~/.cursor/cli-config.json.
- Modify Cursor/VSCode user settings in settings.json.
- Create walkthrough artifacts (screenshots and screen recordings) that prove code changes work.

## Logs
Logs | (date picker same options as above)

## Models
Models | Cluster options: All, us-east-1, eu-west-1, us-west-2, us-central-1 | Current: Tier 0 | See details dialog: Rate limits | Add credits to unlock more | Tier | Minimum spend | Current | Tier 0..Tier 4 | Cancel | Top up
Show 5 more | Show less | Vision | Voice & Audio | Realtime voice | Audio | Text to Speech | Text to speech | Speech to text | REST | Streaming | Deprecated
Descriptions: SpaceXSI's frontier model for coding, agentic tasks, and knowledge work. | SpaceXSI's intelligent coding model for agentic software, engineering, and workflow tasks. | Previous-generation reasoning model. | High-speed reasoning with industry-leading agentic tool calling. | Fast, cost-efficient responses powered by our flagship architecture. | Previous-generation speech-to-speech model.
Dynamic: "$0.08 / minute ($4.80 / hour)", "$15.00 / 1M characters", "$0.10 / hr", "7,200 RPM · 150 RPS · 50M TPM", "10 CST", "50 RPS · 100 CST". Model names untranslated (Grok 4.20 (Non-Reasoning) -> keep name, may translate "(Non-Reasoning)" as （非推理）).

## Voice library
Voice library | Displaying 10 / 25 / 50 | Page N of 3 | Grok Voice API (link) | voice names untranslated

## Account menu Help submenu
Cursor documentation | Grok documentation | Send feedback | Status | Grok API terms

## My settings extras
My settings | Forgot to merge an account? | You still can. | Enabled | Change | Manage | Connect | Cursor account | Linked | X account | Sign in to Grok with X. | Theme options: System, Light, Dark | Session rows: Web / Cursor, Desktop App / Cursor, Chrome on Linux / Grok (location like New York City, dates like Jul 18, 2027)
Speed options: 0.75x 1x 1.25x 1.5x 2x
Language options: Auto-detect, English, Arabic (Egypt), Arabic (Saudi Arabia), Arabic (United Arab Emirates), Bengali, Catalan, Chinese (Simplified), Danish, Dutch, Finnish, French, German, Hindi, Hungarian, Indonesian, Italian, Japanese, Korean, Polish, Portuguese (Brazil), Portuguese (Portugal), Russian, Spanish (Mexico), Spanish (Spain), Swedish, Thai, Turkish, Vietnamese
Status Chimes dialog: Status Chimes | Task Sent | Plays when a task is sent. | Result Arrives | Plays when a result arrives after silence. | Needs Decision | Plays when the agent needs a decision. | Error | Plays when an error occurs. | Cancel | Save
Cookie preferences dialog: Cookie preferences | Choose which optional cookies this browser stores. Essential cookies keep the site working and can't be turned off. | Strictly Necessary Cookies | Always on | Targeting Cookies | Functional Cookies | Performance Cookies | Reject all | Accept all | Cancel | Save
Change password dialog: Change password | Fill out the form below to change your password to login. | Old password | New password | Password strength | Cancel | Save password

## Usage extras
Usage | Group by options: Product, Model, Usage type | 0% | used | 0 tokens

## Overview dialogs
Set monthly limit dialog: Monthly additional usage limit | Loading your credit balance… | Close | A monthly spend limit for your additional usage. | Cancel | Save
Auto top-up dialog: Automatic top-ups | Add credits when your balance is low. | Top up when balance is below | Top up amount | Cancel | Save

## Notes
- Overview URL is /dashboard/ (and /dashboard?mwbv=true); /dashboard/overview is a 404 page "This page isn't available" (translate that too).
- Billing invoices URL: /dashboard/billing/invoices; skills: /dashboard/plugins/skills; storage collections: /dashboard/storage?view=collections.
