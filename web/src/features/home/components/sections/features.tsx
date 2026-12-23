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
import {
  Zap,
  ShieldCheck,
  Globe,
  Code2,
  Gauge,
  ReceiptText,
  Users,
  Lock,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'

interface FeaturesProps {
  className?: string
}

export function Features(_props: FeaturesProps) {
  const { t } = useTranslation()

  const features = [
    {
      id: 'routing',
      num: '01',
      title: t('Multi-Provider Failover'),
      desc: t(
        'Intelligent load balancing and automatic retries across upstream providers keep inference online.'
      ),
      span: 'md:col-span-2',
      icon: <Zap className='text-primary size-4' />,
      visual: (
        <div className='mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6'>
          {['OpenAI', 'Claude', 'Gemini', 'DeepSeek', 'Qwen', 'Llama'].map(
            (name) => (
              <div
                key={name}
                className='border-border bg-muted/40 text-foreground/85 hover:border-primary/50 flex items-center justify-center rounded-md border px-2.5 py-2.5 font-mono text-[11px] font-medium transition-colors'
              >
                {name}
              </div>
            )
          )}
        </div>
      ),
    },
    {
      id: 'security',
      num: '02',
      title: t('Hardened by Default'),
      desc: t(
        'SSRF protection, atomic quota reservation, strict proxy hygiene, and full audit logging.'
      ),
      span: 'md:col-span-1',
      icon: <ShieldCheck className='text-success size-4' />,
      visual: (
        <div className='mt-6 space-y-2 font-mono text-[11px]'>
          {['ATOMIC QUOTA', 'SSRF GUARD', 'ARGON2ID + 2FA'].map((check) => (
            <div
              key={check}
              className='border-border bg-muted/40 flex items-center justify-between rounded-md border px-3 py-2'
            >
              <span className='text-foreground/80'>{check}</span>
              <span className='text-success font-semibold'>ACTIVE</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'global',
      num: '03',
      title: t('Traffic & Cost Control'),
      desc: t('Per-token rate limits, IP allowlists, and real-time quota caps.'),
      span: 'md:col-span-1',
      icon: <Globe className='text-info size-4' />,
      visual: (
        <div className='mt-6 space-y-2.5'>
          {[t('Load Balancing'), t('Rate Limiting'), t('Cost Tracking')].map(
            (step, i) => (
              <div key={step} className='flex items-center gap-3'>
                <span
                  className={`flex size-6 shrink-0 items-center justify-center rounded-[4px] font-mono text-[10px] font-bold ${
                    i === 1
                      ? 'bg-primary text-primary-foreground'
                      : 'border-border bg-muted text-muted-foreground border'
                  }`}
                >
                  0{i + 1}
                </span>
                <div className='bg-border h-px flex-1' />
                <span className='text-foreground/80 text-xs font-medium'>
                  {step}
                </span>
              </div>
            )
          )}
        </div>
      ),
    },
    {
      id: 'developer',
      num: '04',
      title: t('Unified Protocol Surface'),
      desc: t(
        'Native compatibility with Chat Completions, Responses, Anthropic Messages, and Gemini endpoints.'
      ),
      span: 'md:col-span-2',
      icon: <Code2 className='text-primary size-4' />,
      visual: (
        <div className='mt-6 flex flex-wrap gap-2 font-mono text-[11px]'>
          {[
            '/v1/chat/completions',
            '/v1/responses',
            '/v1/messages',
            '/v1beta/models',
            '/v1/embeddings',
          ].map((route) => (
            <span
              key={route}
              className='border-border bg-muted/40 text-foreground/85 rounded-md border px-3 py-1.5'
            >
              {route}
            </span>
          ))}
        </div>
      ),
    },
  ]

  const additionalFeatures = [
    {
      icon: <Gauge className='text-primary size-4' strokeWidth={1.75} />,
      title: t('High Performance'),
      desc: t('Go concurrency with zero-buffer SSE streaming'),
    },
    {
      icon: <ReceiptText className='text-primary size-4' strokeWidth={1.75} />,
      title: t('Transparent Billing'),
      desc: t('Exact per-token accounting with live usage logs'),
    },
    {
      icon: <Users className='text-primary size-4' strokeWidth={1.75} />,
      title: t('Team Governance'),
      desc: t('Scoped API keys, groups, and RBAC permissions'),
    },
    {
      icon: <Lock className='text-primary size-4' strokeWidth={1.75} />,
      title: t('Private & Self-Hosted'),
      desc: t('Full control over infrastructure, keys, and logs'),
    },
  ]

  return (
    <section className='relative z-10 px-6 py-20 md:py-28'>
      <div className='mx-auto max-w-6xl'>
        <AnimateInView className='mb-12 max-w-xl'>
          <p className='text-primary mb-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase'>
            {t('Core Architecture')}
          </p>
          <h2 className='text-2xl leading-[1.15] font-bold tracking-tight md:text-4xl'>
            {t('Engineered for reliability, built for production scale.')}
          </h2>
        </AnimateInView>

        {/* Engineering Bento Grid */}
        <div className='border-border bg-border grid gap-px overflow-hidden rounded-lg border md:grid-cols-3'>
          {features.map((f, i) => (
            <AnimateInView
              key={f.id}
              delay={i * 70}
              animation='fade-up'
              className={`bg-card hover:bg-muted/20 p-7 transition-colors duration-200 md:p-8 ${f.span}`}
            >
              <div className='mb-4 flex items-center justify-between'>
                <div className='flex items-center gap-2.5'>
                  <span className='border-border bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-[4px] border font-mono text-[10px] font-bold tabular-nums'>
                    {f.num}
                  </span>
                  <h3 className='text-base font-semibold tracking-tight'>
                    {f.title}
                  </h3>
                </div>
                {f.icon}
              </div>
              <p className='text-muted-foreground text-sm leading-relaxed'>
                {f.desc}
              </p>
              {f.visual}
            </AnimateInView>
          ))}
        </div>

        {/* Guarantees Strip */}
        <div className='border-border/60 mt-12 grid grid-cols-1 gap-6 border-t pt-10 sm:grid-cols-2 md:grid-cols-4 md:gap-8'>
          {additionalFeatures.map((f, i) => (
            <AnimateInView
              key={f.title}
              delay={i * 60}
              animation='fade-up'
              className='flex flex-col items-start gap-2.5'
            >
              <div className='border-border bg-card flex size-9 items-center justify-center rounded-md border'>
                {f.icon}
              </div>
              <h3 className='text-sm font-semibold'>{f.title}</h3>
              <p className='text-muted-foreground text-xs leading-relaxed'>
                {f.desc}
              </p>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}
