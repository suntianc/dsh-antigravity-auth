import type { TokenUsage } from '@deepseek-ai/dsh-llm'

function count(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : undefined
}

/** Map aggregate provider counts to DSH's disjoint input and inclusive output. */
export function parseTokenUsage(value: unknown): TokenUsage | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return undefined
  const raw = value as Record<string, unknown>
  const prompt = count(raw.promptTokenCount ?? raw.inputTokenCount)
  const candidates = count(raw.candidatesTokenCount ?? raw.outputTokenCount)
  const cached = count(raw.cachedContentTokenCount ?? raw.cacheReadTokens)
  const reasoning = count(raw.thoughtsTokenCount ?? raw.reasoningTokenCount)
  const total = count(raw.totalTokenCount ?? raw.totalTokens)
  if (prompt === undefined && candidates === undefined && cached === undefined && reasoning === undefined) return undefined

  const inputTokens = Math.max(0, (prompt ?? 0) - (cached ?? 0))
  // Some routes already fold thoughts into the candidate count. An exact
  // provider total distinguishes those responses from Gemini's split counts.
  const reasoningIncluded = prompt !== undefined && candidates !== undefined && candidates >= (reasoning ?? 0)
    && total === prompt + (count(raw.toolUsePromptTokenCount) ?? 0) + candidates
  const outputTokens = (candidates ?? 0) + (reasoningIncluded ? 0 : reasoning ?? 0)
  if (!Number.isSafeInteger(outputTokens)) return undefined

  return {
    inputTokens,
    outputTokens,
    ...(cached === undefined ? {} : { cacheReadTokens: cached }),
    ...(reasoning === undefined ? {} : { reasoningTokens: reasoning }),
    ...(total !== undefined && total >= inputTokens + (cached ?? 0) + outputTokens ? { totalTokens: total } : {}),
  }
}
