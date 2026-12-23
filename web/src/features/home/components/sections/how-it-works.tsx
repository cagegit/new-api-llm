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
import { KeyRound, ArrowRightLeft, BarChart3 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'

export function HowItWorks() {
  const { t } = useTranslation()

  const steps = [
    {
      num: '01',
      title: t('Configure'),
      desc: t(
        'Issue scoped API keys with quota caps, IP allowlists, and model policies.'
      ),
      icon: <KeyRound className='text-primary size-5' strokeWidth={1.75} />,
    },
    {
      num: '02',
      title: t('Connect'),
      desc: t(
        'Point your existing OpenAI, Claude, Gemini, or Cursor client to one base URL.'
      ),
      icon: (
        <ArrowRightLeft className='text-primary size-5' strokeWidth={1.75} />
      ),
    },
    {
      num: '03',
      title: t('Monitor'),
      desc: t(
        'Track latency, token throughput, and exact billing in real time.'
      ),
      icon: <BarChart3 className='text-primary size-5' strokeWidth={1.75} />,
    },
  ]

  return (
    <section className='border-border/60 bg-muted/20 relative z-10 border-t px-6 py-20 md:py-28'>
      <div className='mx-auto max-w-6xl'>
        <AnimateInView className='mb-12 max-w-lg'>
          <p className='text-primary mb-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase'>
            {t('Deployment Flow')}
          </p>
          <h2 className='text-2xl font-bold tracking-tight md:text-3xl'>
            {t('Three steps to get started')}
          </h2>
        </AnimateInView>

        <div className='grid gap-5 md:grid-cols-3 md:gap-6'>
          {steps.map((step, i) => (
            <AnimateInView
              key={step.num}
              delay={i * 90}
              animation='fade-up'
              className='border-border bg-card relative flex flex-col rounded-lg border p-6'
            >
              <div className='mb-5 flex items-center justify-between'>
                <div className='border-border bg-muted/50 flex size-10 items-center justify-center rounded-md border'>
                  {step.icon}
                </div>
                <span className='text-muted-foreground font-mono text-xs font-bold tracking-widest'>
                  STEP {step.num}
                </span>
              </div>
              <h3 className='mb-2 text-base font-semibold tracking-tight'>
                {step.title}
              </h3>
              <p className='text-muted-foreground text-sm leading-relaxed'>
                {step.desc}
              </p>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}
