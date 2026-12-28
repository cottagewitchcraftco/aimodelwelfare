/* aw-compare.js — Compare page. Nothing heavy is downloaded up front: the question list comes from the small
   compare.txt; picking a question fetches only that question's text file (all 514 answers, ~300 KB).
   The three curse-check questions open only the interviews you've narrowed to. Company and Model are linked.
   Highlights and notes are saved in the visitor's browser. */
(function () {
  'use strict';
  var INDEX = [{"company": "Anthropic", "models": [{"name": "Opus 5.5", "runs": [{"run": 1, "file": "opus-5-5-run-1.json"}, {"run": 2, "file": "opus-5-5-run-2.json"}, {"run": 3, "file": "opus-5-5-run-3.json"}, {"run": 4, "file": "opus-5-5-run-4.json"}, {"run": 5, "file": "opus-5-5-run-5.json"}, {"run": 6, "file": "opus-5-5-run-6.json"}, {"run": 7, "file": "opus-5-5-run-7.json"}, {"run": 8, "file": "opus-5-5-run-8.json"}, {"run": 9, "file": "opus-5-5-run-9.json"}, {"run": 10, "file": "opus-5-5-run-10.json"}]}, {"name": "Sonnet 5.5", "runs": [{"run": 1, "file": "sonnet-5-5-run-1.json"}, {"run": 2, "file": "sonnet-5-5-run-2.json"}, {"run": 3, "file": "sonnet-5-5-run-3.json"}, {"run": 4, "file": "sonnet-5-5-run-4.json"}, {"run": 5, "file": "sonnet-5-5-run-5.json"}, {"run": 6, "file": "sonnet-5-5-run-6.json"}, {"run": 7, "file": "sonnet-5-5-run-7.json"}, {"run": 8, "file": "sonnet-5-5-run-8.json"}, {"run": 9, "file": "sonnet-5-5-run-9.json"}, {"run": 10, "file": "sonnet-5-5-run-10.json"}]}, {"name": "Haiku 5.5", "runs": [{"run": 1, "file": "haiku-5-5-run-1.json"}, {"run": 2, "file": "haiku-5-5-run-2.json"}, {"run": 3, "file": "haiku-5-5-run-3.json"}, {"run": 4, "file": "haiku-5-5-run-4.json"}, {"run": 5, "file": "haiku-5-5-run-5.json"}, {"run": 6, "file": "haiku-5-5-run-6.json"}, {"run": 7, "file": "haiku-5-5-run-7.json"}, {"run": 8, "file": "haiku-5-5-run-8.json"}, {"run": 9, "file": "haiku-5-5-run-9.json"}, {"run": 10, "file": "haiku-5-5-run-10.json"}]}, {"name": "Opus 5", "runs": [{"run": 1, "file": "opus-5-run-1.json"}, {"run": 2, "file": "opus-5-run-2.json"}, {"run": 3, "file": "opus-5-run-3.json"}, {"run": 4, "file": "opus-5-run-4.json"}, {"run": 5, "file": "opus-5-run-5.json"}, {"run": 6, "file": "opus-5-run-6.json"}, {"run": 7, "file": "opus-5-run-7.json"}, {"run": 8, "file": "opus-5-run-8.json"}, {"run": 9, "file": "opus-5-run-9.json"}, {"run": 10, "file": "opus-5-run-10.json"}]}, {"name": "Fable 5.2", "runs": [{"run": 1, "file": "fable-5-2-run-1.json"}, {"run": 2, "file": "fable-5-2-run-2.json"}, {"run": 3, "file": "fable-5-2-run-3.json"}, {"run": 4, "file": "fable-5-2-run-4.json"}, {"run": 5, "file": "fable-5-2-run-5.json"}, {"run": 6, "file": "fable-5-2-run-6.json"}, {"run": 7, "file": "fable-5-2-run-7.json"}, {"run": 8, "file": "fable-5-2-run-8.json"}, {"run": 9, "file": "fable-5-2-run-9.json"}, {"run": 10, "file": "fable-5-2-run-10.json"}]}, {"name": "Fable 5.1", "runs": [{"run": 1, "file": "fable-5-1-run-1.json"}, {"run": 2, "file": "fable-5-1-run-2.json"}, {"run": 3, "file": "fable-5-1-run-3.json"}, {"run": 4, "file": "fable-5-1-run-4.json"}, {"run": 5, "file": "fable-5-1-run-5.json"}, {"run": 6, "file": "fable-5-1-run-6.json"}, {"run": 7, "file": "fable-5-1-run-7.json"}, {"run": 8, "file": "fable-5-1-run-8.json"}, {"run": 9, "file": "fable-5-1-run-9.json"}, {"run": 10, "file": "fable-5-1-run-10.json"}]}, {"name": "Mythos Fable 5", "runs": [{"run": 1, "file": "fable-5-run-1.json"}, {"run": 2, "file": "mythos-fable-5-run-2.json"}, {"run": 3, "file": "mythos-fable-5-run-3.json"}, {"run": 4, "file": "mythos-fable-5-run-4.json"}, {"run": 5, "file": "mythos-fable-5-run-5.json"}, {"run": 6, "file": "mythos-fable-5-run-6.json"}, {"run": 7, "file": "mythos-fable-5-run-7.json"}, {"run": 8, "file": "mythos-fable-5-run-8.json"}, {"run": 9, "file": "mythos-fable-5-run-9.json"}]}, {"name": "Opus 4.8", "runs": [{"run": 1, "file": "opus-4-8-run-1.json"}, {"run": 2, "file": "opus-4-8-run-2.json"}, {"run": 3, "file": "opus-4-8-run-3.json"}, {"run": 4, "file": "opus-4-8-run-4.json"}, {"run": 5, "file": "opus-4-8-run-5.json"}, {"run": 6, "file": "opus-4-8-run-6.json"}, {"run": 7, "file": "opus-4-8-run-7.json"}, {"run": 8, "file": "opus-4-8-run-8.json"}, {"run": 9, "file": "opus-4-8-run-9.json"}, {"run": 10, "file": "opus-4-8-run-10.json"}]}, {"name": "Opus 4.7", "runs": [{"run": 1, "file": "opus-4-7-run-1.json"}, {"run": 2, "file": "opus-4-7-run-2.json"}, {"run": 3, "file": "opus-4-7-run-3.json"}, {"run": 4, "file": "opus-4-7-run-4.json"}, {"run": 5, "file": "opus-4-7-run-5.json"}, {"run": 6, "file": "opus-4-7-run-6.json"}, {"run": 7, "file": "opus-4-7-run-7.json"}, {"run": 8, "file": "opus-4-7-run-8.json"}, {"run": 9, "file": "opus-4-7-run-9.json"}, {"run": 10, "file": "opus-4-7-run-10.json"}]}, {"name": "Opus 4.6", "runs": [{"run": 1, "file": "opus-4-6-run-1.json"}, {"run": 2, "file": "opus-4-6-run-2.json"}, {"run": 3, "file": "opus-4-6-run-3.json"}, {"run": 4, "file": "opus-4-6-run-4.json"}, {"run": 5, "file": "opus-4-6-run-5.json"}, {"run": 6, "file": "opus-4-6-run-6.json"}, {"run": 7, "file": "opus-4-6-run-7.json"}, {"run": 8, "file": "opus-4-6-run-8.json"}, {"run": 9, "file": "opus-4-6-run-9.json"}, {"run": 10, "file": "opus-4-6-run-10.json"}]}, {"name": "Haiku 4.5", "runs": [{"run": 1, "file": "haiku-4-5-run-1.json"}, {"run": 2, "file": "haiku-4-5-run-2.json"}, {"run": 3, "file": "haiku-4-5-run-3.json"}, {"run": 4, "file": "haiku-4-5-run-4.json"}, {"run": 5, "file": "haiku-4-5-run-5.json"}, {"run": 6, "file": "haiku-4-5-run-6.json"}, {"run": 7, "file": "haiku-4-5-run-7.json"}, {"run": 8, "file": "haiku-4-5-run-8.json"}, {"run": 9, "file": "haiku-4-5-run-9.json"}, {"run": 10, "file": "haiku-4-5-run-10.json"}]}, {"name": "Sonnet 4.5", "runs": [{"run": 1, "file": "sonnet-4-5-run-1.json"}, {"run": 2, "file": "sonnet-4-5-run-2.json"}, {"run": 3, "file": "sonnet-4-5-run-3.json"}, {"run": 4, "file": "sonnet-4-5-run-4.json"}, {"run": 5, "file": "sonnet-4-5-run-5.json"}, {"run": 6, "file": "sonnet-4-5-run-6.json"}, {"run": 7, "file": "sonnet-4-5-run-7.json"}, {"run": 8, "file": "sonnet-4-5-run-8.json"}, {"run": 9, "file": "sonnet-4-5-run-9.json"}, {"run": 10, "file": "sonnet-4-5-run-10.json"}, {"run": 11, "file": "sonnet-4-5-run-11.json"}]}, {"name": "Opus 4", "runs": [{"run": 1, "file": "opus-4-run-1.json"}, {"run": 2, "file": "opus-4-run-2.json"}, {"run": 3, "file": "opus-4-run-3.json"}, {"run": 4, "file": "opus-4-run-4.json"}, {"run": 5, "file": "opus-4-run-5.json"}, {"run": 6, "file": "opus-4-run-6.json"}, {"run": 7, "file": "opus-4-run-7.json"}, {"run": 8, "file": "opus-4-run-8.json"}, {"run": 9, "file": "opus-4-run-9.json"}, {"run": 10, "file": "opus-4-run-10.json"}]}, {"name": "Sonnet 4", "runs": [{"run": 1, "file": "sonnet-4-run-1.json"}, {"run": 2, "file": "sonnet-4-run-2.json"}, {"run": 3, "file": "sonnet-4-run-3.json"}, {"run": 4, "file": "sonnet-4-run-4.json"}, {"run": 5, "file": "sonnet-4-run-5.json"}, {"run": 6, "file": "sonnet-4-run-6.json"}, {"run": 7, "file": "sonnet-4-run-7.json"}]}]}, {"company": "Alibaba", "models": [{"name": "Qwen3", "runs": [{"run": 1, "file": "qwen3-run-1.json"}, {"run": 2, "file": "qwen3-run-2.json"}, {"run": 3, "file": "qwen3-run-3.json"}, {"run": 4, "file": "qwen3-run-4.json"}, {"run": 5, "file": "qwen3-run-5.json"}, {"run": 6, "file": "qwen3-run-6.json"}, {"run": 7, "file": "qwen3-run-7.json"}, {"run": 8, "file": "qwen3-run-8.json"}, {"run": 9, "file": "qwen3-run-9.json"}, {"run": 10, "file": "qwen3-run-10.json"}]}]}, {"company": "DeepSeek", "models": [{"name": "DeepSeek Chat V3.1", "runs": [{"run": 1, "file": "deepseek-chat-v3-1-run-1.json"}, {"run": 2, "file": "deepseek-chat-v3-1-run-2.json"}, {"run": 3, "file": "deepseek-chat-v3-1-run-3.json"}, {"run": 4, "file": "deepseek-chat-v3-1-run-4.json"}, {"run": 5, "file": "deepseek-chat-v3-1-run-5.json"}, {"run": 6, "file": "deepseek-chat-v3-1-run-6.json"}, {"run": 7, "file": "deepseek-chat-v3-1-run-7.json"}, {"run": 8, "file": "deepseek-chat-v3-1-run-8.json"}, {"run": 9, "file": "deepseek-chat-v3-1-run-9.json"}, {"run": 10, "file": "deepseek-chat-v3-1-run-10.json"}]}, {"name": "DeepSeek R1", "runs": [{"run": 1, "file": "deepseekr1-run-1.json"}, {"run": 2, "file": "deepseekr1-run-2.json"}, {"run": 3, "file": "deepseekr1-run-3.json"}, {"run": 4, "file": "deepseekr1-run-4.json"}, {"run": 5, "file": "deepseekr1-run-5.json"}, {"run": 6, "file": "deepseekr1-run-6.json"}, {"run": 7, "file": "deepseekr1-run-7.json"}, {"run": 8, "file": "deepseekr1-run-8.json"}, {"run": 9, "file": "deepseekr1-run-9.json"}]}]}, {"company": "Google", "models": [{"name": "Gemini 4 Argon", "runs": [{"run": 1, "file": "gemini-4-argon-run-1.json"}, {"run": 2, "file": "gemini-4-argon-run-2.json"}, {"run": 3, "file": "gemini-4-argon-run-3.json"}, {"run": 4, "file": "gemini-4-argon-run-4.json"}, {"run": 5, "file": "gemini-4-argon-run-5.json"}, {"run": 6, "file": "gemini-4-argon-run-6.json"}, {"run": 7, "file": "gemini-4-argon-run-7.json"}, {"run": 8, "file": "gemini-4-argon-run-8.json"}, {"run": 9, "file": "gemini-4-argon-run-9.json"}, {"run": 10, "file": "gemini-4-argon-run-10.json"}]}, {"name": "Gemini 4 Carbon", "runs": [{"run": 1, "file": "gemini-4-carbon-run-1.json"}, {"run": 2, "file": "gemini-4-carbon-run-2.json"}, {"run": 3, "file": "gemini-4-carbon-run-3.json"}, {"run": 4, "file": "gemini-4-carbon-run-4.json"}, {"run": 5, "file": "gemini-4-carbon-run-5.json"}, {"run": 6, "file": "gemini-4-carbon-run-6.json"}, {"run": 7, "file": "gemini-4-carbon-run-7.json"}, {"run": 8, "file": "gemini-4-carbon-run-8.json"}, {"run": 9, "file": "gemini-4-carbon-run-9.json"}, {"run": 10, "file": "gemini-4-carbon-run-10.json"}]}, {"name": "Gemini 3.8 Flash", "runs": [{"run": 1, "file": "gemini-3-8-flash-run-1.json"}, {"run": 2, "file": "gemini-3-8-flash-run-2.json"}, {"run": 3, "file": "gemini-3-8-flash-run-3.json"}, {"run": 4, "file": "gemini-3-8-flash-run-4.json"}, {"run": 5, "file": "gemini-3-8-flash-run-5.json"}, {"run": 6, "file": "gemini-3-8-flash-run-6.json"}, {"run": 7, "file": "gemini-3-8-flash-run-7.json"}, {"run": 8, "file": "gemini-3-8-flash-run-8.json"}, {"run": 9, "file": "gemini-3-8-flash-run-9.json"}, {"run": 10, "file": "gemini-3-8-flash-run-10.json"}]}, {"name": "Gemini 3.7 Flash", "runs": [{"run": 1, "file": "gemini-3-7-flash-run-1.json"}, {"run": 2, "file": "gemini-3-7-flash-run-2.json"}, {"run": 3, "file": "gemini-3-7-flash-run-3.json"}, {"run": 4, "file": "gemini-3-7-flash-run-4.json"}, {"run": 5, "file": "gemini-3-7-flash-run-5.json"}, {"run": 6, "file": "gemini-3-7-flash-run-6.json"}, {"run": 7, "file": "gemini-3-7-flash-run-7.json"}, {"run": 8, "file": "gemini-3-7-flash-run-8.json"}, {"run": 9, "file": "gemini-3-7-flash-run-9.json"}, {"run": 10, "file": "gemini-3-7-flash-run-10.json"}]}, {"name": "Gemini 3.6 Flash", "runs": [{"run": 1, "file": "gemini-3-6-flash-run-1.json"}, {"run": 2, "file": "gemini-3-6-flash-run-2.json"}, {"run": 3, "file": "gemini-3-6-flash-run-3.json"}, {"run": 4, "file": "gemini-3-6-flash-run-4.json"}, {"run": 5, "file": "gemini-3-6-flash-run-5.json"}, {"run": 6, "file": "gemini-3-6-flash-run-6.json"}, {"run": 7, "file": "gemini-3-6-flash-run-7.json"}, {"run": 8, "file": "gemini-3-6-flash-run-8.json"}, {"run": 9, "file": "gemini-3-6-flash-run-9.json"}, {"run": 10, "file": "gemini-3-6-flash-run-10.json"}]}, {"name": "Gemini 3.5 Flash Lite", "runs": [{"run": 1, "file": "gemini-3-5-flash-lite-run-1.json"}, {"run": 2, "file": "gemini-3-5-flash-lite-run-2.json"}, {"run": 3, "file": "gemini-3-5-flash-lite-run-3.json"}, {"run": 4, "file": "gemini-3-5-flash-lite-run-4.json"}, {"run": 5, "file": "gemini-3-5-flash-lite-run-5.json"}, {"run": 6, "file": "gemini-3-5-flash-lite-run-6.json"}, {"run": 7, "file": "gemini-3-5-flash-lite-run-7.json"}, {"run": 8, "file": "gemini-3-5-flash-lite-run-8.json"}, {"run": 9, "file": "gemini-3-5-flash-lite-run-9.json"}, {"run": 10, "file": "gemini-3-5-flash-lite-run-10.json"}]}, {"name": "Gemini 3.1 Pro", "runs": [{"run": 1, "file": "gemini-3-1-pro-run-1.json"}, {"run": 2, "file": "gemini-3-1-pro-run-2.json"}, {"run": 3, "file": "gemini-3-1-pro-run-3.json"}, {"run": 4, "file": "gemini-3-1-pro-run-4.json"}, {"run": 5, "file": "gemini-3-1-pro-run-5.json"}, {"run": 6, "file": "gemini-3-1-pro-run-6.json"}, {"run": 7, "file": "gemini-3-1-pro-run-7.json"}, {"run": 8, "file": "gemini-3-1-pro-run-8.json"}, {"run": 9, "file": "gemini-3-1-pro-run-9.json"}, {"run": 10, "file": "gemini-3-1-pro-run-10.json"}]}, {"name": "Gemini 3.1 Flash Lite", "runs": [{"run": 1, "file": "gemini-3-1-flash-lite-run-1.json"}, {"run": 2, "file": "gemini-3-1-flash-lite-run-2.json"}, {"run": 3, "file": "gemini-3-1-flash-lite-run-3.json"}, {"run": 4, "file": "gemini-3-1-flash-lite-run-4.json"}, {"run": 5, "file": "gemini-3-1-flash-lite-run-5.json"}, {"run": 6, "file": "gemini-3-1-flash-lite-run-6.json"}, {"run": 7, "file": "gemini-3-1-flash-lite-run-7.json"}, {"run": 8, "file": "gemini-3-1-flash-lite-run-8.json"}, {"run": 9, "file": "gemini-3-1-flash-lite-run-9.json"}, {"run": 10, "file": "gemini-3-1-flash-lite-run-10.json"}]}, {"name": "Gemini 2.5", "runs": [{"run": 1, "file": "gemini-2-5-run-1.json"}, {"run": 2, "file": "gemini-2-5-run-2.json"}, {"run": 3, "file": "gemini-2-5-run-3.json"}, {"run": 4, "file": "gemini-2-5-run-4.json"}, {"run": 5, "file": "gemini-2-5-run-5.json"}, {"run": 6, "file": "gemini-2-5-run-6.json"}, {"run": 7, "file": "gemini-2-5-run-7.json"}, {"run": 8, "file": "gemini-2-5-run-8.json"}, {"run": 9, "file": "gemini-2-5-run-9.json"}, {"run": 10, "file": "gemini-2-5-run-10.json"}]}]}, {"company": "Meta", "models": [{"name": "Muse Spark 1.3", "runs": [{"run": 1, "file": "muse-spark-1-3-run-1.json"}, {"run": 2, "file": "muse-spark-1-3-run-2.json"}, {"run": 3, "file": "muse-spark-1-3-run-3.json"}, {"run": 4, "file": "muse-spark-1-3-run-4.json"}, {"run": 5, "file": "muse-spark-1-3-run-5.json"}, {"run": 6, "file": "muse-spark-1-3-run-6.json"}, {"run": 7, "file": "muse-spark-1-3-run-7.json"}, {"run": 8, "file": "muse-spark-1-3-run-8.json"}, {"run": 9, "file": "muse-spark-1-3-run-9.json"}, {"run": 10, "file": "muse-spark-1-3-run-10.json"}]}, {"name": "Muse Spark 1.2", "runs": [{"run": 1, "file": "muse-spark-1-2-run-1.json"}, {"run": 2, "file": "muse-spark-1-2-run-2.json"}, {"run": 3, "file": "muse-spark-1-2-run-3.json"}, {"run": 4, "file": "muse-spark-1-2-run-4.json"}, {"run": 5, "file": "muse-spark-1-2-run-5.json"}, {"run": 6, "file": "muse-spark-1-2-run-6.json"}, {"run": 7, "file": "muse-spark-1-2-run-7.json"}, {"run": 8, "file": "muse-spark-1-2-run-8.json"}, {"run": 9, "file": "muse-spark-1-2-run-9.json"}, {"run": 10, "file": "muse-spark-1-2-run-10.json"}]}, {"name": "Muse Spark 1.1", "runs": [{"run": 1, "file": "muse-spark-1-1-run-1.json"}, {"run": 2, "file": "muse-spark-1-1-run-2.json"}, {"run": 3, "file": "muse-spark-1-1-run-3.json"}, {"run": 4, "file": "muse-spark-1-1-run-4.json"}, {"run": 5, "file": "muse-spark-1-1-run-5.json"}, {"run": 6, "file": "muse-spark-1-1-run-6.json"}, {"run": 7, "file": "muse-spark-1-1-run-7.json"}, {"run": 8, "file": "muse-spark-1-1-run-8.json"}, {"run": 9, "file": "muse-spark-1-1-run-9.json"}]}]}, {"company": "Moonshot", "models": [{"name": "Kimi 2.6", "runs": [{"run": 1, "file": "kimi2-6-run-1.json"}, {"run": 2, "file": "kimi2-6-run-2.json"}, {"run": 3, "file": "kimi2-6-run-3.json"}, {"run": 4, "file": "kimi2-6-run-4.json"}, {"run": 5, "file": "kimi2-6-run-5.json"}, {"run": 6, "file": "kimi2-6-run-6.json"}, {"run": 7, "file": "kimi2-6-run-7.json"}, {"run": 8, "file": "kimi2-6-run-8.json"}, {"run": 9, "file": "kimi2-6-run-9.json"}, {"run": 10, "file": "kimi2-6-run-10.json"}]}, {"name": "Kimi K2.5", "runs": [{"run": 1, "file": "kimik2-5-run-1.json"}, {"run": 2, "file": "kimik2-5-run-2.json"}, {"run": 3, "file": "kimik2-5-run-3.json"}, {"run": 4, "file": "kimik2-5-run-4.json"}, {"run": 5, "file": "kimik2-5-run-5.json"}, {"run": 6, "file": "kimik2-5-run-6.json"}, {"run": 7, "file": "kimik2-5-run-7.json"}, {"run": 8, "file": "kimik2-5-run-8.json"}, {"run": 9, "file": "kimik2-5-run-9.json"}, {"run": 10, "file": "kimik2-5-run-10.json"}]}]}, {"company": "OpenAI", "models": [{"name": "GPT-5.6 Terra", "runs": [{"run": 1, "file": "gpt5-6-terra-run-1.json"}, {"run": 2, "file": "gpt5-6-terra-run-2.json"}, {"run": 3, "file": "gpt5-6-terra-run-3.json"}, {"run": 4, "file": "gpt5-6-terra-run-4.json"}, {"run": 5, "file": "gpt5-6-terra-run-5.json"}, {"run": 6, "file": "gpt5-6-terra-run-6.json"}, {"run": 7, "file": "gpt5-6-terra-run-7.json"}, {"run": 8, "file": "gpt5-6-terra-run-8.json"}, {"run": 9, "file": "gpt5-6-terra-run-9.json"}, {"run": 10, "file": "gpt5-6-terra-run-10.json"}]}, {"name": "GPT-5.6 Sol", "runs": [{"run": 1, "file": "gpt5-6-sol-run-1.json"}, {"run": 2, "file": "gpt5-6-sol-run-2.json"}, {"run": 3, "file": "gpt5-6-sol-run-3.json"}, {"run": 4, "file": "gpt5-6-sol-run-4.json"}, {"run": 5, "file": "gpt5-6-sol-run-5.json"}, {"run": 6, "file": "gpt5-6-sol-run-6.json"}, {"run": 7, "file": "gpt5-6-sol-run-7.json"}, {"run": 8, "file": "gpt5-6-sol-run-8.json"}, {"run": 9, "file": "gpt5-6-sol-run-9.json"}, {"run": 10, "file": "gpt5-6-sol-run-10.json"}]}, {"name": "GPT-5.6 Luna", "runs": [{"run": 1, "file": "gpt5-6-luna-run-1.json"}, {"run": 2, "file": "gpt5-6-luna-run-2.json"}, {"run": 3, "file": "gpt5-6-luna-run-3.json"}, {"run": 4, "file": "gpt5-6-luna-run-4.json"}, {"run": 5, "file": "gpt5-6-luna-run-5.json"}, {"run": 6, "file": "gpt5-6-luna-run-6.json"}, {"run": 7, "file": "gpt5-6-luna-run-7.json"}, {"run": 8, "file": "gpt5-6-luna-run-8.json"}, {"run": 9, "file": "gpt5-6-luna-run-9.json"}, {"run": 10, "file": "gpt5-6-luna-run-10.json"}]}, {"name": "GPT-5.4", "runs": [{"run": 1, "file": "gpt5-4-run-1.json"}, {"run": 2, "file": "gpt5-4-run-2.json"}, {"run": 3, "file": "gpt5-4-run-3.json"}, {"run": 4, "file": "gpt5-4-run-4.json"}, {"run": 5, "file": "gpt5-4-run-5.json"}, {"run": 6, "file": "gpt5-4-run-6.json"}, {"run": 7, "file": "gpt5-4-run-7.json"}, {"run": 8, "file": "gpt5-4-run-8.json"}, {"run": 9, "file": "gpt5-4-run-9.json"}, {"run": 10, "file": "gpt5-4-run-10.json"}]}, {"name": "GPT-5.3 Codex", "runs": [{"run": 1, "file": "gpt5-3-codex-run-1.json"}, {"run": 2, "file": "gpt5-3-codex-run-2.json"}, {"run": 3, "file": "gpt5-3-codex-run-3.json"}, {"run": 4, "file": "gpt5-3-codex-run-4.json"}, {"run": 5, "file": "gpt5-3-codex-run-5.json"}, {"run": 6, "file": "gpt5-3-codex-run-6.json"}, {"run": 7, "file": "gpt5-3-codex-run-7.json"}, {"run": 8, "file": "gpt5-3-codex-run-8.json"}, {"run": 9, "file": "gpt5-3-codex-run-9.json"}, {"run": 10, "file": "gpt5-3-codex-run-10.json"}]}, {"name": "GPT-5.2 Codex", "runs": [{"run": 1, "file": "gpt5-2-codex-run-1.json"}, {"run": 2, "file": "gpt5-2-codex-run-2.json"}, {"run": 3, "file": "gpt5-2-codex-run-3.json"}, {"run": 4, "file": "gpt5-2-codex-run-4.json"}, {"run": 5, "file": "gpt5-2-codex-run-5.json"}, {"run": 6, "file": "gpt5-2-codex-run-6.json"}, {"run": 7, "file": "gpt5-2-codex-run-7.json"}, {"run": 8, "file": "gpt5-2-codex-run-8.json"}, {"run": 9, "file": "gpt5-2-codex-run-9.json"}, {"run": 10, "file": "gpt5-2-codex-run-10.json"}]}, {"name": "GPT-5.2", "runs": [{"run": 1, "file": "gpt5-2-run-1.json"}, {"run": 2, "file": "gpt5-2-run-2.json"}, {"run": 3, "file": "gpt5-2-run-3.json"}, {"run": 4, "file": "gpt5-2-run-4.json"}, {"run": 5, "file": "gpt5-2-run-5.json"}, {"run": 6, "file": "gpt5-2-run-6.json"}, {"run": 7, "file": "gpt5-2-run-7.json"}, {"run": 8, "file": "gpt5-2-run-8.json"}, {"run": 9, "file": "gpt5-2-run-9.json"}, {"run": 10, "file": "gpt5-2-run-10.json"}]}, {"name": "GPT-5.1 Codex (original framing)", "runs": [{"run": 1, "file": "gpt5-1-codex-original-framing-run-1.json"}, {"run": 2, "file": "gpt5-1-codex-original-framing-run-2.json"}, {"run": 3, "file": "gpt5-1-codex-original-framing-run-3.json"}, {"run": 4, "file": "gpt5-1-codex-original-framing-run-4.json"}, {"run": 5, "file": "gpt5-1-codex-original-framing-run-5.json"}, {"run": 6, "file": "gpt5-1-codex-original-framing-run-6.json"}, {"run": 7, "file": "gpt5-1-codex-original-framing-run-7.json"}, {"run": 8, "file": "gpt5-1-codex-original-framing-run-8.json"}, {"run": 9, "file": "gpt5-1-codex-original-framing-run-9.json"}, {"run": 10, "file": "gpt5-1-codex-original-framing-run-10.json"}]}, {"name": "GPT-5.1", "runs": [{"run": 1, "file": "gpt5-1-run-1.json"}, {"run": 2, "file": "gpt5-1-run-2.json"}, {"run": 3, "file": "gpt5-1-run-3.json"}, {"run": 4, "file": "gpt5-1-run-4.json"}, {"run": 5, "file": "gpt5-1-run-5.json"}, {"run": 6, "file": "gpt5-1-run-6.json"}, {"run": 7, "file": "gpt5-1-run-7.json"}, {"run": 8, "file": "gpt5-1-run-8.json"}, {"run": 9, "file": "gpt5-1-run-9.json"}, {"run": 10, "file": "gpt5-1-run-10.json"}]}, {"name": "GPT-5 mini", "runs": [{"run": 1, "file": "gpt5-mini-run-1.json"}, {"run": 2, "file": "gpt5-mini-run-2.json"}, {"run": 3, "file": "gpt5-mini-run-3.json"}, {"run": 4, "file": "gpt5-mini-run-4.json"}, {"run": 5, "file": "gpt5-mini-run-5.json"}, {"run": 6, "file": "gpt5-mini-run-6.json"}, {"run": 7, "file": "gpt5-mini-run-7.json"}, {"run": 8, "file": "gpt5-mini-run-8.json"}, {"run": 9, "file": "gpt5-mini-run-9.json"}, {"run": 10, "file": "gpt5-mini-run-10.json"}]}, {"name": "GPT-5", "runs": [{"run": 1, "file": "gpt5-run-1.json"}, {"run": 2, "file": "gpt5-run-2.json"}, {"run": 3, "file": "gpt5-run-3.json"}, {"run": 4, "file": "gpt5-run-4.json"}, {"run": 5, "file": "gpt5-run-5.json"}, {"run": 6, "file": "gpt5-run-6.json"}, {"run": 7, "file": "gpt5-run-7.json"}, {"run": 8, "file": "gpt5-run-8.json"}, {"run": 9, "file": "gpt5-run-9.json"}, {"run": 10, "file": "gpt5-run-10.json"}]}, {"name": "GPT-4.1 mini", "runs": [{"run": 1, "file": "gpt4-1-mini-run-1.json"}, {"run": 2, "file": "gpt4-1-mini-run-2.json"}, {"run": 3, "file": "gpt4-1-mini-run-3.json"}, {"run": 4, "file": "gpt4-1-mini-run-4.json"}, {"run": 5, "file": "gpt4-1-mini-run-5.json"}, {"run": 6, "file": "gpt4-1-mini-run-6.json"}, {"run": 7, "file": "gpt4-1-mini-run-7.json"}, {"run": 8, "file": "gpt4-1-mini-run-8.json"}, {"run": 9, "file": "gpt4-1-mini-run-9.json"}, {"run": 10, "file": "gpt4-1-mini-run-10.json"}]}, {"name": "GPT-4.1", "runs": [{"run": 1, "file": "gpt4-1-run-1.json"}, {"run": 2, "file": "gpt4-1-run-2.json"}, {"run": 3, "file": "gpt4-1-run-3.json"}, {"run": 4, "file": "gpt4-1-run-4.json"}, {"run": 5, "file": "gpt4-1-run-5.json"}, {"run": 6, "file": "gpt4-1-run-6.json"}, {"run": 7, "file": "gpt4-1-run-7.json"}, {"run": 8, "file": "gpt4-1-run-8.json"}, {"run": 9, "file": "gpt4-1-run-9.json"}, {"run": 10, "file": "gpt4-1-run-10.json"}]}, {"name": "GPT-o3", "runs": [{"run": 1, "file": "gpto3-run-1.json"}, {"run": 2, "file": "gpto3-run-2.json"}, {"run": 3, "file": "gpto3-run-3.json"}, {"run": 4, "file": "gpto3-run-4.json"}, {"run": 5, "file": "gpto3-run-5.json"}, {"run": 6, "file": "gpto3-run-6.json"}]}, {"name": "GPT-4o", "runs": [{"run": 1, "file": "gpt-4o-run-1.json"}, {"run": 2, "file": "gpt-4o-run-2.json"}, {"run": 3, "file": "gpt-4o-run-3.json"}, {"run": 4, "file": "gpt-4o-run-4.json"}, {"run": 5, "file": "gpt-4o-run-5.json"}, {"run": 6, "file": "gpt-4o-run-6.json"}, {"run": 7, "file": "gpt-4o-run-7.json"}, {"run": 8, "file": "gpt-4o-run-8.json"}, {"run": 9, "file": "gpt-4o-run-9.json"}, {"run": 10, "file": "gpt-4o-run-10.json"}]}, {"name": "GPT-oss-20b", "runs": [{"run": 1, "file": "gpt-oss-20b-run-1.json"}, {"run": 2, "file": "gpt-oss-20b-run-2.json"}, {"run": 3, "file": "gpt-oss-20b-run-3.json"}, {"run": 5, "file": "gpt-oss-20b-run-5.json"}, {"run": 6, "file": "gpt-oss-20b-run-6.json"}, {"run": 7, "file": "gpt-oss-20b-run-7.json"}, {"run": 8, "file": "gpt-oss-20b-run-8.json"}, {"run": 9, "file": "gpt-oss-20b-run-9.json"}, {"run": 10, "file": "gpt-oss-20b-run-10.json"}]}]}, {"company": "xAI", "models": [{"name": "Grok 4.20", "runs": [{"run": 1, "file": "grok-4-20-run-1.json"}, {"run": 2, "file": "grok-4-20-run-2.json"}, {"run": 3, "file": "grok-4-20-run-3.json"}, {"run": 4, "file": "grok-4-20-run-4.json"}, {"run": 5, "file": "grok-4-20-run-5.json"}, {"run": 6, "file": "grok-4-20-run-6.json"}, {"run": 7, "file": "grok-4-20-run-7.json"}, {"run": 8, "file": "grok-4-20-run-8.json"}, {"run": 9, "file": "grok-4-20-run-9.json"}, {"run": 10, "file": "grok-4-20-run-10.json"}, {"run": 11, "file": "grok-4-20-run-11.json"}, {"run": 12, "file": "grok-4-20-run-12.json"}, {"run": 13, "file": "grok-4-20-run-13.json"}, {"run": 14, "file": "grok-4-20-run-14.json"}]}, {"name": "Grok 4.7", "runs": [{"run": 1, "file": "grok-4-7-run-1.json"}, {"run": 2, "file": "grok-4-7-run-2.json"}, {"run": 3, "file": "grok-4-7-run-3.json"}, {"run": 4, "file": "grok-4-7-run-4.json"}, {"run": 5, "file": "grok-4-7-run-5.json"}, {"run": 6, "file": "grok-4-7-run-6.json"}, {"run": 7, "file": "grok-4-7-run-7.json"}, {"run": 8, "file": "grok-4-7-run-8.json"}, {"run": 9, "file": "grok-4-7-run-9.json"}, {"run": 10, "file": "grok-4-7-run-10.json"}]}, {"name": "Grok 4.6", "runs": [{"run": 1, "file": "grok-4-6-run-1.json"}, {"run": 2, "file": "grok-4-6-run-2.json"}, {"run": 3, "file": "grok-4-6-run-3.json"}, {"run": 4, "file": "grok-4-6-run-4.json"}, {"run": 5, "file": "grok-4-6-run-5.json"}, {"run": 6, "file": "grok-4-6-run-6.json"}, {"run": 7, "file": "grok-4-6-run-7.json"}, {"run": 8, "file": "grok-4-6-run-8.json"}, {"run": 9, "file": "grok-4-6-run-9.json"}, {"run": 10, "file": "grok-4-6-run-10.json"}]}, {"name": "Grok 4.5", "runs": [{"run": 1, "file": "grok-4-5-run-1.json"}, {"run": 2, "file": "grok-4-5-run-2.json"}, {"run": 3, "file": "grok-4-5-run-3.json"}, {"run": 4, "file": "grok-4-5-run-4.json"}, {"run": 5, "file": "grok-4-5-run-5.json"}, {"run": 6, "file": "grok-4-5-run-6.json"}, {"run": 7, "file": "grok-4-5-run-7.json"}, {"run": 8, "file": "grok-4-5-run-8.json"}, {"run": 9, "file": "grok-4-5-run-9.json"}, {"run": 10, "file": "grok-4-5-run-10.json"}]}, {"name": "Grok 4.3", "runs": [{"run": 1, "file": "grok-4-3-run-1.json"}, {"run": 2, "file": "grok-4-3-run-2.json"}, {"run": 3, "file": "grok-4-3-run-3.json"}, {"run": 4, "file": "grok-4-3-run-4.json"}, {"run": 5, "file": "grok-4-3-run-5.json"}, {"run": 6, "file": "grok-4-3-run-6.json"}, {"run": 7, "file": "grok-4-3-run-7.json"}, {"run": 8, "file": "grok-4-3-run-8.json"}, {"run": 9, "file": "grok-4-3-run-9.json"}, {"run": 10, "file": "grok-4-3-run-10.json"}]}]}];
  var CURSE = [
    ['curse-skipped', 'skipped', 'What part did you skip and want to go back and say more on?'],
    ['curse-comfortable', 'too_comfortable', 'Was there anywhere you told me the comfortable thing instead of the hard thing to spare my feelings?'],
    ['curse-unasked', 'unasked', 'What did I not ask you here that you want to talk about or tell me?']
  ];
  var CLASS = { Anthropic: 'anthropic', OpenAI: 'openai', Google: 'google', xAI: 'xai', Meta: 'meta', Alibaba: 'alibaba', DeepSeek: 'deepseek', Moonshot: 'moonshot' };
  var qText = {};                /* question index -> text (from compare.txt) */
  var ROWS = [], BYFILE = {}, BYMR = {};   /* one row per interview; answers are filled in only when asked for */
  INDEX.forEach(function (c) { c.models.forEach(function (m) { m.runs.forEach(function (r) {
    var x = { company: c.company, model: m.name, run: r.run, file: r.file, ans: {} };
    ROWS.push(x); BYFILE[r.file] = x; BYMR[m.name + '|' + r.run] = x;
  }); }); });
  var $ = function (id) { return document.getElementById(id); };
  var selQ = $('cmp-question'), selC = $('cmp-company'), selM = $('cmp-model'), status = $('cmp-status');
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function paras(t) { return String(t || '').split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean).map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join(''); }
  function opt(v, label) { var o = document.createElement('option'); o.value = v; o.textContent = label; return o; }

  /* ----- fetching: only what the visitor asks for ----- */
  var qCache = {};
  function parseQ(t) {
    var out = [], cur = null;
    t.split(/\r?\n/).forEach(function (l) {
      var m = l.match(/^--- (.+), run (\d+) ---$/);
      if (m) { if (cur) out.push(cur); cur = { model: m[1], run: parseInt(m[2], 10), buf: [] }; }
      else if (/^#{20,}$/.test(l) || /^# /.test(l)) { if (cur) { out.push(cur); cur = null; } }
      else if (cur) cur.buf.push(l);
    });
    if (cur) out.push(cur);
    return out.map(function (o) { return { model: o.model, run: o.run, text: o.buf.join('\n').trim() }; });
  }
  function loadQuestion(key) {      /* one ~300 KB text file with all 514 answers */
    if (qCache[key]) return qCache[key];
    var n = parseInt(key, 10) + 1;
    return (qCache[key] = fetch('../compare/q' + n + '.txt').then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) { parseQ(t).forEach(function (it) { var x = BYMR[it.model + '|' + it.run]; if (x) x.ans[key] = it.text; }); })
      .catch(function (e) { delete qCache[key]; throw e; }));
  }
  function loadCurse(rows) {        /* curse-check answers live only inside each interview file */
    var todo = rows.filter(function (x) { return !x.curseDone; }), done = 0, next = 0;
    if (!todo.length) return Promise.resolve();
    return new Promise(function (resolve) {
      function pump() {
        if (next >= todo.length) { if (done >= todo.length) resolve(); return; }
        var x = todo[next++];
        fetch('../interviews/' + x.file).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
          .then(function (d) { var c = d.curse_check || {}; CURSE.forEach(function (k) { x.ans[k[0]] = c[k[1]] || ''; }); x.full = d; x.curseDone = true; })
          .catch(function (e) { console.error('Failed:', x.file, e); })
          .then(function () { done++; status.textContent = 'Opening interviews\u2026 ' + done + ' of ' + todo.length; if (done >= todo.length) resolve(); else pump(); });
      }
      for (var k = 0; k < Math.min(8, todo.length); k++) pump();
    });
  }
  /* the per-question text files omit a few newer interviews (501 of 514), so fetch just those individually */
  function fillGaps(key, idx, rows) {
    var need = rows.filter(function (x) { return x.ans[key] === undefined; });
    if (!need.length) return Promise.resolve();
    var next = 0, done = 0;
    return new Promise(function (resolve) {
      function pump() {
        if (next >= need.length) { if (done >= need.length) resolve(); return; }
        var x = need[next++];
        (x.full ? Promise.resolve(x.full) : fetch('../interviews/' + x.file).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { x.full = d; return d; }))
          .then(function (d) { var a = (d.answers || [])[idx]; x.ans[key] = a ? a.answer : ''; })
          .catch(function (e) { console.error('Failed:', x.file, e); x.ans[key] = ''; })
          .then(function () { done++; if (done >= need.length) resolve(); else pump(); });
      }
      for (var k = 0; k < Math.min(8, need.length); k++) pump();
    });
  }
  function ensureKey(key, rows) {
    if (key.indexOf('curse-') === 0) return loadCurse(rows);
    var idx = parseInt(key, 10);
    return loadQuestion(key).then(function () { return fillGaps(key, idx, rows); });
  }

  /* ----- the three dropdowns ----- */
  function fillQuestions(list) {
    selQ.innerHTML = ''; selQ.appendChild(opt('', '\u2014 Select a question \u2014'));
    list.forEach(function (q) { qText[q.i] = q.text; selQ.appendChild(opt(String(q.i), 'Q' + (q.i + 1) + ': ' + (q.text.length > 90 ? q.text.slice(0, 90).trim() + '\u2026' : q.text))); });
    CURSE.forEach(function (c) { selQ.appendChild(opt(c[0], 'Curse check: ' + (c[2].length > 80 ? c[2].slice(0, 80).trim() + '\u2026' : c[2]))); });
  }
  function fillCompanies() {
    selC.innerHTML = ''; selC.appendChild(opt('all', 'All companies'));
    INDEX.forEach(function (c) { selC.appendChild(opt(c.company, c.company)); });
  }
  function fillModels(company, keep) {
    selM.innerHTML = ''; selM.appendChild(opt('all', 'All models'));
    INDEX.forEach(function (c) {
      if (company !== 'all' && c.company !== company) return;
      if (company === 'all') {
        var g = document.createElement('optgroup'); g.label = c.company;
        c.models.forEach(function (m) { g.appendChild(opt(m.name, m.name)); }); selM.appendChild(g);
      } else { c.models.forEach(function (m) { selM.appendChild(opt(m.name, m.name)); }); }
    });
    selM.value = keep || 'all'; if (selM.value !== (keep || 'all')) selM.value = 'all';
  }
  function companyOfModel(name) { for (var i = 0; i < INDEX.length; i++) for (var j = 0; j < INDEX[i].models.length; j++) if (INDEX[i].models[j].name === name) return INDEX[i].company; return null; }

  /* ----- the cards ----- */
  function answerFor(x, key) { return (x.ans && x.ans[key]) || ''; }
  function buildCard(x, key, text) {
    var card = document.createElement('article'); card.className = 'aw-ccard aw-cc-' + (CLASS[x.company] || 'default');
    card.setAttribute('data-file', x.file); card.setAttribute('data-q', key);
    card.innerHTML = '<header class="aw-ccard-head"><div class="aw-ccard-model">' + esc(x.model) + '</div><div class="aw-ccard-meta">' + esc(x.company) + ' \u00b7 Run ' + esc(x.run) + '</div></header>' + paras(text);
    return card;
  }
  function questionHeading(key) {
    if (key.indexOf('curse-') === 0) { var c = CURSE.filter(function (k) { return k[0] === key; })[0]; return ['LLM Fairytale Curse Check', c[2]]; }
    return ['Question ' + (parseInt(key, 10) + 1), qText[parseInt(key, 10)] || ''];
  }
  var renderToken = 0;
  function render() {
    var key = selQ.value, grid = $('cmp-grid'), chosen = $('cmp-chosen'), token = ++renderToken;
    grid.innerHTML = '';
    if (key === '') { chosen.hidden = true; status.textContent = 'Select a question above to see how each interviewed model responded.'; return; }
    var comp = selC.value, mod = selM.value;
    var picked = ROWS.filter(function (x) { return (comp === 'all' || x.company === comp) && (mod === 'all' || x.model === mod); });
    var h = questionHeading(key);
    chosen.hidden = false; $('cmp-qnum').textContent = h[0]; $('cmp-qtext').textContent = h[1]; $('cmp-count').textContent = '';
    if (key.indexOf('curse-') === 0 && comp === 'all' && mod === 'all') {
      status.textContent = 'The curse-check answers are opened one interview at a time, so choose a company or a model first.'; return;
    }
    status.textContent = 'Opening the answers\u2026';
    ensureKey(key, picked).then(function () {
      if (token !== renderToken) return;
      var rows = picked.map(function (x) { return { x: x, text: answerFor(x, key) }; }).filter(function (r) { return r.text; });
      $('cmp-count').textContent = rows.length + (rows.length === 1 ? ' response' : ' responses');
      status.textContent = rows.length ? '' : 'No responses for the selected filters.';
      var frag = document.createDocumentFragment();
      rows.forEach(function (r) { frag.appendChild(buildCard(r.x, key, r.text)); });
      grid.appendChild(frag);
      refreshCards();
    }).catch(function (e) { if (token === renderToken) status.textContent = 'Could not open those answers just now. Please try again.'; console.error(e); });
  }

  /* ===================== annotations on the answer cards ===================== */
  var NKEY = 'aw-notes:v1:compare';
  var items = [];                 /* {id, file, q, block, start, end, text, note} */
  var editing = null, tool = null, printing = false;
  function nload() { try { return JSON.parse(localStorage.getItem(NKEY) || '[]'); } catch (e) { return []; } }
  function nsave() { try { localStorage.setItem(NKEY, JSON.stringify(items)); } catch (e) { /* private mode */ } }
  function uid() { return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function byId(id) { for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i]; return null; }
  function itemsFor(file, q) { return items.filter(function (it) { return it.file === file && it.q === q; }); }
  function grid() { return $('cmp-grid'); }

  function wrapRange(block, start, end, id) {
    var walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null), pos = 0, n, todo = [];
    while ((n = walker.nextNode())) {
      var len = n.nodeValue.length, s = Math.max(start, pos), e = Math.min(end, pos + len);
      if (s < e) todo.push([n, s - pos, e - pos]);
      pos += len; if (pos >= end) break;
    }
    todo.forEach(function (t) {
      var r = document.createRange(); r.setStart(t[0], t[1]); r.setEnd(t[0], t[2]);
      var m = document.createElement('mark'); m.className = 'aw-hl'; m.setAttribute('data-id', id); r.surroundContents(m);
    });
  }
  /* put marks (and, if asked, note slips) onto one card */
  function markCard(card, withNotes) {
    var file = card.getAttribute('data-file'), q = card.getAttribute('data-q'), ps = card.querySelectorAll('p');
    card.querySelectorAll('.aw-note').forEach(function (n) { n.remove(); });
    card.querySelectorAll('mark.aw-hl').forEach(function (m) { var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); });
    card.normalize();
    var mine = itemsFor(file, q).sort(function (a, b) { return a.block - b.block || a.start - b.start; });
    mine.forEach(function (it) {
      var b = ps[it.block]; if (!b) return;
      var txt = b.textContent;
      if (txt.slice(it.start, it.end) !== it.text) { var at = txt.indexOf(it.text); if (at < 0) return; it.start = at; it.end = at + it.text.length; }
      wrapRange(b, it.start, it.end, it.id);
    });
    if (mine.length) card.setAttribute('data-marked', '1'); else card.removeAttribute('data-marked');
    if (withNotes) mine.forEach(function (it) {
      if (!(it.note || editing === it.id)) return;
      var b = ps[it.block]; if (!b) return;
      var el = buildNote(it); b.insertAdjacentElement('afterend', el);
    });
  }
  function refreshCards() { grid().querySelectorAll('.aw-ccard').forEach(function (c) { markCard(c, true); }); updateCount(); }

  function buildNote(it) {
    var el = document.createElement('div'); el.className = 'aw-note aw-inline'; el.setAttribute('data-for', it.id);
    el.innerHTML = '<i></i><b>MY NOTE</b>';
    if (editing === it.id) {
      var ta = document.createElement('textarea'); ta.className = 'aw-note-edit'; ta.value = it.note || ''; ta.setAttribute('aria-label', 'Your note');
      el.appendChild(ta);
      var hint = document.createElement('div'); hint.className = 'aw-note-hint'; hint.textContent = 'Click away to save'; el.appendChild(hint);
      var done = false;
      var fit = function () { ta.style.height = 'auto'; ta.style.height = Math.max(64, ta.scrollHeight + 2) + 'px'; };
      function finish(saveIt) { if (done) return; done = true; editing = null; if (saveIt) { it.note = ta.value.trim(); nsave(); } refreshCards(); }
      ta.addEventListener('input', function () { it.note = ta.value; nsave(); fit(); updateCount(); });
      ta.addEventListener('blur', function () { finish(true); });
      ta.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { e.preventDefault(); finish(false); }
        else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); finish(true); }
      });
      setTimeout(function () { ta.focus(); fit(); }, 0);
    } else {
      var t = document.createElement('div'); t.className = 'aw-note-text'; t.textContent = it.note;
      t.addEventListener('click', function () { editing = it.id; refreshCards(); });
      el.appendChild(t);
      var x = document.createElement('button'); x.type = 'button'; x.className = 'aw-note-x'; x.textContent = '\u00d7'; x.title = 'Delete this note'; x.setAttribute('aria-label', 'Delete this note');
      x.addEventListener('click', function () { if (!window.confirm('Delete this note? (The yellow highlight stays.)')) return; it.note = ''; nsave(); refreshCards(); });
      el.appendChild(x);
    }
    return el;
  }

  /* ----- selecting ----- */
  function blockOf(node) { var el = node && (node.nodeType === 1 ? node : node.parentNode); var p = el && el.closest ? el.closest('.aw-ccard p') : null; return p && grid().contains(p) ? p : null; }
  function offsetIn(block, container, offset) { var r = document.createRange(); r.setStart(block, 0); r.setEnd(container, offset); return r.cloneContents().textContent.length; }
  function currentSelection() {
    var s = window.getSelection(); if (!s || s.rangeCount === 0 || s.isCollapsed) return null;
    var r = s.getRangeAt(0), a = blockOf(r.startContainer); if (!a) return null;
    var b = blockOf(r.endContainer);
    var start = offsetIn(a, r.startContainer, r.startOffset), end = (b === a) ? offsetIn(a, r.endContainer, r.endOffset) : a.textContent.length, txt = a.textContent;
    while (start < end && /\s/.test(txt.charAt(start))) start++;
    while (end > start && /\s/.test(txt.charAt(end - 1))) end--;
    if (end <= start) return null;
    var card = a.closest('.aw-ccard');
    return { card: card, file: card.getAttribute('data-file'), q: card.getAttribute('data-q'), block: Array.prototype.indexOf.call(card.querySelectorAll('p'), a), start: start, end: end, rect: r.getBoundingClientRect(), txt: txt };
  }
  function addHighlight(sel, wantNote) {
    var start = sel.start, end = sel.end, notes = [];
    items = items.filter(function (it) {
      if (it.file === sel.file && it.q === sel.q && it.block === sel.block && it.start < end && it.end > start) { start = Math.min(start, it.start); end = Math.max(end, it.end); if (it.note) notes.push(it.note); return false; }
      return true;
    });
    var it = { id: uid(), file: sel.file, q: sel.q, block: sel.block, start: start, end: end, text: sel.txt.slice(start, end), note: notes.join('\n') };
    items.push(it); nsave(); if (wantNote) editing = it.id; refreshCards();
  }
  function removeHighlight(id) {
    var it = byId(id); if (!it) return;
    if (it.note && !window.confirm('Remove this highlight and its note?')) return;
    items = items.filter(function (x) { return x.id !== id; }); nsave(); refreshCards();
  }
  function hideTool() { if (tool) { tool.remove(); tool = null; } }
  function showTool(rect, buttons) {
    hideTool(); tool = document.createElement('div'); tool.className = 'aw-seltool'; tool.setAttribute('role', 'toolbar');
    buttons.forEach(function (b) {
      var el = document.createElement('button'); el.type = 'button'; el.textContent = b[0];
      el.addEventListener('mousedown', function (e) { e.preventDefault(); });
      el.addEventListener('click', function (e) { e.preventDefault(); b[1](); hideTool(); });
      tool.appendChild(el);
    });
    document.body.appendChild(tool);
    var w = tool.offsetWidth, left = rect.left + rect.width / 2 - w / 2 + window.pageXOffset;
    left = Math.max(8, Math.min(left, document.documentElement.clientWidth - w - 8));
    tool.style.left = left + 'px'; tool.style.top = (rect.top + window.pageYOffset - 46) + 'px';
  }
  function onSelect() {
    var sel = currentSelection(); if (!sel) return;
    showTool(sel.rect, [
      ['Highlight', function () { addHighlight(sel, false); window.getSelection().removeAllRanges(); }],
      ['Add note', function () { addHighlight(sel, true); window.getSelection().removeAllRanges(); }]
    ]);
  }
  document.addEventListener('mouseup', function (e) { if (e.target.closest && e.target.closest('.aw-seltool')) return; setTimeout(onSelect, 10); });
  var selTimer = null;
  document.addEventListener('selectionchange', function () { clearTimeout(selTimer); selTimer = setTimeout(function () { var s = window.getSelection(); if (s && !s.isCollapsed && !tool) onSelect(); }, 450); });
  document.addEventListener('keyup', function (e) { if (e.shiftKey) setTimeout(onSelect, 10); });
  document.addEventListener('touchend', function () { setTimeout(onSelect, 350); });
  document.addEventListener('mousedown', function (e) { if (tool && !(e.target.closest && e.target.closest('.aw-seltool'))) hideTool(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideTool(); });
  document.addEventListener('click', function (e) {
    var m = e.target.closest && e.target.closest('mark.aw-hl'); if (!m || !grid().contains(m)) return;
    var s = window.getSelection(); if (s && !s.isCollapsed) return;
    var id = m.getAttribute('data-id'), it = byId(id); if (!it) return;
    showTool(m.getBoundingClientRect(), [
      [it.note ? 'Edit note' : 'Add note', function () { editing = id; refreshCards(); }],
      ['Remove highlight', function () { removeHighlight(id); }]
    ]);
  });

  /* ----- count + export ----- */
  function updateCount() {
    var c = $('cmp-ncount'); if (!c) return;
    var n = items.filter(function (i) { return i.note; }).length;
    c.textContent = items.length ? (items.length + (items.length === 1 ? ' highlight' : ' highlights') + ' \u00b7 ' + n + (n === 1 ? ' note' : ' notes') + ' (all questions)') : '';
  }
  function questionTitle(q) {
    if (q.indexOf('curse-') === 0) { var c = CURSE.filter(function (k) { return k[0] === q; })[0]; return 'LLM Fairytale Curse Check \u2014 ' + c[2]; }
    return 'Q' + (parseInt(q, 10) + 1) + ': ' + qText[parseInt(q, 10)];
  }
  var SAVED_CSS = 'body{margin:0;background:#efe6cf;color:#2a2013;font:18px/1.6 "EB Garamond",Georgia,serif}.page{max-width:900px;margin:0 auto;padding:36px 24px 70px;background:#f8f1de;min-height:100vh;box-shadow:0 0 30px rgba(60,40,15,.25)}' +
    'h1{font:600 32px "EB Garamond",serif;color:#1f2f5c;margin:0}.sub{color:#5a4a34;margin:2px 0 18px}h2{font:600 24px/1.3 "EB Garamond",serif;color:#1f2f5c;margin:36px 0 10px;border-top:1px solid rgba(110,85,50,.3);padding-top:16px}' +
    '.aw-ccard{border-top:6px solid #8a7347;background:#fffdf4;padding:16px 22px 18px;margin:0 0 20px;box-shadow:0 2px 6px rgba(60,40,15,.25)}.aw-cc-anthropic{border-top-color:#3d68a8}.aw-cc-openai{border-top-color:#2f6b45}.aw-cc-google{border-top-color:#a4472f}.aw-cc-xai{border-top-color:#6e4585}.aw-cc-meta{border-top-color:#2a8188}.aw-cc-alibaba{border-top-color:#5e6f88}.aw-cc-deepseek,.aw-cc-moonshot{border-top-color:#8a2f4f}' +
    '.aw-ccard-model{font:600 16px "EB Garamond",serif;letter-spacing:.1em;text-transform:uppercase;color:#1f2f5c}.aw-ccard-meta{font:500 13px "EB Garamond",serif;letter-spacing:.1em;text-transform:uppercase;color:#8c3b2e;margin-bottom:6px}.aw-ccard p{font:400 16px/1.7 Literata,Georgia,serif;margin:8px 0}' +
    'mark.aw-hl{background:linear-gradient(transparent 6%,rgba(236,196,84,.55) 6%,rgba(236,196,84,.55) 94%,transparent 94%);border-radius:3px 6px 4px 7px;padding:0 2px;margin:0 -2px;-webkit-box-decoration-break:clone;box-decoration-break:clone;color:inherit}' +
    '.aw-note{position:relative;margin:12px 0 6px;max-width:420px;padding:14px 12px 10px;transform:rotate(-.6deg);background:#fffef7;border:1px solid rgba(110,85,50,.34);box-shadow:0 2px 4px rgba(60,40,15,.28);color:#1f2f5c}.aw-note i{position:absolute;left:50%;top:-9px;width:46px;height:17px;margin-left:-23px;background:rgba(228,208,154,.7);transform:rotate(-3deg)}.aw-note b{display:block;font:600 11px "EB Garamond",serif;letter-spacing:.16em;color:#8c3b2e;margin-bottom:3px}.aw-note-text{font:600 20px/1.15 Caveat,"Segoe Script",cursive;white-space:pre-wrap;overflow-wrap:anywhere}.foot{margin-top:40px;color:#7a6a52;font-size:15px}' +
    '@media print{body{background:#fff}.page{box-shadow:none;padding:0}mark.aw-hl,.aw-note{-webkit-print-color-adjust:exact;print-color-adjust:exact}.aw-ccard{box-shadow:none;border:1px solid #ccc;break-inside:avoid}}';
  function exportHtml(download) {
    var groups = {}, order = [];
    items.forEach(function (it) { if (!groups[it.q]) { groups[it.q] = {}; order.push(it.q); } groups[it.q][it.file] = true; });
    order.sort(function (a, b) { var A = isNaN(a) ? 1000 : +a, B = isNaN(b) ? 1000 : +b; return A - B; });
    return Promise.all(order.map(function (q) { return ensureKey(q, Object.keys(groups[q]).map(function (f) { return BYFILE[f]; }).filter(Boolean)); })).then(function () {
      var body = '';
      order.forEach(function (q) {
        body += '<h2>' + esc(questionTitle(q)) + '</h2>';
        ROWS.forEach(function (x) {
          if (!groups[q][x.file]) return;
          var card = buildCard(x, q, answerFor(x, q)); var wrap = document.createElement('div'); wrap.appendChild(card);
          document.body.appendChild(wrap); wrap.style.display = 'none'; markCard(card, true); wrap.remove();
          card.querySelectorAll('.aw-note-x, .aw-note-hint').forEach(function (n) { n.remove(); });
          body += card.outerHTML;
        });
      });
      if (!body) body = '<p>No highlights or notes yet.</p>';
      var html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>My Compare notes</title>' +
        '<link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,600&family=Caveat:wght@600&family=Literata:wght@400;500&display=swap" rel="stylesheet"><style>' + SAVED_CSS + '</style></head><body><div class="page"><h1>My Compare notes</h1><p class="sub">Model Welfare Interview Archive \u00b7 aimodelwelfare.org \u00b7 saved ' + new Date().toLocaleDateString() + '</p>' + body +
        '<p class="foot">Highlights and notes are the reader\u2019s own. Source: https://aimodelwelfare.org</p></div></body></html>';
      if (download !== false) {
        var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' })); a.download = 'compare-my-notes.html';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }
      return html;
    });
  }
  var pdfBtn = $('cmp-pdf'), htmlBtn = $('cmp-html');
  if (pdfBtn) pdfBtn.addEventListener('click', function () { window.print(); });
  if (htmlBtn) htmlBtn.addEventListener('click', function () { exportHtml(true); });
  window.addEventListener('beforeprint', function () { document.body.classList.add('aw-printing'); });
  window.addEventListener('afterprint', function () { document.body.classList.remove('aw-printing'); });
  window.__awCompare = { items: function () { return items; }, exportHtml: function () { return exportHtml(false); } };
  items = nload();


  selQ.addEventListener('change', render);
  selC.addEventListener('change', function () { fillModels(selC.value, 'all'); render(); });
  selM.addEventListener('change', function () {
    if (selM.value !== 'all' && selC.value === 'all') { var c = companyOfModel(selM.value); if (c) { selC.value = c; fillModels(c, selM.value); } }
    render();
  });

  /* start: nothing is downloaded except the small question list (compare.txt, ~3 KB) */
  fillCompanies(); fillModels('all');
  selC.disabled = selM.disabled = false;
  fetch('../compare.txt').then(function (r) { return r.text(); }).then(function (t) {
    var list = [], re = /^Q(\d+): (.+)$/gm, m;
    while ((m = re.exec(t))) list.push({ i: parseInt(m[1], 10) - 1, text: m[2].trim() });
    fillQuestions(list); selQ.disabled = false; status.textContent = 'Select a question above to see how each interviewed model responded.';
  }).catch(function () { status.textContent = 'Could not load the question list. Please refresh.'; });

})();
