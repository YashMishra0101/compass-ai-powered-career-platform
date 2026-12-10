# AI Models and Web Search Providers

**Last checked against public provider documentation:** December 10, 2026.

Compass plans to use four AI models and three web search APIs. A model can be developed by one company and hosted by another. For example, OpenAI developed GPT-OSS 120B, and Compass plans to access it through GroqCloud.

To keep development costs low, I plan to use free API tiers while building Compass as a portfolio project to feature on my resume. All four models and all three web search APIs are available through free tiers, subject to each provider’s usage limits.

GPT-OSS 120B, Qwen 3.8 27B, and Gemma 4 26B have publicly available model weights. Gemini 3.8 Flash is proprietary and available through Google’s Gemini API free tier. For web search, Compass plans to use Tavily, Exa, and Serper.

> **Reading tip**
>
> The tables can be hard to read in the raw Markdown. You can view the formatted page in two ways.
>
> 1. **In VS Code.** Open this file and press **Ctrl+Shift+V** on Windows to see the formatted preview.
> 2. **Side by side in your browser.** Open [Markdown Live Preview](https://markdownlivepreview.com/) and paste the file contents into the left pane. The formatted preview appears on the right.

## AI models

| Model and API identifier | Made by | Hosted API Compass plans to use | Role in Compass | Published free-tier limits |
| --- | --- | --- | --- | --- |
| GPT-OSS 120B (`openai/gpt-oss-120b`) | OpenAI, United States | GroqCloud, United States | Primary for resume analysis and company report generation | 30 requests/minute, 1,000 requests/day, 8,000 tokens/minute, and 200,000 tokens/day. [Model](https://openai.com/index/introducing-gpt-oss/) · [Groq limits](https://console.groq.com/docs/rate-limits#rate-limits) |
| Qwen 3.8 27B (`qwen/qwen3.8-27b`) | Alibaba Cloud, China | GroqCloud, United States | First fallback for resume analysis | 30 requests/minute, 1,000 requests/day, 8,000 tokens/minute, and 200,000 tokens/day. Groq lists this model as Preview. [Model](https://console.groq.com/docs/model/qwen/qwen3.8-27b) · [Groq limits](https://console.groq.com/docs/rate-limits#rate-limits) |
| Gemini 3.8 Flash (`gemini-3.8-flash`) | Google, United States | Google Gemini API, United States | First fallback for company report generation | Standard text input and output are free within the project's quota. Google AI Studio shows the active requests/minute, input tokens/minute, and requests/day. Google Search grounding is unavailable on this free tier. [Pricing](https://aistudio.google.com/docs/pricing#gemini-3.8-flash) · [Project limits](https://aistudio.google.com/rate-limit) |
| Gemma 4 26B A4B Instruct (`@cf/google/gemma-4-26b-a4b-it`) | Google, United States | Cloudflare Workers AI, United States | Final fallback for both workflows | 10,000 Neurons/day shared across Workers AI usage. The standard text-generation rate limit is 300 requests/minute. Neurons measure compute, so the number of requests depends on input and output length. [Model](https://developers.cloudflare.com/workers-ai/models/gemma-4-26b-a4b-it/) · [Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) · [Rate limits](https://developers.cloudflare.com/workers-ai/platform/limits/) |

Groq applies its API limits at the organization level. Resume analysis and company report generation can draw from the same GPT-OSS quota. For example, a daily budget of 200,000 tokens covers about 80 calls at 2,500 counted tokens per call. Check the [Groq organization limits](https://console.groq.com/settings/limits) for the active quota. [Groq rate-limit documentation](https://console.groq.com/docs/rate-limits)

## Web search APIs

| Search API | Role in company research | Published free allowance |
| --- | --- | --- |
| Tavily Search API | Primary provider | 1,000 credits/month. Basic search costs 1 credit and advanced search costs 2 credits. Spending the full allowance on one search type covers up to 1,000 basic or 500 advanced searches. [Tavily billing](https://help.tavily.com/articles/8298987937-billing-credits-usage-limits) |
| Exa Search API | First fallback | $10 in credits per month, enough for up to 2,500 Lite searches at the published base price. Completing onboarding adds a separate one-time $10 bonus. [Exa pricing](https://exa.ai/pricing) |
| Serper Google Search API | Final fallback | 2,500 free queries advertised. Serper's public site gives no monthly reset for that allowance, so the project should budget it as starter credit. [Serper](https://serper.dev/) |

## How Compass plans to use them

1. **Resume analysis** starts with GPT-OSS through Groq. Qwen is the first fallback while Groq can still serve it. If Groq is down or a shared quota blocks both models, Compass goes straight to Gemma on Cloudflare.
2. **Company research** looks for public sources with Tavily, then Exa, then Serper if needed. GPT-OSS uses the selected excerpts and URLs to write the report. Gemini and Gemma are the report-generation fallbacks.
3. **Compass allows three successful research runs per user per company.** Applications for the same company share that allowance. A single report can use several search requests, so the provider's credits and Compass's run limit are tracked separately.

Provider quotas, pricing, and availability can change. The figures above come from public documentation. Check the account dashboards for the limits that apply to your deployment.

[Back to the Compass README](../README.md)
