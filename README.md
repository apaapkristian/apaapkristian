# Kristian Apa-ap
**AI automation & CRM integrations** · Davao City, Philippines · Open to remote work

I build tools that help teams catch missed messages, keep records in sync and follow up on time. Nearly seven years as a virtual assistant taught me where work gets stuck. I start by asking the people doing the work what slows them down.

[Portfolio](https://kristian-apaap.129.213.59.139.sslip.io/) · [Project walkthroughs](https://kristian-apaap.129.213.59.139.sslip.io/projects.html) · [CV](https://kristian-apaap.129.213.59.139.sslip.io/Kristian-Apa-ap-CV.pdf)

## What I’ve built

| Problem | What changed | Tools |
|---|---|---|
| Staff couldn’t tell whether a text reached a customer. | Connected two-way SMS to a shared inbox and surfaced failed deliveries for review. | GoHighLevel, Telnyx, webhooks |
| Job research and follow-ups were spread across several apps. | Built an assistant that compares openings with résumé evidence, drafts letters for review and watches for replies. | Node.js, OpenAI, Google APIs |
| Duplicate alerts made price changes hard to spot. | Built a dashboard that groups repeat offers and flags changes. | React, FastAPI, SQLAlchemy |

## How I approach automation

If a provider sends the same event twice, will a customer get two follow-ups? If a reply arrives just before a reminder is due, will the reminder still fire? These are the cases I test before relying on an automation.

### Three runnable demos

| Run locally with Node.js | What to look for |
|---|---|
| [CRM delivery events](./crm-events.mjs) | Duplicate webhooks and late updates leave the right messages flagged. |
| [Follow-up reminders](./follow-up.mjs) | A reply just before the deadline cancels the reminder. |
| [AI draft review](./review-queue.mjs) | A review queue rejects unverified references and renders only approved facts. |

Download any file and run it with Node.js, for example **node crm-events.mjs**. Each example includes assertions and fictional data. The AI demo uses simulated model output. No dependencies, API keys or live accounts are needed.

I’m interested in AI-assisted operations, CRM workflows, n8n integrations and messaging reliability. [Tell me about your workflow](https://kristian-apaap.129.213.59.139.sslip.io/projects.html).
