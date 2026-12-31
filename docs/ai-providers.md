# AI Models and Web Search Providers

**Last checked against public provider documentation:** December 30, 2026.

Compass plans to use four AI models and three web search APIs. A model can be developed by one company and hosted by another. For example, OpenAI developed GPT-OSS 120B, and Compass plans to access it through GroqCloud.

To keep development costs low, I plan to use free API tiers while building Compass as a portfolio project to feature on my resume. The listed model APIs have free access subject to their published limits and account eligibility. Preview availability, actual account quotas, and Exa's signup and card verification requirements still need confirmation before deployment.

GPT-OSS 120B, Qwen 3.8 27B, and Gemma 4 26B have publicly available model weights. Gemini 3.8 Flash is proprietary. Google lists free Standard input and output within the Gemini API project’s limits. For web search, Compass plans to use Tavily, Exa, and Serper.

> **Reading tip**
>
> The tables can be hard to read in the raw Markdown. You can view the formatted page in two ways.
>
> 1. **In VS Code.** Open this file and press **Ctrl+Shift+V** on Windows to see the formatted preview.
> 2. **Side by side in your browser.** Open [Markdown Live Preview](https://markdownlivepreview.com/) and paste the file contents into the left pane. The formatted preview appears on the right.

## AI models

| Model and API identifier | Made by | Hosted API Compass plans to use | Role in Compass | Access and published limits |
| --- | --- | --- | --- | --- |
| GPT-OSS 120B (`openai/gpt-oss-120b`) | OpenAI, United States | GroqCloud, United States | Primary for resume analysis and company report generation | Groq lists 10 requests/minute, 100 requests/day, 8,000 tokens/minute, and 200,000 tokens/day for its Free plan. [Model](https://openai.com/index/introducing-gpt-oss/) · [Groq limits](https://console.groq.com/docs/rate-limits#rate-limits) |
| Qwen 3.8 27B (`qwen/qwen3.8-27b`) | Alibaba Cloud, China | GroqCloud, United States | First fallback for resume analysis | Groq lists 10 requests/minute, 100 requests/day, 8,000 tokens/minute, and 200,000 tokens/day for its Free plan. Groq lists this model as Preview, for evaluation. Production use of this fallback requires a replacement or an explicit availability review. [Model](https://console.groq.com/docs/model/qwen/qwen3.8-27b) · [Groq limits](https://console.groq.com/docs/rate-limits#rate-limits) |
| Gemini 3.8 Flash (`gemini-3.8-flash`) | Google, United States | Google Gemini API, United States | First fallback for company report generation | Google lists free Standard input and output. Per-minute and daily quotas depend on the project and appear in AI Studio. Requests per day reset at midnight US Pacific time. Compass uses separate search providers for retrieval. [Gemini 3.8 Flash pricing](https://aistudio.google.com/docs/pricing#gemini-3.8-flash) · [Rate limits](https://aistudio.google.com/docs/rate-limits) |
| Gemma 4 26B A4B Instruct (`@cf/google/gemma-4-26b-a4b-it`) | Google, United States | Cloudflare Workers AI, United States | Final fallback for both workflows | Cloudflare lists this model under Workers Free. The account shares 10,000 Neurons/day across Workers AI, resetting at 00:00 UTC. Neurons measure compute, so the number of calls depends on input and output length. The default text-generation rate limit is 300 requests/minute. [Free model eligibility](https://developers.cloudflare.com/changelog/post/2026-07-28-models-require-workers-paid/) · [Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) · [Rate limits](https://developers.cloudflare.com/workers-ai/platform/limits/) |

Groq applies its API limits at the organization level. Resume analysis and company report generation can draw from the same GPT-OSS quota. For example, a daily budget of 200,000 tokens covers about 80 calls at 2,500 counted tokens per call. Check the [Groq organization limits](https://console.groq.com/settings/limits) for the active quota. [Groq rate-limit documentation](https://console.groq.com/docs/rate-limits)

## Web search APIs

| Search API | Role in company research | Published free allowance |
| --- | --- | --- |
| Tavily Search API | Primary provider | 1,000 credits/month without a card. Basic search costs 1 credit and advanced costs 2, so the full allowance covers up to 1,000 basic or 500 advanced searches. Researcher is limited to 100 requests/minute. [Tavily pricing](https://www.tavily.com/pricing) · [Credit costs](https://docs.tavily.com/documentation/api-credits) · [Rate limits](https://docs.tavily.com/documentation/rate-limits) |
| Exa Search API | First fallback | A user's first team receives a $10 grant that resets on the first of each month, enough for up to 2,500 Lite searches at the published base price. Completing onboarding on that team adds a separate one-time $10 bonus. Confirm signup and card verification requirements before relying on Exa in a no-card setup. [Exa billing](https://exa.ai/docs/admin/billing#starter-plan-credits) · [Exa pricing](https://exa.ai/pricing) |
| Serper Google Search API | Final fallback | 2,500 free queries advertised without requiring a card. Serper's public site gives no monthly reset for that allowance, so the project should budget it as starter credit. [Serper](https://serper.dev/) |

## How Compass plans to use them

1. **Resume analysis** starts with GPT-OSS through Groq. Qwen is the proposed development fallback when Groq can still serve it. Skip the shared host during a host-wide outage or exhausted shared quota. Gemma is the planned last fallback when the Cloudflare account has enough of its daily allowance left.
2. **Company research** looks for public sources with Tavily, then Exa, then Serper if needed. GPT-OSS uses the selected excerpts and URLs to write the report. Gemini and Gemma are proposed report-generation fallbacks, subject to project access and the hosting plan. If no eligible model can produce a valid report, the run fails and releases its reservation.
3. **Compass allows three successful research runs per user per company.** Applications for the same company share that allowance. A single report can use several search requests, so the provider's credits and Compass's run limit are tracked separately.

Send search APIs only the public company and role terms needed for retrieval. On the Gemini free tier, input is limited to selected public research material. Keep resumes, job descriptions supplied by users, and private application notes out of that request. Google's terms permit product improvement uses for unpaid service content, subject to applicable regional terms. [Gemini API terms](https://aistudio.google.com/docs/terms#data-use-unpaid)

Budget provider calls using request and token limits together. Keep enough capacity for both the input and expected output, and cap evidence excerpts before sending a large prompt.

Provider quotas, pricing, and availability can change. The figures above come from public documentation. Compass credentials, actual account quotas, signup eligibility, and live API calls were outside this review. Before enabling a provider, verify those limits and its data-handling terms with synthetic inputs.

[Back to the Compass README](../README.md)
