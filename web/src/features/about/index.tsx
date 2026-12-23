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
import { useQuery } from '@tanstack/react-query'
import { ShieldCheck, Zap, Layers } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PublicLayout } from '@/components/layout'
import { RichContent } from '@/components/rich-content'
import { Skeleton } from '@/components/ui/skeleton'
import { isHttpUrl, isLikelyHtml } from '@/lib/content-format'
import { requireServerSuccess } from '@/lib/server-error-message'

import { getAboutContent } from './api'

function EmptyAboutState() {
  const { t } = useTranslation()
  const pillars = [
    {
      icon: <Zap className='text-primary size-5' strokeWidth={1.75} />,
      title: t('High-Throughput Routing'),
      desc: t(
        'Unified low-latency gateway supporting OpenAI, Claude, Gemini, DeepSeek, and compatible protocols with zero-buffer SSE streaming.'
      ),
    },
    {
      icon: <ShieldCheck className='text-primary size-5' strokeWidth={1.75} />,
      title: t('Hardened Security'),
      desc: t(
        'Built with SSRF defenses, atomic quota accounting, strict proxy trust policies, Argon2id password hashing, and 2FA support.'
      ),
    },
    {
      icon: <Layers className='text-primary size-5' strokeWidth={1.75} />,
      title: t('Full Observability'),
      desc: t(
        'Real-time latency, token usage, and per-key governance designed for demanding engineering teams.'
      ),
    },
  ]

  return (
    <div className='mx-auto flex min-h-[60vh] max-w-4xl flex-col justify-center px-6 py-20'>
      <div className='mb-10 flex items-center gap-4'>
        <img
          src='/logo.png'
          alt={t('Hardcore AI')}
          className='border-border size-14 rounded-lg border object-cover'
        />
        <div>
          <p className='text-primary font-mono text-[11px] font-semibold tracking-[0.18em] uppercase'>
            {t('About')}
          </p>
          <h1 className='text-3xl font-bold tracking-tight md:text-4xl'>
            {t('Hardcore AI')}
          </h1>
        </div>
      </div>
      <p className='text-muted-foreground mb-10 max-w-2xl text-base leading-relaxed'>
        {t(
          'Hardcore AI is a production-grade unified LLM API gateway built for speed, reliability, and strict operational control.'
        )}
      </p>
      <div className='grid gap-5 md:grid-cols-3'>
        {pillars.map((pillar) => (
          <div
            key={pillar.title}
            className='border-border bg-card rounded-lg border p-6'
          >
            <div className='border-border bg-muted/50 mb-4 flex size-10 items-center justify-center rounded-md border'>
              {pillar.icon}
            </div>
            <h2 className='mb-2 text-sm font-semibold'>{pillar.title}</h2>
            <p className='text-muted-foreground text-xs leading-relaxed'>
              {pillar.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function About() {
  const { t } = useTranslation()
  const { data, isLoading } = useQuery({
    queryKey: ['about-content'],
    queryFn: async () => requireServerSuccess(await getAboutContent()),
  })

  const rawContent = data?.data?.trim() ?? ''
  const hasContent = rawContent.length > 0
  const isUrl = hasContent && isHttpUrl(rawContent)
  const contentIsHtml = hasContent && isLikelyHtml(rawContent)

  if (isLoading) {
    return (
      <PublicLayout>
        <div className='mx-auto flex max-w-4xl flex-col gap-4 py-12'>
          <Skeleton className='h-8 w-[45%]' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-[90%]' />
          <Skeleton className='h-4 w-[80%]' />
        </div>
      </PublicLayout>
    )
  }

  if (!hasContent) {
    return (
      <PublicLayout>
        <EmptyAboutState />
      </PublicLayout>
    )
  }

  if (isUrl) {
    return (
      <PublicLayout showMainContainer={false}>
        <iframe
          src={rawContent}
          className='h-[calc(100vh-3.5rem)] w-full border-0'
          title={t('About')}
          sandbox='allow-forms allow-popups allow-popups-to-escape-sandbox allow-scripts'
        />
      </PublicLayout>
    )
  }

  if (contentIsHtml) {
    return (
      <PublicLayout showMainContainer={false}>
        <RichContent
          mode='html'
          htmlVariant='isolated'
          content={rawContent}
          className='prose-neutral dark:prose-invert max-w-none'
        />
      </PublicLayout>
    )
  }

  return (
    <PublicLayout>
      <div className='mx-auto max-w-6xl px-4 py-8'>
        <RichContent
          mode='markdown'
          content={rawContent}
          className='prose-neutral dark:prose-invert max-w-none'
        />
      </div>
    </PublicLayout>
  )
}
