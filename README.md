# Talent Bridging — WhatsApp-style AI Support Bot

A focused, responsive product prototype built for the Talent Bridging Candidate Build Challenge (Option 02: **WhatsApp AI Support Bot**).

A visitor chats with a WhatsApp-style support assistant that answers common questions about Talent Bridging's services, pricing, and onboarding from a small, grounded knowledge base — then hands the conversation to a human specialist with a clean ticket summary when it can't help.

---

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production check:

```bash
npm run build
npm start
```

**Deploying a demo link:** push this repo to GitHub and import it into Vercel (zero config), or run `npx vercel` from the project root. No environment variables or API keys are needed.

---

## What's in the prototype

### Main user flow

1. **Landing** — A branded, responsive page with the chat as the primary focus and the real Talent Bridging palette (navy `#1C234B`, warm orange `#E76B32`, off-white `#F4F6FC`).
2. **Chat starts** — The assistant greets the user and offers quick-reply chips for the most common questions.
3. **Answers 5 FAQs** — Typed questions or quick replies are matched to a small knowledge set:
   - What services do you offer? (nine service lines + AI-Ready Talent)
   - How much does it cost? (VAs from $7.99/hr, add-ons, project quotes)
   - How do I get started? (15-minute consultation, email, onboarding steps)
   - Where is your talent from? (Philippines, Dominican Republic, South Africa; vetting + confidentiality)
   - Can I customise the service? (add-ons, scaling, no long-term contracts, after-hours, replacements)
   - Plus a friendly redirect to the Talent Network for job seekers.
4. **Fallback with a safety net** — An unrecognised question gets an honest "I'd rather not guess" reply with suggested topics. A second consecutive miss automatically offers a human handoff instead of looping.
5. **Human handoff** — Asking for a human at any time (or clicking "Talk to a human") shows an inline form (name, work email, optional summary). On submit, the user gets a ticket confirmation (e.g. `TB-4821`), a "Maya joined the chat" system message, and a personal reply from the specialist. Further messages are acknowledged as added to the ticket.
6. **Reset** — The refresh icon in the chat header restarts the conversation.

### Knowledge base and mock data

- Answers are based on the public Talent Bridging website (homepage FAQ, services, contact details) and pricing page captured December 2026 (VA from $7.99/hour, add-ons +$1.00 to +$3.00/hour).
- All content and handoffs are mock/demo data. The handoff form does not leave the browser tab (noted in the UI).

---

## How the "AI" works

The demo uses a **deterministic, explainable intent matcher** instead of calling an external LLM at runtime. This keeps the submission self-contained (no API keys, works offline, instant, predictable during a live demo).

- `lib/knowledge.ts` holds five FAQ entries with answer copy, example phrases, keywords, and suggested follow-up chips.
- `lib/bot.ts` normalises the message, checks for explicit human-handoff intent first, then scores each FAQ by phrase matches (+3) and keyword/prefix matches (+1.2). The best match above a threshold wins; otherwise the bot falls back.
- Greetings and thanks are handled explicitly.
- Consecutive fallbacks are tracked so the assistant escalates on the second miss.
- Typing delays and a typing indicator make the conversation feel natural.

Deliberately, the bot never invents an answer when confidence is low — it offers a human instead.

---

## Design decisions

- **Talent Bridging look, own interface:** Custom UI guided by the extracted Talent Bridging design system in [`DESIGN.md`](./DESIGN.md) — not a copy of WhatsApp's screen. Navy outgoing bubbles, white incoming bubbles, off-white dotted chat canvas, orange accent for actions and avatars, and navy/orange decorative circles at 0.20–0.30 opacity behind the hero.
- **Typography:** Poppins for headings, labels, and brand elements; Montserrat for body and chat copy — matching the brand's type pairing.
- **Pill buttons + rounded cards:** Primary actions are pill-shaped, cards use 20px radius, inputs use 10px radius, with a single-tier shadow only on floating cards.
- **People-first tone:** Plain-language answers, honest fallbacks, a visible "Talk to a human" chip on every FAQ answer, and real contact details in the left column.
- **Mobile first:** On phones the chat stacks right under the hero; the card sizes to the viewport (`100dvh`) and the FAQ chips wrap for easy tapping.
- **Accessibility:** Semantic form labels, inline validation, visible double focus rings, `aria-live` message log, keyboard-friendly chips and composer, reduced-motion support.

---

## Prioritisation (what I chose to build vs. skip)

**Built (core flow):**
- End-to-end chat: greeting → FAQ answers → fallback → handoff form → ticket + specialist message → reset
- Grounded content from Talent Bridging's own site
- Responsive, polished branded UI
- README and run instructions

**Skipped in the timebox:**
- Real WhatsApp Business API / Meta Cloud API integration (out of scope for a 1–2 hour build and needs credentials)
- Live LLM + retrieval (simulated AI is explicitly acceptable in the brief)
- Backend persistence, CRM sync, analytics dashboard, authentication

---

## AI tools used

- **OpenCode (AI coding agent)** was used to scaffold the Next.js app, draft the intent-matching logic and UI components, and help write this README.
- All product scope, knowledge-base content, flow decisions, and testing were directed and reviewed by me.
- At runtime the app calls **no external AI or third-party services** — responses come from the in-app knowledge base.

### What I'd improve next

1. **Real LLM with RAG** over Talent Bridging's help centre and service pages, keeping the deterministic handoff rules as a guardrail for low-confidence answers.
2. **Production WhatsApp integration** via the WhatsApp Business Cloud API, with a shared conversation model between the web demo and WhatsApp.
3. **Real ticket delivery** — send the handoff summary to the team inbox/CRM (e.g. HubSpot or email) and let a live agent reply in the same thread during business hours.
4. **Analytics on unanswered questions** to prioritise new FAQs and spot content gaps.
5. **Multilingual replies** and richer answers with service-page links, pricing calculator, or direct booking embed for the 15-minute consultation.

---

## Project structure

```
app/
  layout.tsx            Poppins + Montserrat fonts, metadata
  page.tsx              Branded landing page + layout (hero, chat, features, contact)
  globals.css           Design tokens, chat background, animations, focus styles
components/
  SupportChat.tsx       Client chat UI: messages, typing indicator, quick replies, handoff form, ticket, reset
lib/
  knowledge.ts          Knowledge base (5 FAQs + careers), quick replies, contact details
  bot.ts                Intent matcher, human-request detection, fallback logic, ticket/time helpers
DESIGN.md               Simplified Talent Bridging design system used for the UI
```

---

## 2-minute walkthrough script (for the video)

| Time | What to show / say |
|---|---|
| **0:00 – 0:20** | **Goal:** "This is a WhatsApp-style support bot for Talent Bridging. It answers the 5 most common questions from a small knowledge base and hands off to a human cleanly when it can't help." Show the landing page and chat. |
| **0:20 – 0:55** | **Ask a question:** Tap "How much does it cost?" — show the typing indicator and grounded answer ($7.99/hr + add-ons). Then type "Where is your talent from?" to show free-text matching, and "Do you offer a free trial?" to show a different FAQ matched by keywords. |
| **0:55 – 1:20** | **Fallback + handoff:** Type an unknown question (e.g. "Do you integrate with Salesforce?") — bot admits low confidence. Try another unknown question — bot escalates automatically. Or tap "Talk to a human". Fill the inline form (name, email), submit, and watch the ticket confirmation (`TB-xxxx`), system message, and Maya joining with a personalised reply. Type one more message to show it's added to the ticket. Mention the reset button. |
| **1:20 – 1:40** | **Key decisions:** Deterministic intent matching instead of an LLM API call (works offline, predictable, no invented answers); 2-strike fallback auto-escalates; brand-led design using Talent Bridging navy/orange/Poppins/Montserrat; mobile responsive; accessible forms and focus states. |
| **1:40 – 2:00** | **Next improvement:** Swap the matcher for an LLM + RAG over Talent Bridging's site, connect the WhatsApp Business API, and send handoff tickets to the team's real inbox/CRM with live-agent replies. |

---

## Notes / limitations

- AI responses are simulated for the demo and cover a deliberately small topic set.
- Pricing and service details are based on the public Talent Bridging site as of December 2026 and are content for this prototype.
- This project is not affiliated with WhatsApp/Meta; the chat is a custom interface inspired by WhatsApp's conversation pattern.
