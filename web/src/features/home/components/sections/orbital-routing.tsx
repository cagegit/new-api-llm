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
    <section className='relative flex min-h-[82vh] items-center overflow-hidden border-b border-white/10 bg-black px-6 py-24 text-white md:px-10 md:py-32'>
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

      <div className='relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12'>
        <AnimateInView className='lg:col-span-5' animation='fade-up'>
          <h2 className='text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.06] font-semibold tracking-[-0.03em]'>
            {t('Built to never drop a token.')}
          </h2>
          <p className='mt-5 max-w-md text-[15px] leading-relaxed text-white/70 md:text-base'>
            {t(
              'Weighted channel pooling, automatic retry, and instant fault isolation reroute requests before upstream outages reach your users.'
            )}
          </p>
          <p className='mt-6 text-xs text-white/45'>
            {t('Interactive simulation showing sample failover telemetry.')}
          </p>
        </AnimateInView>

        <AnimateInView className='lg:col-span-7' delay={120} animation='fade-up'>
          <div className='rounded-[4px] border border-white/15 bg-black/75 p-6 backdrop-blur-md md:p-8'>
            <div className='flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5'>
              <span className='font-mono text-xs font-semibold tracking-[0.14em] text-white/80 uppercase'>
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
                          ? 'border-white bg-white text-black'
                          : 'border-white/20 bg-transparent text-white/70 hover:border-white/50 hover:text-white'
                      )}
                    >
                      {t(SCENARIOS[key].label)}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className='mt-6 divide-y divide-white/10 border-y border-white/10'>
              {scenario.nodes.map((node) => {
                let statusDotClass = 'bg-white/30'
                let statusTextClass = 'text-white/45'
                if (node.degraded) {
                  statusDotClass = 'bg-red-500'
                  statusTextClass = 'text-red-400'
                } else if (node.active) {
                  statusDotClass = 'bg-emerald-400'
                  statusTextClass = 'text-emerald-400'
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
                      <span className='font-semibold text-white'>{node.id}</span>
                    </div>
                    <span className='col-span-3 text-white/50'>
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
                    <span className='col-span-2 text-right font-semibold text-white tabular-nums'>
                      {node.load}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className='mt-6 flex flex-wrap items-center justify-between gap-4'>
              <p className='text-sm text-white/75'>{t(scenario.summary)}</p>
              <div className='flex items-center gap-6 font-mono text-xs tabular-nums'>
                <span className='text-white/55'>
                  TTFT <strong className='text-white'>{scenario.latency}</strong>
                </span>
                <span className='text-white/55'>
                  {t('Dropped')}{' '}
                  <strong className='text-emerald-400'>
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
