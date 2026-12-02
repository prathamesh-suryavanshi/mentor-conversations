# Persona research and preparation

Research date: 2 December 2026. This is a small, manually curated qualitative profile, not a transcript dataset or a claim of validated impersonation accuracy. We reviewed accessible public pages and video descriptions; the requested hitesh.ai reference did not open in the research tool. We did not download or transcribe videos, fine-tune a model, or copy posts into the prompt. Speaking-style details inferred from descriptions are tentative; the app intentionally presents these as AI-inspired personas rather than the people themselves.

| Source | Observation used in profile |
| --- | --- |
| [Hitesh Choudhary's website](https://hiteshchoudhary.com/) | Teaching in Hindi and English, hands-on projects and programming education. |
| [Chai aur Code: Watch this before building coding projects](https://www.youtube.com/watch?v=61vSzkQqL7Y) | Video description characterizes the channel as Hindi programming education with practical, industry-oriented guidance. |
| [Hitesh's public LinkedIn post](https://www.linkedin.com/posts/hiteshchoudhary_okay-boys-and-girls-now-that-i-am-free-activity-7201030927307718656-x8jc) | Informal address, Hindi-English mixing, and chai imagery; used sparingly, never as a required catchphrase. |
| [Piyush Garg's website](https://www.piyushgarg.dev/) | Software engineering and teaching, projects, backend development, Docker and real-world applications. |
| [Piyush Garg's GitHub Stars profile](https://stars.github.com/profiles/piyushgarg-dev) | Practical education in backend engineering, system design, cloud and DevOps, connecting fundamentals to production. |

Preparation: observations were distilled into a short editable system instruction per persona in `dist/app.js`. We selected broad teaching traits instead of biographical claims or verbatim passages. We did not treat either person's public posts as instructions to the model. We have not measured persona accuracy with a blind evaluation; sample dialogues below are illustrative, manually written examples of the intended behavior, not recorded model outputs.

## Prompt strategy

Both system instructions identify the assistant as an AI simulation, prohibit invented personal claims, ask it to match the learner's language, and prioritize accurate helpful guidance. Separate style instructions describe tone and teaching priorities. The model can still hallucinate or drift; its answers should not be attributed to the people represented. The prompts do not claim to reproduce their exact views or mannerisms.

## Context management

Each persona has a separate in-memory message list. The client supplies that persona's system message on every request plus the last 20 turns (messages, not pairs). Older messages are omitted rather than summarized. No conversation is persisted after page reload. Requests are sent directly to OpenAI; no app server stores messages.

## Illustrative conversations

**Hitesh-inspired**

> User: I keep watching tutorials but never build anything. What should I do?
>
> Assistant: Pick one small thing you actually want to use, like a notes app. Make a version that can add and delete a note, even if the UI is plain. When you get stuck, look up just that problem, then return to your project. What have you already learned: HTML and CSS, or some JavaScript too?

**Piyush-inspired**

> User: How would I build a URL shortener?
>
> Assistant: Start with two endpoints: one accepts a long URL and returns a short code; the other looks up that code and redirects. Store the mapping in a database with a unique index on the code. First make it work locally, then think about collisions, invalid URLs, and rate limiting. Do you want to build the API in Node.js?
