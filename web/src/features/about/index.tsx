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
import { useTranslation } from 'react-i18next'

import { PublicLayout } from '@/components/layout'
import { RichContent } from '@/components/rich-content'
import { Skeleton } from '@/components/ui/skeleton'
import { isHttpUrl, isLikelyHtml } from '@/lib/content-format'
import { requireServerSuccess } from '@/lib/server-error-message'

import { getAboutContent } from './api'

function EmptyAboutState() {
  const { t } = useTranslation()
  const specs = [
    {
      label: t('High-Throughput Routing'),
      value: t(
        'Unified low-latency gateway supporting OpenAI, Claude, Gemini, DeepSeek, and compatible protocols with zero-buffer SSE streaming.'
      ),
    },
    {
      label: t('Hardened Security'),
      value: t(
        'Built with SSRF defenses, atomic quota accounting, strict proxy trust policies, Argon2id password hashing, and 2FA support.'
      ),
    },
    {
      label: t('Full Observability'),
      value: t(
        'Real-time latency, token usage, and per-key governance designed for demanding engineering teams.'
      ),
    },
  ]

  return (
    <div className='bg-background mx-auto flex min-h-[75vh] max-w-5xl flex-col justify-center px-6 py-28'>
      <div className='mb-12 flex items-center gap-4'>
        <img
          src='/hardcore-mark.svg'
          alt={t('Hardcore AI')}
          className='border-border size-12 rounded-[2px] border object-cover'
        />
        <h1 className='text-3xl font-bold tracking-[-0.03em] md:text-5xl'>
          {t('Hardcore AI')}
        </h1>
      </div>
      <p className='text-muted-foreground mb-14 max-w-2xl text-lg leading-relaxed'>
        {t(
          'Hardcore AI is a production-grade unified LLM API gateway built for speed, reliability, and strict operational control.'
        )}
      </p>
      <dl className='divide-border border-border divide-y border-y'>
        {specs.map((item) => (
          <div
            key={item.label}
            className='grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:gap-8'
          >
            <dt className='text-foreground text-sm font-semibold tracking-tight md:col-span-4'>
              {item.label}
            </dt>
            <dd className='text-muted-foreground text-sm leading-relaxed md:col-span-8'>
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function About() {
  const { t } = useTranslation()
  const { data, isLoading } = useQuery({
    queryKey: ['about-content'],
    queryFn: async () => requireServerSuccess(await getAboutContent()),
  })

  if (isLoading) {
    return (
      <PublicLayout>
        <div className='mx-auto max-w-4xl space-y-4 p-8'>
          <Skeleton className='h-8 w-48' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-3/4' />
        </div>
      </PublicLayout>
    )
  }

  const content = (data?.data as string | undefined) || ''
  if (!content) {
    return (
      <PublicLayout showMainContainer={false}>
        <EmptyAboutState />
      </PublicLayout>
    )
  }

  if (isHttpUrl(content)) {
    return (
      <PublicLayout showMainContainer={false}>
        <iframe
          src={content}
          title={t('About')}
          className='h-screen w-full border-none'
          sandbox='allow-forms allow-popups allow-popups-to-escape-sandbox allow-scripts'
        />
      </PublicLayout>
    )
  }

  if (isLikelyHtml(content)) {
    return (
      <PublicLayout showMainContainer={false}>
        <RichContent
          mode='html'
          htmlVariant='isolated'
          content={content}
          className='custom-about-content'
        />
      </PublicLayout>
    )
  }

  return (
    <PublicLayout>
      <div className='mx-auto max-w-4xl px-4 py-12'>
        <RichContent mode='markdown' content={content} />
      </div>
    </PublicLayout>
  )
}
