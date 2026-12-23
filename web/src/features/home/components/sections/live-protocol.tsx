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
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'
import { cn } from '@/lib/utils'

import { HeroTerminalDemo } from '../hero-terminal-demo'

const BASE_URL = 'https://ai.jiptbj.com/v1'

interface SnippetSpec {
  id: string
  label: string
  code: string
}

const SNIPPETS: SnippetSpec[] = [
  {
    id: 'curl',
    label: 'cURL',
    code: `curl ${BASE_URL}/chat/completions \\
  -H "Authorization: Bearer sk-your-key" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"claude-sonnet-4","messages":[{"role":"user","content":"Ping"}]}'`,
  },
  {
    id: 'python',
    label: 'Python',
    code: `from openai import OpenAI

client = OpenAI(base_url="${BASE_URL}", api_key="sk-your-key")
resp = client.chat.completions.create(
    model="gpt-5",
    messages=[{"role": "user", "content": "Status report"}],
)`,
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    code: `import OpenAI from 'openai'

const client = new OpenAI({
  baseURL: '${BASE_URL}',
  apiKey: process.env.HARDCORE_API_KEY,
})
const res = await client.responses.create({ model: 'o3', input: 'Summarize' })`,
  },
  {
    id: 'claude',
    label: 'Claude Code',
    code: `export ANTHROPIC_BASE_URL="https://ai.jiptbj.com"
export ANTHROPIC_AUTH_TOKEN="sk-your-key"
claude`,
  },
  {
    id: 'cursor',
    label: 'Cursor',
    code: `OpenAI Base URL:  ${BASE_URL}
API Key:          sk-your-key
Model Override:   claude-sonnet-4 / gpt-5 / deepseek-r1`,
  },
]

export function LiveProtocolSection() {
  const { t } = useTranslation()
  const [selectedId, setSelectedId] = useState(SNIPPETS[0].id)
  const [copiedKey, setCopiedKey] = useState<'url' | 'code' | null>(null)

  const current = SNIPPETS.find((s) => s.id === selectedId) ?? SNIPPETS[0]

  const copyText = (text: string, kind: 'url' | 'code') => {
    void navigator.clipboard?.writeText(text)
    setCopiedKey(kind)
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === kind ? null : prev))
    }, 1800)
  }

  return (
    <section className='border-border bg-background relative border-b px-6 py-24 md:px-10 md:py-32'>
      <div className='mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12'>
        <AnimateInView className='lg:col-span-5' animation='fade-up'>
          <h2 className='text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.03em]'>
            {t('One key. Native SDKs.')}
          </h2>
          <p className='text-muted-foreground mt-4 max-w-md text-[15px] leading-relaxed'>
            {t(
              'Swap a single base URL in your existing SDK or coding agent. Request payloads and streaming frames stay untouched.'
            )}
          </p>

          <div className='border-border bg-card mt-8 flex items-center justify-between gap-3 rounded-[3px] border px-4 py-3'>
            <code className='text-foreground truncate font-mono text-xs md:text-[13px]'>
              {BASE_URL}
            </code>
            <button
              type='button'
              onClick={() => copyText(BASE_URL, 'url')}
              className='text-muted-foreground hover:text-foreground inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors'
            >
              {copiedKey === 'url' ? (
                <>
                  <Check className='size-3.5' />
                  <span>{t('Copied')}</span>
                </>
              ) : (
                <>
                  <Copy className='size-3.5' />
                  <span>{t('Copy')}</span>
                </>
              )}
            </button>
          </div>

          <div className='mt-7'>
            <div className='border-border flex flex-wrap gap-1 border-b pb-px'>
              {SNIPPETS.map((snippet) => {
                const active = snippet.id === selectedId
                return (
                  <button
                    key={snippet.id}
                    type='button'
                    onClick={() => setSelectedId(snippet.id)}
                    className={cn(
                      '-mb-px border-b-2 px-3 py-2 text-xs font-medium transition-colors',
                      active
                        ? 'border-foreground text-foreground'
                        : 'text-muted-foreground hover:text-foreground border-transparent'
                    )}
                  >
                    {snippet.label}
                  </button>
                )
              })}
            </div>
            <div className='border-border bg-card relative mt-0 overflow-x-auto rounded-b-[3px] border border-t-0 p-4'>
              <button
                type='button'
                onClick={() => copyText(current.code, 'code')}
                aria-label={t('Copy')}
                className='text-muted-foreground hover:text-foreground absolute top-3 right-3 p-1 transition-colors'
              >
                {copiedKey === 'code' ? (
                  <Check className='size-3.5' />
                ) : (
                  <Copy className='size-3.5' />
                )}
              </button>
              <pre className='pr-8 font-mono text-[12px] leading-[1.6] whitespace-pre text-foreground/90'>
                <code>{current.code}</code>
              </pre>
            </div>
          </div>
        </AnimateInView>

        <AnimateInView
          className='w-full lg:col-span-7'
          delay={100}
          animation='fade-up'
        >
          <HeroTerminalDemo className='max-w-none' />
        </AnimateInView>
      </div>
    </section>
  )
}
