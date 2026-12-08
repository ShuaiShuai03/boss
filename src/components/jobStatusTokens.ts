import type { JobStatus } from '../composables/useApplying/type'

export interface JobStatusToken {
  soft: string
  color: string
  label: string
  en: string
}

export const jobStatusTokens: Record<JobStatus, JobStatusToken> = {
  pending: {
    soft: 'var(--cr-surf3)',
    color: 'var(--cr-mute-on)',
    label: '待处理',
    en: 'PENDING',
  },
  wait: {
    soft: 'var(--cr-surf3)',
    color: 'var(--cr-mute-on)',
    label: '等待中',
    en: 'WAIT',
  },
  error: {
    soft: 'var(--cr-err-soft)',
    color: 'var(--cr-err-on)',
    label: '失败',
    en: 'ERROR',
  },
  warn: {
    soft: 'var(--cr-warn-soft)',
    color: 'var(--cr-warn-on)',
    label: '已跳过',
    en: 'WARN',
  },
  success: {
    soft: 'var(--cr-ok-soft)',
    color: 'var(--cr-ok-on)',
    label: '成功',
    en: 'SUCCESS',
  },
  running: {
    soft: 'var(--cr-info-soft)',
    color: 'var(--cr-info-on)',
    label: '处理中',
    en: 'RUNNING',
  },
  request: {
    soft: 'var(--cr-info-soft)',
    color: 'var(--cr-info-on)',
    label: '请求中',
    en: 'REQUEST',
  },
  ai: {
    soft: 'var(--cr-ai-soft)',
    color: 'var(--cr-ai-on)',
    label: 'AI 处理中',
    en: 'AI',
  },
}

/** 日志的 state 与岗位状态令牌对齐，避免两处各写一套颜色。 */
export const logStateTokens = {
  info: { ...jobStatusTokens.running, label: '信息', en: 'INFO' },
  success: jobStatusTokens.success,
  warning: jobStatusTokens.warn,
  danger: jobStatusTokens.error,
} as const satisfies Record<string, JobStatusToken>
