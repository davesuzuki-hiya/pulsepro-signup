# PulsePro Growth Diagnosis & First Move
**Acting Growth PM · decision-ready plan**

---

## 1. The hard call (TL;DR)

> **Prioritize activation — specifically the gap between sign-up and first cadence going live — before touching acquisition, pricing, or retention.**

Revenue and sign-ups are both declining gradually. That pattern points away from a single broken step and toward a **leaky funnel that compounds**. In a self-serve subscription business, the highest-leverage, fastest-to-move, lowest-cost lever is almost always **activation**, because:

- It sits **upstream of retention and conversion** — you cannot retain or monetize a user who never reached value.
- It is **cheaper to fix than acquisition** — no new spend, just product/flow changes we control.
- Improvements **compound through the rest of the funnel**: better activation lifts trial→paid, which lifts LTV, which makes acquisition economics work again.

If diagnosis (Section 3) shows activation is healthy and the bleed is at the top (traffic/quality) or bottom (trial→paid), I will re-sequence. But my **prior**, and where I'd put the first sprint, is activation.

---

## 2. The funnel we're diagnosing

```
Acquisition → Landing → Sign-up start → Account → Onboarding (info/business)
   → Plan select → Payment/Trial start → ACTIVATION (first cadence live)
   → Habit (2nd week usage) → Trial→Paid conversion → Retention/Expansion
```

Five candidate problem areas the team is debating, mapped to the funnel:

| Hypothesis | Where it lives | What it would look like in data |
|---|---|---|
| Acquisition **quality** | top | traffic flat/up, but sign-up rate & downstream all down |
| Sign-up **friction** | mid | high drop *within* the multi-step flow |
| **Activation** | mid-low | users pay/trial but never reach first value |
| **Pricing/conversion** | low | strong activation, weak trial→paid |
| **Retention** | bottom | healthy new cohorts, rising churn in old ones |

---

## 3. Diagnosis plan (first 5 working days)

**Goal: locate the single biggest leak before spending a sprint fixing the wrong thing.**

### Step 1 — Build the funnel conversion table (Day 1–2)
Pull last 6 months, segmented by **weekly cohort**, with conversion rate at every step above. One question: *is the decline a top-of-funnel volume problem or a mid-funnel rate problem?*

- **Volume down, rates steady** → acquisition problem.
- **Volume steady, rates eroding** → friction/activation/conversion problem → continue below.

### Step 2 — Segment, don't average (Day 2)
Averages hide the story. Break the funnel by:
- **Channel/source** (is paid bringing worse-fit users? = acquisition quality)
- **Industry & business size** (from our onboarding fields — which segments activate?)
- **New vs. returning cohorts** (retention vs. acquisition)

### Step 3 — Find the steepest drop (Day 3)
Rank every step by absolute users lost × recency of decline. The step that is **both large and getting worse** is the target.

### Step 4 — Qualitative gut-check (Day 3–4)
Numbers tell you *where*, not *why*. In parallel:
- **Session replays** of 15–20 drop-offs at the top suspect step.
- **5 user interviews** with recently-churned trials.
- **Exit-survey** one question on the abandonment step.

### Step 5 — Size the prize & decide (Day 5)
For the top 2 leaks, estimate revenue impact of a realistic % improvement. Pick the one with the best **(impact × confidence) ÷ effort**. Write the one-pager. Commit.

**Decision rule:** I will not run an experiment until the funnel table + one qualitative source agree on the same bottleneck.

---

## 4. Why activation is my lead hypothesis

The symptom — *gradual* decline in **both** revenue and sign-ups — is the signature of a **compounding activation/retention leak**, not a sudden acquisition or pricing break (those tend to show step-changes, e.g. after a price change or a channel dying).

For PulsePro specifically, the "aha" moment is **a client cadence actually sending its first reminder.** Until that happens the product is an empty shell — the user has done setup work but received zero value, so they have no reason to convert at trial's end. This is the classic self-serve trap: **we collect a lot of onboarding info (job title, business details, payment) before the user has felt a single win.**

Notice the flow itself (built in this repo): account → your info → business info → **payment** → *then* welcome/"we'll let you know when it's ready." There is a real risk that **value is gated behind setup and a multi-hour provisioning wait.** That's an activation risk we can see in the product, not just suspect in the data.

---

## 5. First move (the experiment)

**If diagnosis confirms activation, ship this first:**

> **Experiment A — "Time to first reminder."**
> Restructure onboarding so the user builds and previews **one live cadence within the first session**, before/independent of full business setup. Defer non-essential fields (industry, address) to post-activation. Replace the "we'll email you when it's ready" dead-end with an **immediate, usable workspace + a pre-loaded template** for their industry.

- **Primary metric:** % of new sign-ups who reach *first cadence live* within 24h (activation rate).
- **Guardrail metrics:** sign-up completion, trial→paid, data completeness for billing.
- **Secondary:** time-to-activation, week-2 retention.
- **Design:** A/B, randomized at sign-up, sized for the minimum detectable effect on activation; run to significance, pre-register the success threshold.
- **Hypothesis:** reducing time-to-value lifts activation ≥10pp, which flows through to trial→paid.

**Sequencing after the first win:** activation fix → trial→paid (pricing/packaging, paywall timing) → retention (week-2 habit loops) → only then revisit acquisition quality, now that downstream economics justify the spend.

---

## 6. What I would *not* do first, and why

- **Not acquisition.** Pouring traffic into a leaky funnel raises CAC and burns budget; fix conversion of the traffic we already pay for first.
- **Not a price change.** High-variance, hard to reverse, erodes trust, and tells us nothing about *why* users leave. Pricing tests come after activation is healthy enough to read conversion cleanly.
- **Not a big retention program.** Retention is downstream of activation; lifting activation often lifts retention for free.

---

## 7. Operating principles

- **One bottleneck at a time.** Diagnose → fix the biggest leak → re-measure → move down the funnel.
- **Decide with incomplete data.** Triangulate quant + qual; pick the move with the best impact×confidence/effort; ship; learn.
- **Experiment discipline.** Pre-register metric + threshold, randomize, respect guardrails, run to significance, kill or scale decisively.
