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
import { CherryStudio } from '@lobehub/icons'
import { Link } from '@tanstack/react-router'
import { ArrowRight, BookOpen, Terminal } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useStatus } from '@/hooks/use-status'

import { HeroTerminalDemo } from '../hero-terminal-demo'

interface HeroProps {
  className?: string
  isAuthenticated?: boolean
}

const CLIENT_ECOSYSTEM = [
  { name: 'Cursor', badge: 'CU' },
  { name: 'Claude Code', badge: 'CC' },
  { name: 'OpenAI SDK', badge: 'OA' },
  { name: 'CC Switch', badge: 'CS' },
]

export function Hero(props: HeroProps) {
  const { t } = useTranslation()
  const { status } = useStatus()
  const configuredDocsUrl =
    typeof status?.docs_link === 'string' ? status.docs_link.trim() : ''

  const renderDocsButton = () => {
    if (!configuredDocsUrl) {
      return null
    }
    const isExternal = configuredDocsUrl.startsWith('http')
    if (isExternal) {
      return (
        <Button
          variant='outline'
          className='border-border hover:bg-muted inline-flex h-11 items-center gap-2 rounded-md px-5 text-sm font-medium'
          render={
            <a
              href={configuredDocsUrl}
              target='_blank'
              rel='noopener noreferrer'
            />
          }
        >
          <BookOpen className='size-4' />
          <span>{t('Docs')}</span>
        </Button>
      )
    }
    return (
      <Button
        variant='outline'
        className='border-border hover:bg-muted inline-flex h-11 items-center gap-2 rounded-md px-5 text-sm font-medium'
        render={<Link to={configuredDocsUrl} />}
      >
        <BookOpen className='size-4' />
        <span>{t('Docs')}</span>
      </Button>
    )
  }

  return (
    <section className='border-border/60 relative z-10 overflow-hidden border-b px-6 pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-36 lg:pb-24'>
      {/* Architectural hairline grid backdrop */}
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_25%,transparent_100%)] bg-[size:3.5rem_3.5rem] opacity-40 dark:opacity-25'
      />
      {/* Subtle forged-amber top edge highlight */}
      <div
        aria-hidden
        className='pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(ellipse_55%_100%_at_25%_0%,color-mix(in_oklch,var(--primary)_16%,transparent),transparent_72%)] dark:bg-[radial-gradient(ellipse_55%_100%_at_25%_0%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_72%)]'
      />

      <div className='mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10'>
        {/* Left Column */}
        <div className='flex flex-col items-start text-left lg:col-span-6'>
          <div
            className='landing-animate-fade-up border-border bg-card mb-6 inline-flex items-center gap-2 rounded-md border px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-foreground/80 uppercase opacity-0'
            style={{ animationDelay: '0ms' }}
          >
            <Terminal className='text-primary size-3.5' />
            <span>{t('Production AI Gateway')}</span>
          </div>

          <h1
            className='landing-animate-fade-up text-[clamp(2.35rem,4.6vw,3.6rem)] leading-[1.08] font-bold tracking-[-0.03em] opacity-0'
            style={{ animationDelay: '60ms' }}
          >
            {t('Hardcore AI')}
            <br />
            <span className='text-primary'>
              {t('One Key. Every Frontier Model.')}
            </span>
          </h1>

          <p
            className='landing-animate-fade-up text-muted-foreground mt-5 max-w-lg text-[15px] leading-relaxed opacity-0 md:text-base'
            style={{ animationDelay: '120ms' }}
          >
            {t(
              'Route OpenAI, Claude, Gemini, and DeepSeek through a hardened, low-latency gateway with atomic billing and strict audit controls.'
            )}
          </p>

          <div
            className='landing-animate-fade-up mt-8 flex flex-wrap items-center gap-3 opacity-0'
            style={{ animationDelay: '180ms' }}
          >
            {props.isAuthenticated ? (
              <>
                <Button
                  className='group h-11 rounded-md px-6 text-sm font-semibold'
                  render={<Link to='/dashboard' />}
                >
                  {t('Go to Dashboard')}
                  <ArrowRight className='ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-0.5' />
                </Button>
                <Button
                  variant='outline'
                  className='border-border hover:bg-muted h-11 rounded-md px-5 text-sm font-medium'
                  render={<Link to='/pricing' />}
                >
                  {t('Models & Pricing')}
                </Button>
                {renderDocsButton()}
              </>
            ) : (
              <>
                <Button
                  className='group h-11 rounded-md px-6 text-sm font-semibold'
                  render={<Link to='/sign-up' />}
                >
                  {t('Start Building')}
                  <ArrowRight className='ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-0.5' />
                </Button>
                <Button
                  variant='outline'
                  className='border-border hover:bg-muted h-11 rounded-md px-5 text-sm font-medium'
                  render={<Link to='/pricing' />}
                >
                  {t('Models & Pricing')}
                </Button>
                {renderDocsButton()}
              </>
            )}
          </div>

          {/* Client ecosystem */}
          <div
            className='landing-animate-fade-up border-border/70 mt-10 w-full max-w-lg border-t pt-6 opacity-0'
            style={{ animationDelay: '240ms' }}
          >
            <span className='text-muted-foreground mb-3 block font-mono text-[10px] font-semibold tracking-[0.16em] uppercase'>
              {t('Drop-in Client Compatibility')}
            </span>
            <div className='flex flex-wrap items-center gap-2'>
              <a
                href='https://cherry-ai.com'
                target='_blank'
                rel='noopener noreferrer'
                className='border-border bg-card text-foreground/85 hover:border-foreground/30 hover:text-foreground inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors'
              >
                <CherryStudio.Color size={16} className='shrink-0' />
                <span>Cherry Studio</span>
              </a>
              {CLIENT_ECOSYSTEM.map((item) => (
                <span
                  key={item.name}
                  className='border-border bg-card text-foreground/80 inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium'
                >
                  <span
                    aria-hidden='true'
                    className='bg-muted text-foreground/70 flex size-4 items-center justify-center rounded-[3px] font-mono text-[9px] font-bold'
                  >
                    {item.badge}
                  </span>
                  <span>{item.name}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Hardware-grade Terminal API Demo */}
        <div
          className='landing-animate-fade-up flex w-full justify-center opacity-0 lg:col-span-6'
          style={{ animationDelay: '280ms' }}
        >
          <HeroTerminalDemo className='mt-4 lg:mt-0' />
        </div>
      </div>
    </section>
  )
}
