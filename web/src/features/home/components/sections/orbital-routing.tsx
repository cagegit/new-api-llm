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
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'
import { cn } from '@/lib/utils'

type ScenarioId = 'nominal' | 'ratelimit' | 'timeout'

interface NodeState {
  id: string
  region: string
  status: string
  load: string
  active: boolean
  degraded?: boolean
}

const SCENARIOS: Record<
  ScenarioId,
  {
    label: string
    summary: string
    latency: string
    dropped: string
    nodes: NodeState[]
  }
> = {
  nominal: {
    label: 'Nominal',
    summary: 'Primary cluster serving full traffic within SLO.',
    latency: '142ms',
    dropped: '0',
    nodes: [
      { id: 'CHANNEL A', region: 'US-EAST', status: 'HEALTHY', load: '70%', active: true },
      { id: 'CHANNEL B', region: 'EU-WEST', status: 'HEALTHY', load: '30%', active: true },
      { id: 'CHANNEL C', region: 'AP-SG', status: 'STANDBY', load: '0%', active: false },
    ],
  },
  ratelimit: {
    label: 'Primary 429',
    summary: 'HTTP 429 detected on Channel A. Traffic shifted automatically.',
    latency: '158ms',
    dropped: '0',
    nodes: [
      { id: 'CHANNEL A', region: 'US-EAST', status: '429 COOLDOWN', load: '0%', active: false, degraded: true },
      { id: 'CHANNEL B', region: 'EU-WEST', status: 'ACTIVE', load: '65%', active: true },
      { id: 'CHANNEL C', region: 'AP-SG', status: 'PROMOTED', load: '35%', active: true },
    ],
  },
  timeout: {
    label: 'Region Timeout',
    summary: 'Channel B tripped health check. Isolated while Reserve absorbs load.',
    latency: '164ms',
    dropped: '0',
    nodes: [
      { id: 'CHANNEL A', region: 'US-EAST', status: 'ACTIVE', load: '55%', active: true },
      { id: 'CHANNEL B', region: 'EU-WEST', status: 'ISOLATED', load: '0%', active: false, degraded: true },
      { id: 'CHANNEL C', region: 'AP-SG', status: 'PROMOTED', load: '45%', active: true },
    ],
  },
}

export function OrbitalRoutingSection() {
  const { t } = useTranslation()
  const [scenarioId, setScenarioId] = useState<ScenarioId>('nominal')
  const scenario = SCENARIOS[scenarioId]

  return (
    <section className='border-border bg-muted/40 text-foreground relative flex min-h-[82vh] items-center overflow-hidden border-b px-6 py-24 md:px-10 md:py-32 dark:border-white/10 dark:bg-black dark:text-white'>
      {/* Dark mode: orbital horizon photograph */}
      <div aria-hidden='true' className='pointer-events-none hidden dark:block'>
        <picture>
          <source type='image/webp' srcSet='/visuals/orbital-horizon.webp' />
          <img
            src='/visuals/orbital-horizon.jpg'
            alt=''
            aria-hidden='true'
            width={1600}
            height={900}
            loading='lazy'
            decoding='async'
            className='pointer-events-none absolute inset-0 size-full object-cover object-bottom opacity-90'
          />
        </picture>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/35'
        />
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent'
        />
      </div>

      {/* Light mode: subtle orbital arc geometry */}
      <svg
        aria-hidden='true'
        viewBox='0 0 1440 600'
        fill='none'
        className='text-foreground/[0.08] pointer-events-none absolute inset-x-0 bottom-0 block h-auto w-full dark:hidden'
      >
        <ellipse cx='720' cy='760' rx='980' ry='420' stroke='currentColor' strokeWidth='1.2' />
        <ellipse cx='720' cy='790' rx='1120' ry='460' stroke='currentColor' strokeWidth='1' strokeDasharray='6 10' />
      </svg>

      <div className='relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12'>
        <AnimateInView className='lg:col-span-5' animation='fade-up'>
          <h2 className='text-foreground text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.03em] dark:text-white'>
            {t('Built to never drop a token.')}
          </h2>
          <p className='text-muted-foreground mt-5 max-w-md text-[15px] leading-relaxed md:text-base dark:text-white/70'>
            {t(
              'Weighted channel pooling, automatic retry, and instant fault isolation reroute requests before upstream outages reach your users.'
            )}
          </p>
          <p className='text-muted-foreground/80 mt-6 text-xs dark:text-white/45'>
            {t('Interactive simulation showing sample failover telemetry.')}
          </p>
        </AnimateInView>

        <AnimateInView className='lg:col-span-7' delay={120} animation='fade-up'>
          <div className='border-border bg-background rounded-[4px] border p-6 shadow-xs md:p-8 dark:border-white/15 dark:bg-black/75 dark:shadow-none dark:backdrop-blur-md'>
            <div className='border-border flex flex-wrap items-center justify-between gap-4 border-b pb-5 dark:border-white/10'>
              <span className='text-foreground/80 font-mono text-xs font-semibold tracking-[0.14em] uppercase dark:text-white/80'>
                {t('Failover Simulator')}
              </span>
              <div className='flex flex-wrap gap-2'>
                {(Object.keys(SCENARIOS) as ScenarioId[]).map((key) => {
                  const active = key === scenarioId
                  return (
                    <button
                      key={key}
                      type='button'
                      onClick={() => setScenarioId(key)}
                      className={cn(
                        'rounded-[2px] border px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors',
                        active
                          ? 'border-foreground bg-foreground text-background dark:border-white dark:bg-white dark:text-black'
                          : 'border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground bg-transparent dark:border-white/20 dark:text-white/70 dark:hover:border-white/50 dark:hover:text-white'
                      )}
                    >
                      {t(SCENARIOS[key].label)}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className='divide-border border-border mt-6 divide-y border-y dark:divide-white/10 dark:border-white/10'>
              {scenario.nodes.map((node) => {
                let statusDotClass = 'bg-muted-foreground/40 dark:bg-white/30'
                let statusTextClass = 'text-muted-foreground dark:text-white/45'
                if (node.degraded) {
                  statusDotClass = 'bg-red-600 dark:bg-red-500'
                  statusTextClass = 'text-red-600 dark:text-red-400'
                } else if (node.active) {
                  statusDotClass = 'bg-emerald-600 dark:bg-emerald-400'
                  statusTextClass = 'text-emerald-600 dark:text-emerald-400'
                }
                return (
                  <div
                    key={node.id}
                    className='grid grid-cols-12 items-center gap-3 py-4 font-mono text-xs'
                  >
                    <div className='col-span-4 flex items-center gap-2.5'>
                      <span
                        aria-hidden='true'
                        className={cn('size-2 rounded-full', statusDotClass)}
                      />
                      <span className='text-foreground font-semibold dark:text-white'>
                        {node.id}
                      </span>
                    </div>
                    <span className='text-muted-foreground col-span-3 dark:text-white/50'>
                      {node.region}
                    </span>
                    <span
                      className={cn(
                        'col-span-3 text-[11px] font-semibold',
                        statusTextClass
                      )}
                    >
                      {node.status}
                    </span>
                    <span className='text-foreground col-span-2 text-right font-semibold tabular-nums dark:text-white'>
                      {node.load}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className='mt-6 flex flex-wrap items-center justify-between gap-4'>
              <p className='text-foreground/80 text-sm dark:text-white/75'>
                {t(scenario.summary)}
              </p>
              <div className='flex items-center gap-6 font-mono text-xs tabular-nums'>
                <span className='text-muted-foreground dark:text-white/55'>
                  TTFT{' '}
                  <strong className='text-foreground dark:text-white'>
                    {scenario.latency}
                  </strong>
                </span>
                <span className='text-muted-foreground dark:text-white/55'>
                  {t('Dropped')}{' '}
                  <strong className='text-emerald-600 dark:text-emerald-400'>
                    {scenario.dropped}
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </AnimateInView>
      </div>
    </section>
  )
}
