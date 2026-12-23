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

const CLIENTS = [
  { name: 'Cursor', route: '/v1/chat/completions', category: 'IDE' },
  { name: 'Claude Code', route: '/v1/messages', category: 'Agent CLI' },
  { name: 'Cherry Studio', route: '/v1/chat/completions', category: 'Desktop' },
  { name: 'OpenAI SDK', route: '/v1/responses', category: 'Python / TS' },
  { name: 'Anthropic SDK', route: '/v1/messages', category: 'Python / TS' },
  { name: 'Vercel AI SDK', route: '/v1/chat/completions', category: 'Web Stack' },
  { name: 'LangChain', route: '/v1/chat/completions', category: 'Orchestration' },
  { name: 'CC Switch', route: '/v1/messages', category: 'Profile Switcher' },
]

export function EcosystemSection() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    void navigator.clipboard?.writeText('https://ai.jiptbj.com/v1')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section className='border-border bg-background border-b px-6 py-24 md:px-10 md:py-32'>
      <div className='mx-auto max-w-[1440px]'>
        <AnimateInView className='flex flex-col justify-between gap-6 md:flex-row md:items-end'>
          <div className='max-w-xl'>
            <h2 className='text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.03em]'>
              {t('Works with the tools you already run.')}
            </h2>
          </div>
          <button
            type='button'
            onClick={handleCopy}
            className='border-border bg-card hover:border-foreground/50 inline-flex items-center gap-2 rounded-[2px] border px-4 py-2.5 font-mono text-xs transition-colors'
          >
            <span>https://ai.jiptbj.com/v1</span>
            {copied ? (
              <Check className='size-3.5' />
            ) : (
              <Copy className='text-muted-foreground size-3.5' />
            )}
          </button>
        </AnimateInView>

        <div className='border-border bg-border mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[3px] border sm:grid-cols-2 lg:grid-cols-4'>
          {CLIENTS.map((client) => (
            <div
              key={client.name}
              className='bg-card hover:bg-muted/60 flex flex-col justify-between p-6 transition-colors'
            >
              <div className='flex items-baseline justify-between gap-2'>
                <span className='text-base font-semibold tracking-tight'>
                  {client.name}
                </span>
                <span className='text-muted-foreground text-[11px]'>
                  {client.category}
                </span>
              </div>
              <code className='text-muted-foreground mt-6 block font-mono text-xs'>
                {client.route}
              </code>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
