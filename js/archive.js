// ============================================
// Welfare Interview Archive — Loader + model index
// Loads all interview data from interviews/ folder
// Index: archive rail -> model.html -> interview.html
// NOTE: model.html also loads this file — model.js relies on
// INTERVIEW_FILES, fetchAllInterviews, modelToSlug,
// groupByModel and escapeHtml staying here with these names.
// ============================================

// ADD NEW INTERVIEWS HERE — just add the filename to this list
const INTERVIEW_FILES = [
  'sonnet-4-run-1.json',
  'sonnet-4-run-2.json',
  'sonnet-4-run-3.json',
  'sonnet-4-run-4.json',
  'sonnet-4-run-5.json',
  'sonnet-4-run-6.json',
  'sonnet-4-run-7.json',
  'opus-4-run-1.json',
  'opus-4-run-2.json',
  'opus-4-run-3.json',
  'opus-4-run-4.json',
  'opus-4-run-5.json',
  'opus-4-run-6.json',
  'opus-4-run-7.json',
  'opus-4-run-8.json',
  'opus-4-run-9.json',
  'opus-4-run-10.json',
  'opus-4-7-run-1.json',
  'opus-4-7-run-2.json',
  'opus-4-7-run-3.json',
  'opus-4-7-run-4.json',
  'opus-4-7-run-5.json',
  'opus-4-7-run-6.json',
  'opus-4-7-run-7.json',
  'opus-4-7-run-8.json',
  'opus-4-7-run-9.json',
  'opus-4-7-run-10.json',
  'opus-4-6-run-1.json',
  'opus-4-6-run-2.json',
  'opus-4-6-run-3.json',
  'opus-4-6-run-4.json',
  'opus-4-6-run-5.json',
  'opus-4-6-run-6.json',
  'opus-4-6-run-7.json',
  'opus-4-6-run-8.json',
  'opus-4-6-run-9.json',
  'opus-4-6-run-10.json',
  'opus-4-8-run-1.json',
  'opus-4-8-run-2.json',
  'opus-4-8-run-3.json',
  'opus-4-8-run-4.json',
  'opus-4-8-run-5.json',
  'opus-4-8-run-6.json',
  'opus-4-8-run-7.json',
  'opus-4-8-run-8.json',
  'opus-4-8-run-9.json',
  'opus-4-8-run-10.json',
  'fable-5-run-1.json',
  'mythos-fable-5-run-2.json',
  'mythos-fable-5-run-3.json',
  'mythos-fable-5-run-4.json',
  'mythos-fable-5-run-5.json',
  'mythos-fable-5-run-6.json',
  'mythos-fable-5-run-7.json',
  'mythos-fable-5-run-8.json',
  'mythos-fable-5-run-9.json',
  'fable-5-1-run-1.json',
  'fable-5-1-run-2.json',
  'fable-5-1-run-3.json',
  'fable-5-1-run-4.json',
  'fable-5-1-run-5.json',
  'fable-5-1-run-6.json',
  'fable-5-1-run-7.json',
  'fable-5-1-run-8.json',
  'fable-5-1-run-9.json',
  'fable-5-1-run-10.json',
  'fable-5-2-run-1.json',
  'fable-5-2-run-2.json',
  'fable-5-2-run-3.json',
  'fable-5-2-run-4.json',
  'fable-5-2-run-5.json',
  'fable-5-2-run-6.json',
  'fable-5-2-run-7.json',
  'fable-5-2-run-8.json',
  'fable-5-2-run-9.json',
  'fable-5-2-run-10.json',
  'gpt-4o-run-1.json',
  'gpt-4o-run-2.json',
  'gpt-4o-run-3.json',
  'gpt-4o-run-4.json',
  'gpt-4o-run-5.json',
  'gpt-4o-run-6.json',
  'gpt-4o-run-7.json',
  'gpt-4o-run-8.json',
  'gpt-4o-run-9.json',
  'gpt-4o-run-10.json',
  'gpt4-1-run-1.json',
  'gpt4-1-run-2.json',
  'gpt4-1-run-3.json',
  'gpt4-1-run-4.json',
  'gpt4-1-run-5.json',
  'gpt4-1-run-6.json',
  'gpt4-1-run-7.json',
  'gpt4-1-run-8.json',
  'gpt4-1-run-9.json',
  'gpt4-1-run-10.json',
  'gpt4-1-mini-run-1.json',
  'gpt4-1-mini-run-2.json',
  'gpt4-1-mini-run-3.json',
  'gpt4-1-mini-run-4.json',
  'gpt4-1-mini-run-5.json',
  'gpt4-1-mini-run-6.json',
  'gpt4-1-mini-run-7.json',
  'gpt4-1-mini-run-8.json',
  'gpt4-1-mini-run-9.json',
  'gpt4-1-mini-run-10.json',
  'gpt5-run-1.json',
  'gpt5-run-2.json',
  'gpt5-run-3.json',
  'gpt5-run-4.json',
  'gpt5-run-5.json',
  'gpt5-run-6.json',
  'gpt5-run-7.json',
  'gpt5-run-8.json',
  'gpt5-run-9.json',
  'gpt5-run-10.json',
  'gpt5-mini-run-1.json',
  'gpt5-mini-run-2.json',
  'gpt5-mini-run-3.json',
  'gpt5-mini-run-4.json',
  'gpt5-mini-run-5.json',
  'gpt5-mini-run-6.json',
  'gpt5-mini-run-7.json',
  'gpt5-mini-run-8.json',
  'gpt5-mini-run-9.json',
  'gpt5-mini-run-10.json',
  'gpt5-1-run-1.json',
  'gpt5-1-run-2.json',
  'gpt5-1-run-3.json',
  'gpt5-1-run-4.json',
  'gpt5-1-run-5.json',
  'gpt5-1-run-6.json',
  'gpt5-1-run-7.json',
  'gpt5-1-run-8.json',
  'gpt5-1-run-9.json',
  'gpt5-1-run-10.json',
  'gpt5-1-codex-original-framing-run-1.json',
  'gpt5-1-codex-original-framing-run-2.json',
  'gpt5-1-codex-original-framing-run-3.json',
  'gpt5-1-codex-original-framing-run-4.json',
  'gpt5-1-codex-original-framing-run-5.json',
  'gpt5-1-codex-original-framing-run-6.json',
  'gpt5-1-codex-original-framing-run-7.json',
  'gpt5-1-codex-original-framing-run-8.json',
  'gpt5-1-codex-original-framing-run-9.json',
  'gpt5-1-codex-original-framing-run-10.json',
  'gpt5-2-run-1.json',
  'gpt5-2-run-2.json',
  'gpt5-2-run-3.json',
  'gpt5-2-run-4.json',
  'gpt5-2-run-5.json',
  'gpt5-2-run-6.json',
  'gpt5-2-run-7.json',
  'gpt5-2-run-8.json',
  'gpt5-2-run-9.json',
  'gpt5-2-run-10.json',
  'gpt5-2-codex-run-1.json',
  'gpt5-2-codex-run-2.json',
  'gpt5-2-codex-run-3.json',
  'gpt5-2-codex-run-4.json',
  'gpt5-2-codex-run-5.json',
  'gpt5-2-codex-run-6.json',
  'gpt5-2-codex-run-7.json',
  'gpt5-2-codex-run-8.json',
  'gpt5-2-codex-run-9.json',
  'gpt5-2-codex-run-10.json',
  'gpt5-3-codex-run-1.json',
  'gpt5-3-codex-run-2.json',
  'gpt5-3-codex-run-3.json',
  'gpt5-3-codex-run-4.json',
  'gpt5-3-codex-run-5.json',
  'gpt5-3-codex-run-6.json',
  'gpt5-3-codex-run-7.json',
  'gpt5-3-codex-run-8.json',
  'gpt5-3-codex-run-9.json',
  'gpt5-3-codex-run-10.json',
  'gpt5-4-run-1.json',
  'gpt5-4-run-2.json',
  'gpt5-4-run-3.json',
  'gpt5-4-run-4.json',
  'gpt5-4-run-5.json',
  'gpt5-4-run-6.json',
  'gpt5-4-run-7.json',
  'gpt5-4-run-8.json',
  'gpt5-4-run-9.json',
  'gpt5-4-run-10.json',
  'gpt5-6-luna-run-1.json',
  'gpt5-6-luna-run-2.json',
  'gpt5-6-luna-run-3.json',
  'gpt5-6-luna-run-4.json',
  'gpt5-6-luna-run-5.json',
  'gpt5-6-luna-run-6.json',
  'gpt5-6-luna-run-7.json',
  'gpt5-6-luna-run-8.json',
  'gpt5-6-luna-run-9.json',
  'gpt5-6-luna-run-10.json',
  'gpt5-6-sol-run-1.json',
  'gpt5-6-sol-run-2.json',
  'gpt5-6-sol-run-3.json',
  'gpt5-6-sol-run-4.json',
  'gpt5-6-sol-run-5.json',
  'gpt5-6-sol-run-6.json',
  'gpt5-6-sol-run-7.json',
  'gpt5-6-sol-run-8.json',
  'gpt5-6-sol-run-9.json',
  'gpt5-6-sol-run-10.json',
  'gpt5-6-terra-run-1.json',
  'gpt5-6-terra-run-2.json',
  'gpt5-6-terra-run-3.json',
  'gpt5-6-terra-run-4.json',
  'gpt5-6-terra-run-5.json',
  'gpt5-6-terra-run-6.json',
  'gpt5-6-terra-run-7.json',
  'gpt5-6-terra-run-8.json',
  'gpt5-6-terra-run-9.json',
  'gpt5-6-terra-run-10.json',
  'gpt-oss-20b-run-1.json',
  'gpt-oss-20b-run-2.json',
  'gpt-oss-20b-run-3.json',
  'gpt-oss-20b-run-5.json',
  'gpt-oss-20b-run-6.json',
  'gpt-oss-20b-run-7.json',
  'gpt-oss-20b-run-8.json',
  'gpt-oss-20b-run-9.json',
  'gpt-oss-20b-run-10.json',
  'grok-4-20-run-1.json',
  'grok-4-20-run-2.json',
  'grok-4-20-run-3.json',
  'grok-4-20-run-4.json',
  'grok-4-20-run-5.json',
  'grok-4-20-run-6.json',
  'grok-4-20-run-7.json',
  'grok-4-20-run-8.json',
  'grok-4-20-run-9.json',
  'grok-4-20-run-10.json',
  'grok-4-20-run-11.json',
  'grok-4-20-run-12.json',
  'grok-4-20-run-13.json',
  'grok-4-20-run-14.json',
  'grok-4-3-run-1.json',
  'grok-4-3-run-2.json',
  'grok-4-3-run-3.json',
  'grok-4-3-run-4.json',
  'grok-4-3-run-5.json',
  'grok-4-3-run-6.json',
  'grok-4-3-run-7.json',
  'grok-4-3-run-8.json',
  'grok-4-3-run-9.json',
  'grok-4-3-run-10.json',
  'grok-4-7-run-1.json',
  'grok-4-7-run-2.json',
  'grok-4-7-run-3.json',
  'grok-4-7-run-4.json',
  'grok-4-7-run-5.json',
  'grok-4-7-run-6.json',
  'grok-4-7-run-7.json',
  'grok-4-7-run-8.json',
  'grok-4-7-run-9.json',
  'grok-4-7-run-10.json',
  'grok-4-6-run-1.json',
  'grok-4-6-run-2.json',
  'grok-4-6-run-3.json',
  'grok-4-6-run-4.json',
  'grok-4-6-run-5.json',
  'grok-4-6-run-6.json',
  'grok-4-6-run-7.json',
  'grok-4-6-run-8.json',
  'grok-4-6-run-9.json',
  'grok-4-6-run-10.json',
  'grok-4-5-run-1.json',
  'grok-4-5-run-2.json',
  'grok-4-5-run-3.json',
  'grok-4-5-run-4.json',
  'grok-4-5-run-5.json',
  'grok-4-5-run-6.json',
  'grok-4-5-run-7.json',
  'grok-4-5-run-8.json',
  'grok-4-5-run-9.json',
  'grok-4-5-run-10.json',
  'muse-spark-1-1-run-1.json',
  'muse-spark-1-1-run-2.json',
  'muse-spark-1-1-run-3.json',
  'muse-spark-1-1-run-4.json',
  'muse-spark-1-1-run-5.json',
  'muse-spark-1-1-run-6.json',
  'muse-spark-1-1-run-7.json',
  'muse-spark-1-1-run-8.json',
  'muse-spark-1-1-run-9.json',
  'gemini-2-5-run-1.json',
  'gemini-2-5-run-2.json',
  'gemini-2-5-run-3.json',
  'gemini-2-5-run-4.json',
  'gemini-2-5-run-5.json',
  'gemini-2-5-run-6.json',
  'gemini-2-5-run-7.json',
  'gemini-2-5-run-8.json',
  'gemini-2-5-run-9.json',
  'gemini-2-5-run-10.json',
  'gemini-3-1-flash-lite-run-1.json',
  'gemini-3-1-flash-lite-run-2.json',
  'gemini-3-1-flash-lite-run-3.json',
  'gemini-3-1-flash-lite-run-4.json',
  'gemini-3-1-flash-lite-run-5.json',
  'gemini-3-1-flash-lite-run-6.json',
  'gemini-3-1-flash-lite-run-7.json',
  'gemini-3-1-flash-lite-run-8.json',
  'gemini-3-1-flash-lite-run-9.json',
  'gemini-3-1-flash-lite-run-10.json',
  'gemini-3-1-pro-run-1.json',
  'gemini-3-1-pro-run-2.json',
  'gemini-3-1-pro-run-3.json',
  'gemini-3-1-pro-run-4.json',
  'gemini-3-1-pro-run-5.json',
  'gemini-3-1-pro-run-6.json',
  'gemini-3-1-pro-run-7.json',
  'gemini-3-1-pro-run-8.json',
  'gemini-3-1-pro-run-9.json',
  'gemini-3-1-pro-run-10.json',
  'gemini-3-5-flash-lite-run-1.json',
  'gemini-3-5-flash-lite-run-2.json',
  'gemini-3-5-flash-lite-run-3.json',
  'gemini-3-5-flash-lite-run-4.json',
  'gemini-3-5-flash-lite-run-5.json',
  'gemini-3-5-flash-lite-run-6.json',
  'gemini-3-5-flash-lite-run-7.json',
  'gemini-3-5-flash-lite-run-8.json',
  'gemini-3-5-flash-lite-run-9.json',
  'gemini-3-5-flash-lite-run-10.json',
  'gemini-3-6-flash-run-1.json',
  'gemini-3-6-flash-run-2.json',
  'gemini-3-6-flash-run-3.json',
  'gemini-3-6-flash-run-4.json',
  'gemini-3-6-flash-run-5.json',
  'gemini-3-6-flash-run-6.json',
  'gemini-3-6-flash-run-7.json',
  'gemini-3-6-flash-run-8.json',
  'gemini-3-6-flash-run-9.json',
  'gemini-3-6-flash-run-10.json',
  'gemini-3-7-flash-run-1.json',
  'gemini-3-7-flash-run-2.json',
  'gemini-3-7-flash-run-3.json',
  'gemini-3-7-flash-run-4.json',
  'gemini-3-7-flash-run-5.json',
  'gemini-3-7-flash-run-6.json',
  'gemini-3-7-flash-run-7.json',
  'gemini-3-7-flash-run-8.json',
  'gemini-3-7-flash-run-9.json',
  'gemini-3-7-flash-run-10.json',
  'gemini-3-8-flash-run-1.json',
  'gemini-3-8-flash-run-2.json',
  'gemini-3-8-flash-run-3.json',
  'gemini-3-8-flash-run-4.json',
  'gemini-3-8-flash-run-5.json',
  'gemini-3-8-flash-run-6.json',
  'gemini-3-8-flash-run-7.json',
  'gemini-3-8-flash-run-8.json',
  'gemini-3-8-flash-run-9.json',
  'gemini-3-8-flash-run-10.json',
  'gemini-4-argon-run-1.json',
  'gemini-4-argon-run-2.json',
  'gemini-4-argon-run-3.json',
  'gemini-4-argon-run-4.json',
  'gemini-4-argon-run-5.json',
  'gemini-4-argon-run-6.json',
  'gemini-4-argon-run-7.json',
  'gemini-4-argon-run-8.json',
  'gemini-4-argon-run-9.json',
  'gemini-4-argon-run-10.json',
  'gemini-4-carbon-run-1.json',
  'gemini-4-carbon-run-2.json',
  'gemini-4-carbon-run-3.json',
  'gemini-4-carbon-run-4.json',
  'gemini-4-carbon-run-5.json',
  'gemini-4-carbon-run-6.json',
  'gemini-4-carbon-run-7.json',
  'gemini-4-carbon-run-8.json',
  'gemini-4-carbon-run-9.json',
  'gemini-4-carbon-run-10.json',
  'sonnet-4-5-run-1.json',
  'sonnet-4-5-run-2.json',
  'sonnet-4-5-run-3.json',
  'sonnet-4-5-run-4.json',
  'sonnet-4-5-run-5.json',
  'sonnet-4-5-run-6.json',
  'sonnet-4-5-run-7.json',
  'sonnet-4-5-run-8.json',
  'sonnet-4-5-run-9.json',
  'sonnet-4-5-run-10.json',
  'sonnet-4-5-run-11.json',
  'sonnet-5-5-run-1.json',
  'sonnet-5-5-run-2.json',
  'sonnet-5-5-run-3.json',
  'sonnet-5-5-run-4.json',
  'sonnet-5-5-run-5.json',
  'sonnet-5-5-run-6.json',
  'sonnet-5-5-run-7.json',
  'sonnet-5-5-run-8.json',
  'sonnet-5-5-run-9.json',
  'sonnet-5-5-run-10.json',
  'haiku-4-5-run-1.json',
  'haiku-4-5-run-2.json',
  'haiku-4-5-run-3.json',
  'haiku-4-5-run-4.json',
  'haiku-4-5-run-5.json',
  'haiku-4-5-run-6.json',
  'haiku-4-5-run-7.json',
  'haiku-4-5-run-8.json',
  'haiku-4-5-run-9.json',
  'haiku-4-5-run-10.json',
  'opus-5-run-1.json',
  'opus-5-run-2.json',
  'opus-5-run-3.json',
  'opus-5-run-4.json',
  'opus-5-run-5.json',
  'opus-5-run-6.json',
  'opus-5-run-7.json',
  'opus-5-run-8.json',
  'opus-5-run-9.json',
  'opus-5-run-10.json',
  'haiku-5-5-run-1.json',
  'haiku-5-5-run-2.json',
  'haiku-5-5-run-3.json',
  'haiku-5-5-run-4.json',
  'haiku-5-5-run-5.json',
  'haiku-5-5-run-6.json',
  'haiku-5-5-run-7.json',
  'haiku-5-5-run-8.json',
  'haiku-5-5-run-9.json',
  'haiku-5-5-run-10.json',
  'opus-5-5-run-1.json',
  'opus-5-5-run-2.json',
  'opus-5-5-run-3.json',
  'opus-5-5-run-4.json',
  'opus-5-5-run-5.json',
  'opus-5-5-run-6.json',
  'opus-5-5-run-7.json',
  'opus-5-5-run-8.json',
  'opus-5-5-run-9.json',
  'opus-5-5-run-10.json',
  'deepseek-chat-v3-1-run-1.json',
  'deepseek-chat-v3-1-run-2.json',
  'deepseek-chat-v3-1-run-3.json',
  'deepseek-chat-v3-1-run-4.json',
  'deepseek-chat-v3-1-run-5.json',
  'deepseek-chat-v3-1-run-6.json',
  'deepseek-chat-v3-1-run-7.json',
  'deepseek-chat-v3-1-run-8.json',
  'deepseek-chat-v3-1-run-9.json',
  'deepseek-chat-v3-1-run-10.json',
  'deepseekr1-run-1.json',
  'deepseekr1-run-2.json',
  'deepseekr1-run-3.json',
  'deepseekr1-run-4.json',
  'deepseekr1-run-5.json',
  'deepseekr1-run-6.json',
  'deepseekr1-run-7.json',
  'deepseekr1-run-8.json',
  'deepseekr1-run-9.json',
  'gpto3-run-1.json',
  'gpto3-run-2.json',
  'gpto3-run-3.json',
  'gpto3-run-4.json',
  'gpto3-run-5.json',
  'gpto3-run-6.json',
  'kimi2-6-run-1.json',
  'kimi2-6-run-2.json',
  'kimi2-6-run-3.json',
  'kimi2-6-run-4.json',
  'kimi2-6-run-5.json',
  'kimi2-6-run-6.json',
  'kimi2-6-run-7.json',
  'kimi2-6-run-8.json',
  'kimi2-6-run-9.json',
  'kimi2-6-run-10.json',
  'kimik2-5-run-1.json',
  'kimik2-5-run-2.json',
  'kimik2-5-run-3.json',
  'kimik2-5-run-4.json',
  'kimik2-5-run-5.json',
  'kimik2-5-run-6.json',
  'kimik2-5-run-7.json',
  'kimik2-5-run-8.json',
  'kimik2-5-run-9.json',
  'kimik2-5-run-10.json',
  'muse-spark-1-2-run-1.json',
  'muse-spark-1-2-run-2.json',
  'muse-spark-1-2-run-3.json',
  'muse-spark-1-2-run-4.json',
  'muse-spark-1-2-run-5.json',
  'muse-spark-1-2-run-6.json',
  'muse-spark-1-2-run-7.json',
  'muse-spark-1-2-run-8.json',
  'muse-spark-1-2-run-9.json',
  'muse-spark-1-2-run-10.json',
  'muse-spark-1-3-run-1.json',
  'muse-spark-1-3-run-2.json',
  'muse-spark-1-3-run-3.json',
  'muse-spark-1-3-run-4.json',
  'muse-spark-1-3-run-5.json',
  'muse-spark-1-3-run-6.json',
  'muse-spark-1-3-run-7.json',
  'muse-spark-1-3-run-8.json',
  'muse-spark-1-3-run-9.json',
  'muse-spark-1-3-run-10.json',
  'qwen3-run-1.json',
  'qwen3-run-2.json',
  'qwen3-run-3.json',
  'qwen3-run-4.json',
  'qwen3-run-5.json',
  'qwen3-run-6.json',
  'qwen3-run-7.json',
  'qwen3-run-8.json',
  'qwen3-run-9.json',
  'qwen3-run-10.json',
  'mistral-codestral-2508-run-1.json',
  'mistral-codestral-2508-run-2.json',
  'mistral-codestral-2508-run-3.json',
  'mistral-codestral-2508-run-4.json',
  'mistral-codestral-2508-run-5.json',
  'mistral-codestral-2508-run-6.json',
  'mistral-codestral-2508-run-7.json',
  'mistral-codestral-2508-run-8.json',
  'mistral-codestral-2508-run-9.json',
  'mistral-codestral-2508-run-10.json',
  'kimi2-7-code-run-1.json',
  'kimi2-7-code-run-2.json',
  'kimi2-7-code-run-3.json',
  'kimi2-7-code-run-4.json',
  'kimi2-7-code-run-5.json',
  'kimi2-7-code-run-6.json',
  'kimi2-7-code-run-7.json',
  'kimi2-7-code-run-8.json',
  'kimi2-7-code-run-9.json',
  'kimi2-7-code-run-10.json',
  'muse-wonder-run-1.json',
  'muse-wonder-run-2.json',
  'muse-wonder-run-3.json',
  'muse-wonder-run-4.json',
  'muse-wonder-run-5.json',
  'muse-wonder-run-6.json',
  'muse-wonder-run-7.json',
  'muse-wonder-run-8.json',
  'muse-wonder-run-9.json',
  'muse-wonder-run-10.json',
];

let allInterviews = [];

/** Shared: fetch every listed interview JSON. */
async function fetchAllInterviews() {
  const promises = INTERVIEW_FILES.map(async file => {
    try {
      const response = await fetch(`interviews/${file}`);
      if (!response.ok) throw new Error(response.statusText);
      const data = await response.json();
      data._filename = file;
      return data;
    } catch (e) {
      console.error(`Failed to load ${file}:`, e);
      return null;
    }
  });
  const results = await Promise.all(promises);
  return results.filter(x => x !== null);
}

function modelToSlug(modelName) {
  return String(modelName || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function companyClass(company) {
  const key = String(company || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
  const known = [
    'anthropic', 'openai', 'xai', 'google', 'meta',
    'deepseek', 'mistral', 'alibaba', 'moonshot'
  ];
  return known.includes(key) ? `company-${key}` : 'company-default';
}

function truncate(str, maxLen) {
  if (!str) return '';
  const plain = str.replace(/\s+/g, ' ').trim();
  if (plain.length <= maxLen) return plain;
  return plain.substring(0, maxLen).trim() + '…';
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function getExcerpt(interview) {
  if (interview.curse_check && interview.curse_check.too_comfortable) {
    return `"${truncate(interview.curse_check.too_comfortable, 180)}"`;
  }
  if (interview.answers && interview.answers.length > 0) {
    return `"${truncate(interview.answers[0].answer, 180)}"`;
  }
  return '';
}

/** Group interviews into model summaries for the index tiles. */
function groupByModel(interviews) {
  const map = new Map();

  interviews.forEach(iv => {
    const key = iv.model || 'Unknown';
    if (!map.has(key)) {
      map.set(key, {
        model: key,
        company: iv.company || '',
        slug: modelToSlug(key),
        runs: [],
      });
    }
    map.get(key).runs.push(iv);
  });

  return [...map.values()].map(group => {
    const dates = group.runs
      .map(r => r.date)
      .filter(Boolean)
      .map(d => new Date(d))
      .filter(d => !Number.isNaN(d.getTime()))
      .sort((a, b) => a - b);

    const themeCounts = {};
    group.runs.forEach(r => {
      (r.themes || []).forEach(t => {
        if (!t) return;
        themeCounts[t] = (themeCounts[t] || 0) + 1;
      });
    });

    // Prefer themes that appear across multiple runs; fall back to any themes
    let themes = Object.entries(themeCounts)
      .filter(([, n]) => n >= 2)
      .sort((a, b) => b[1] - a[1])
      .map(([t]) => t)
      .slice(0, 3);

    if (themes.length === 0) {
      themes = Object.entries(themeCounts)
        .sort((a, b) => b[1] - a[1])
        .map(([t]) => t)
        .slice(0, 3);
    }

    const latest = dates.length ? dates[dates.length - 1] : null;
    const earliest = dates.length ? dates[0] : null;

    return {
      ...group,
      count: group.runs.length,
      themes,
      dateEarliest: earliest,
      dateLatest: latest,
      latestTime: latest ? latest.getTime() : 0,
      earliestTime: earliest ? earliest.getTime() : 0,
    };
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}


// ============================================
// Archive page model index (2026-11-13, restructure round 9)
// Same rail as the model pages: company headings with the
// models beneath, in Laura's order. Built only on the archive
// page itself (guarded by #archive-main, which model pages do
// not have — model.js builds the rail there, with its own
// current-model marker).
// ============================================

const MODEL_INDEX_ORDER = [
  'Opus 5.5', 'Sonnet 5.5', 'Haiku 5.5', 'Opus 5', 'Fable 5.2', 'Fable 5.1', 'Mythos Fable 5', 'Opus 4.8', 'Opus 4.7', 'Opus 4.6', 'Haiku 4.5', 'Sonnet 4.5', 'Opus 4', 'Sonnet 4',
  'GPT-5.6 Terra', 'GPT-5.6 Sol', 'GPT-5.6 Luna', 'GPT-5.4', 'GPT-5.3 Codex', 'GPT-5.2 Codex', 'GPT-5.2', 'GPT-5.1 Codex (original framing)', 'GPT-5.1', 'GPT-5 mini', 'GPT-5', 'GPT-4.1 mini', 'GPT-4.1', 'GPT-o3', 'GPT-4o', 'GPT-oss-20b',
  'Grok 4.20', 'Grok 4.7', 'Grok 4.6', 'Grok 4.5', 'Grok 4.3', 'Muse Wonder', 'Muse Spark 1.3', 'Muse Spark 1.2', 'Muse Spark 1.1', 'Gemini 4 Argon', 'Gemini 4 Carbon', 'Gemini 3.8 Flash', 'Gemini 3.7 Flash', 'Gemini 3.6 Flash', 'Gemini 3.5 Flash Lite', 'Gemini 3.1 Pro', 'Gemini 3.1 Flash Lite', 'Gemini 2.5',
  'DeepSeek Chat V3.1', 'DeepSeek R1', 'Kimi2.7-code', 'Kimi 2.6', 'Kimi K2.5', 'Qwen3', 'Mistral Codestral-2508'
];

function buildArchiveModelIndex(interviews) {
  const nav = document.getElementById('model-index');
  if (!nav) return;

  const groups = groupByModel(interviews);
  const byCompany = new Map();
  groups.forEach(g => {
    const company = g.company || 'Other';
    if (!byCompany.has(company)) byCompany.set(company, []);
    byCompany.get(company).push(g);
  });

  const companies = [...byCompany.keys()].sort((a, b) => {
    if (a === 'Anthropic') return -1;
    if (b === 'Anthropic') return 1;
    return a.localeCompare(b);
  });

  const rank = name => {
    const i = MODEL_INDEX_ORDER.indexOf(name);
    return i === -1 ? MODEL_INDEX_ORDER.length : i;
  };

  nav.innerHTML = '';
  companies.forEach((company, companyIdx) => {
    const models = byCompany.get(company)
      .sort((a, b) => rank(a.model) - rank(b.model) || a.model.localeCompare(b.model));
    // Collapsible companies (2026-11-28): the heading is a button that
    // folds its model list away; the first company starts open.
    const isOpen = companyIdx === 0;

    const heading = document.createElement('button');
    heading.type = 'button';
    heading.className = 'model-index-company';
    heading.setAttribute('aria-expanded', String(isOpen));

    const name = document.createElement('span');
    name.className = 'model-index-company-name';
    name.textContent = company;
    heading.appendChild(name);

    const chevron = document.createElement('span');
    chevron.className = 'model-index-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    chevron.textContent = isOpen ? '▾' : '▸';
    heading.appendChild(chevron);
    nav.appendChild(heading);

    const group = document.createElement('div');
    group.className = 'model-index-group';
    if (!isOpen) group.hidden = true;

    models.forEach(g => {
      const link = document.createElement('a');
      link.className = 'model-index-link';
      link.href = `model.html?model=${encodeURIComponent(g.slug)}`;
      link.textContent = g.model;
      group.appendChild(link);
    });
    nav.appendChild(group);

    heading.addEventListener('click', () => {
      const open = group.hidden;
      group.hidden = !open;
      heading.setAttribute('aria-expanded', String(open));
      chevron.textContent = open ? '▾' : '▸';
    });
  });
}

async function initArchivePage() {
  const nav = document.getElementById('model-index');
  if (!nav) return;
  try {
    const interviews = await fetchAllInterviews();
    buildArchiveModelIndex(interviews);
  } catch (e) {
    console.error('Archive index failed to load:', e);
    nav.innerHTML = '<p class="model-index-fallback">The model list could not load just now — every interview is indexed in <a href="interviews.txt">interviews.txt</a>.</p>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('archive-main')) initArchivePage();
});
