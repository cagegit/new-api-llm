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

interface HeroProps {
  className?: string
  isAuthenticated?: boolean
}

export function Hero(props: HeroProps) {
  const { t } = useTranslation()

  const telemetry = [
    { value: '50+', label: t('Upstream Providers') },
    { value: '100+', label: t('Flagship Models') },
    { value: '<15ms', label: t('Gateway Overhead') },
    { value: 'SSE', label: t('Zero-Buffer Stream') },
  ]

  return (
    <section className='bg-background text-foreground relative flex min-h-[96svh] flex-col justify-between overflow-hidden dark:bg-black dark:text-white'>
      {/* Dark mode: pitch-black aerospace monolith backdrop */}
      <div aria-hidden='true' className='pointer-events-none hidden dark:block'>
        <picture>
          <source
            type='image/webp'
            media='(max-width: 767px)'
            srcSet='/visuals/hero-monolith-mobile.webp'
          />
          <source type='image/webp' srcSet='/visuals/hero-monolith.webp' />
          <img
            src='/visuals/hero-monolith.jpg'
            alt=''
            aria-hidden='true'
            width={1600}
            height={900}
            fetchPriority='high'
            decoding='async'
            className='pointer-events-none absolute inset-0 size-full object-cover object-[72%_center] md:object-right'
          />
        </picture>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/15'
        />
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black via-black/75 to-transparent'
        />
      </div>

      {/* Light mode: titanium clean-room architectural grid + orbital arcs */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 block overflow-hidden dark:hidden'
      >
        <div className='absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.045)_1px,transparent_1px)] bg-[size:64px_64px]' />
        <div
          className='absolute inset-0'
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 82% 40%, oklch(0.92 0 0 / 0.85) 0%, transparent 72%)',
          }}
        />
        <svg
          viewBox='0 0 800 800'
          fill='none'
          className='text-foreground/[0.08] absolute -top-24 -right-40 size-[760px] md:-right-16 md:size-[860px]'
        >
          <circle cx='480' cy='400' r='220' stroke='currentColor' strokeWidth='1' />
          <circle cx='480' cy='400' r='310' stroke='currentColor' strokeWidth='1' strokeDasharray='4 8' />
          <circle cx='480' cy='400' r='400' stroke='currentColor' strokeWidth='1' />
          <line x1='80' y1='400' x2='780' y2='400' stroke='currentColor' strokeWidth='1' />
          <line x1='480' y1='0' x2='480' y2='800' stroke='currentColor' strokeWidth='1' />
        </svg>
        <div className='from-background absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t to-transparent' />
      </div>

      <div className='relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 pt-28 pb-16 md:px-10 md:pt-36'>
        <div className='max-w-3xl'>
          <h1 className='text-foreground text-[clamp(2.85rem,7vw,5.6rem)] leading-[0.98] font-semibold tracking-[-0.04em] dark:text-white'>
            {t('Inference without limits.')}
          </h1>
          <p className='text-muted-foreground mt-6 max-w-xl text-base leading-relaxed md:text-lg dark:text-white/70'>
            {t(
              'One hardened endpoint for OpenAI, Claude, Gemini, and DeepSeek—engineered for zero-buffer streaming and production scale.'
            )}
          </p>

          <div className='mt-10 flex flex-wrap items-center gap-4'>
            {props.isAuthenticated ? (
              <Button
                className='group h-12 rounded-[2px] px-7 text-xs font-semibold tracking-[0.16em] uppercase'
                render={<Link to='/dashboard' />}
              >
                {t('Open Console')}
                <ArrowRight className='ml-2 size-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
              </Button>
            ) : (
              <Button
                className='group h-12 rounded-[2px] px-7 text-xs font-semibold tracking-[0.16em] uppercase'
                render={<Link to='/sign-up' />}
              >
                {t('Start Building')}
                <ArrowRight className='ml-2 size-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
              </Button>
            )}
            <Button
              variant='outline'
              className='border-foreground/25 text-foreground hover:border-foreground hover:bg-foreground/5 hover:text-foreground h-12 rounded-[2px] bg-transparent px-7 text-xs font-semibold tracking-[0.16em] uppercase dark:border-white/30 dark:text-white dark:hover:border-white dark:hover:bg-white/10 dark:hover:text-white'
              render={<Link to='/pricing' />}
            >
              {t('View Pricing')}
            </Button>
          </div>
        </div>
      </div>

      <div className='border-border bg-card/85 relative z-10 border-t backdrop-blur-xs dark:border-white/12 dark:bg-black/60'>
        <div className='divide-border mx-auto grid max-w-[1440px] grid-cols-2 divide-x md:grid-cols-4 dark:divide-white/10'>
          {telemetry.map((item) => (
            <div
              key={item.label}
              className='flex flex-col gap-1 px-6 py-5 md:px-10 md:py-6'
            >
              <span className='text-foreground text-xl font-semibold tracking-tight tabular-nums md:text-2xl dark:text-white'>
                {item.value}
              </span>
              <span className='text-muted-foreground text-xs dark:text-white/55'>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
