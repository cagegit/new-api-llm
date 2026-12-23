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

const VOLUME_STEPS = [10_000, 50_000, 250_000, 1_000_000, 5_000_000, 10_000_000]

function formatCompact(value: number): string {
  if (value >= 1_000_000) return `${value / 1_000_000}M`
  if (value >= 1_000) return `${value / 1_000}K`
  return String(value)
}

export function ScaleEstimatorSection() {
  const { t } = useTranslation()
  const [stepIndex, setStepIndex] = useState(2)
  const [multiChannel, setMultiChannel] = useState(true)

  const dailyRequests = VOLUME_STEPS[stepIndex]
  const peakRps = Math.max(1, Math.round((dailyRequests / 86_400) * 4.5))
  const estimatedAvailability = multiChannel ? '99.95%' : '99.20%'
  const keysManaged = multiChannel ? t('1 unified') : t('6 separate')

  return (
    <section className='border-border bg-card border-b px-6 py-24 md:px-10 md:py-32'>
      <div className='mx-auto max-w-[1440px]'>
        <AnimateInView className='max-w-2xl' animation='fade-up'>
          <h2 className='text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.03em]'>
            {t('Sized for serious throughput.')}
          </h2>
          <p className='text-muted-foreground mt-4 text-[15px] leading-relaxed'>
            {t(
              'Estimate peak load and key consolidation as your daily inference volume grows. Figures are planning estimates.'
            )}
          </p>
        </AnimateInView>

        <div className='border-border bg-background mt-12 rounded-[4px] border p-6 md:p-10'>
          <div className='flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end'>
            <div className='w-full max-w-lg'>
              <div className='flex items-baseline justify-between'>
                <label
                  htmlFor='volume-slider'
                  className='text-muted-foreground text-xs font-semibold tracking-[0.14em] uppercase'
                >
                  {t('Daily Requests')}
                </label>
                <span className='font-mono text-2xl font-semibold tabular-nums'>
                  {formatCompact(dailyRequests)}
                </span>
              </div>
              <input
                id='volume-slider'
                type='range'
                min={0}
                max={VOLUME_STEPS.length - 1}
                step={1}
                value={stepIndex}
                onChange={(e) => setStepIndex(Number(e.target.value))}
                className='accent-foreground mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-none bg-border'
              />
              <div className='text-muted-foreground mt-2 flex justify-between font-mono text-[10px] tabular-nums'>
                {VOLUME_STEPS.map((v) => (
                  <span key={v}>{formatCompact(v)}</span>
                ))}
              </div>
            </div>

            <div className='flex shrink-0 gap-2'>
              <button
                type='button'
                onClick={() => setMultiChannel(false)}
                className={cn(
                  'rounded-[2px] border px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors',
                  !multiChannel
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border text-muted-foreground hover:text-foreground'
                )}
              >
                {t('Single Upstream')}
              </button>
              <button
                type='button'
                onClick={() => setMultiChannel(true)}
                className={cn(
                  'rounded-[2px] border px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors',
                  multiChannel
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border text-muted-foreground hover:text-foreground'
                )}
              >
                {t('Multi-Channel Failover')}
              </button>
            </div>
          </div>

          <div className='divide-border grid grid-cols-2 divide-y md:grid-cols-4 md:divide-x md:divide-y-0'>
            {[
              { label: t('Estimated Peak Req/s'), value: `${peakRps.toLocaleString()} rps` },
              { label: t('Target Availability'), value: estimatedAvailability },
              { label: t('API Keys Managed'), value: keysManaged },
              { label: t('SSE Stream Buffer'), value: '0 ms' },
            ].map((item) => (
              <div key={item.label} className='px-0 py-6 md:px-8 first:md:pl-0'>
                <div className='text-muted-foreground text-xs'>
                  {item.label}
                </div>
                <div className='mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums md:text-3xl'>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
