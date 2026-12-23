/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'
import { cn } from '@/lib/utils'

type CategoryId = 'reasoning' | 'coding' | 'multimodal' | 'open'

interface ModelRow {
  model: string
  provider: string
  protocol: string
  context: string
}

const CATEGORIES: Record<CategoryId, { label: string; rows: ModelRow[] }> = {
  reasoning: {
    label: 'Frontier Reasoning',
    rows: [
      { model: 'o3 / o4-mini', provider: 'OpenAI', protocol: '/v1/responses', context: '200K' },
      { model: 'claude-opus-4', provider: 'Anthropic', protocol: '/v1/messages', context: '200K' },
      { model: 'gemini-2.5-pro', provider: 'Google', protocol: '/v1beta/models', context: '1M' },
      { model: 'deepseek-r1', provider: 'DeepSeek', protocol: '/v1/chat/completions', context: '128K' },
    ],
  },
  coding: {
    label: 'Code & Agents',
    rows: [
      { model: 'claude-sonnet-4', provider: 'Anthropic', protocol: '/v1/messages', context: '200K' },
      { model: 'gpt-5', provider: 'OpenAI', protocol: '/v1/responses', context: '400K' },
      { model: 'deepseek-v3', provider: 'DeepSeek', protocol: '/v1/chat/completions', context: '128K' },
      { model: 'qwen3-coder-plus', provider: 'Alibaba Cloud', protocol: '/v1/chat/completions', context: '256K' },
    ],
  },
  multimodal: {
    label: 'Multimodal',
    rows: [
      { model: 'gemini-2.5-flash', provider: 'Google', protocol: '/v1beta/models', context: '1M' },
      { model: 'gpt-4o', provider: 'OpenAI', protocol: '/v1/chat/completions', context: '128K' },
      { model: 'claude-sonnet-4', provider: 'Anthropic', protocol: '/v1/messages', context: '200K' },
      { model: 'qwen2.5-vl-max', provider: 'Alibaba Cloud', protocol: '/v1/chat/completions', context: '128K' },
    ],
  },
  open: {
    label: 'Open Weights',
    rows: [
      { model: 'llama-4-maverick', provider: 'Meta', protocol: '/v1/chat/completions', context: '1M' },
      { model: 'deepseek-r1', provider: 'DeepSeek', protocol: '/v1/chat/completions', context: '128K' },
      { model: 'qwen3-235b-a22b', provider: 'Alibaba Cloud', protocol: '/v1/chat/completions', context: '128K' },
      { model: 'glm-4.5', provider: 'Zhipu AI', protocol: '/v1/chat/completions', context: '128K' },
    ],
  },
}

export function ModelFleetSection() {
  const { t } = useTranslation()
  const [category, setCategory] = useState<CategoryId>('reasoning')
  const current = CATEGORIES[category]

  return (
    <section className='border-border bg-background border-b px-6 py-24 md:px-10 md:py-32'>
      <div className='mx-auto max-w-[1440px]'>
        <AnimateInView className='flex flex-col justify-between gap-6 md:flex-row md:items-end'>
          <div className='max-w-xl'>
            <h2 className='text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.03em]'>
              {t('Model Fleet Specification')}
            </h2>
            <p className='text-muted-foreground mt-4 text-[15px] leading-relaxed'>
              {t(
                'Representative flagship families routed through a single API key. Check live availability and pricing in the catalog.'
              )}
            </p>
          </div>
          <Link
            to='/pricing'
            className='text-foreground hover:text-muted-foreground inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors'
          >
            {t('Full Model Catalog')}
            <ArrowRight className='size-3.5' />
          </Link>
        </AnimateInView>

        <div className='border-border mt-12 flex flex-wrap gap-2 border-b'>
          {(Object.keys(CATEGORIES) as CategoryId[]).map((key) => {
            const active = key === category
            return (
              <button
                key={key}
                type='button'
                onClick={() => setCategory(key)}
                className={cn(
                  '-mb-px border-b-2 px-1 py-3 mr-6 text-xs font-semibold tracking-[0.12em] uppercase transition-colors',
                  active
                    ? 'border-foreground text-foreground'
                    : 'text-muted-foreground hover:text-foreground border-transparent'
                )}
              >
                {t(CATEGORIES[key].label)}
              </button>
            )
          })}
        </div>

        <div className='divide-border border-border overflow-x-auto divide-y border-b'>
          {current.rows.map((row) => (
            <div
              key={`${category}-${row.model}`}
              className='grid min-w-[540px] grid-cols-12 items-center gap-4 py-5'
            >
              <span className='col-span-4 text-base font-semibold tracking-tight md:text-lg'>
                {row.model}
              </span>
              <span className='text-muted-foreground col-span-3 text-sm'>
                {row.provider}
              </span>
              <code className='text-muted-foreground col-span-3 font-mono text-xs'>
                {row.protocol}
              </code>
              <span className='col-span-2 text-right font-mono text-sm font-semibold tabular-nums'>
                {row.context}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
