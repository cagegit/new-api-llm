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
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useStatus } from '@/hooks/use-status'

interface HeroProps {
  className?: string
  isAuthenticated?: boolean
}

export function Hero(props: HeroProps) {
  const { t } = useTranslation()
  const { status } = useStatus()
  const configuredDocsUrl =
    typeof status?.docs_link === 'string' ? status.docs_link.trim() : ''

  const telemetry = [
    { value: '50+', label: t('Upstream Providers') },
    { value: '100+', label: t('Flagship Models') },
    { value: '<15ms', label: t('Gateway Overhead') },
    { value: 'SSE', label: t('Zero-Buffer Stream') },
  ]

  return (
    <section className='relative flex min-h-[96svh] flex-col justify-between overflow-hidden bg-black text-white'>
      <img
        src='/visuals/hero-monolith.jpg'
        alt=''
        aria-hidden='true'
        fetchPriority='high'
        className='pointer-events-none absolute inset-0 size-full object-cover object-[72%_center] md:object-right'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/15'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black via-black/75 to-transparent'
      />

      <div className='relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 pt-28 pb-16 md:px-10 md:pt-36'>
        <div className='max-w-3xl'>
          <h1 className='text-[clamp(2.85rem,7vw,5.6rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-white'>
            {t('Inference without limits.')}
          </h1>
          <p className='mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg'>
            {t(
              'One hardened endpoint for OpenAI, Claude, Gemini, and DeepSeek—engineered for zero-buffer streaming and production scale.'
            )}
          </p>

          <div className='mt-10 flex flex-wrap items-center gap-4'>
            {props.isAuthenticated ? (
              <Button
                className='group h-12 rounded-[2px] bg-white px-7 text-xs font-semibold tracking-[0.16em] text-black uppercase hover:bg-white/85'
                render={<Link to='/dashboard' />}
              >
                {t('Open Console')}
                <ArrowRight className='ml-2 size-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
              </Button>
            ) : (
              <Button
                className='group h-12 rounded-[2px] bg-white px-7 text-xs font-semibold tracking-[0.16em] text-black uppercase hover:bg-white/85'
                render={<Link to='/sign-up' />}
              >
                {t('Start Building')}
                <ArrowRight className='ml-2 size-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
              </Button>
            )}
            <Button
              variant='outline'
              className='h-12 rounded-[2px] border-white/30 bg-transparent px-7 text-xs font-semibold tracking-[0.16em] text-white uppercase hover:border-white hover:bg-white/10 hover:text-white'
              render={<Link to='/pricing' />}
            >
              {t('View Pricing')}
            </Button>
            {configuredDocsUrl ? (
              <Button
                variant='outline'
                className='h-12 rounded-[2px] border-white/20 bg-transparent px-6 text-xs font-semibold tracking-[0.16em] text-white/80 uppercase hover:border-white/60 hover:bg-white/5 hover:text-white'
                render={
                  configuredDocsUrl.startsWith('http') ? (
                    <a
                      href={configuredDocsUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                    />
                  ) : (
                    <Link to={configuredDocsUrl} />
                  )
                }
              >
                {t('Docs')}
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      <div className='relative z-10 border-t border-white/12 bg-black/60 backdrop-blur-xs'>
        <div className='mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-white/10 md:grid-cols-4'>
          {telemetry.map((item) => (
            <div
              key={item.label}
              className='flex flex-col gap-1 px-6 py-5 md:px-10 md:py-6'
            >
              <span className='text-xl font-semibold tracking-tight text-white tabular-nums md:text-2xl'>
                {item.value}
              </span>
              <span className='text-xs text-white/55'>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
