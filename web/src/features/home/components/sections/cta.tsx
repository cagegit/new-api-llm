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

import { AnimateInView } from '@/components/animate-in-view'
import { Button } from '@/components/ui/button'

interface CTAProps {
  className?: string
  isAuthenticated?: boolean
}

export function CTA(props: CTAProps) {
  const { t } = useTranslation()

  if (props.isAuthenticated) {
    return null
  }

  return (
    <section className='relative z-10 px-6 py-20 md:py-24'>
      <AnimateInView className='mx-auto max-w-6xl' animation='fade-up'>
        <div className='border-border bg-foreground text-background relative overflow-hidden rounded-lg border px-8 py-14 md:px-14 md:py-16 dark:bg-[#0c0e12] dark:text-foreground'>
          <div
            aria-hidden
            className='bg-primary absolute inset-x-0 top-0 h-[3px]'
          />
          <div className='flex flex-col items-start justify-between gap-8 md:flex-row md:items-center'>
            <div className='max-w-xl'>
              <p className='text-primary mb-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase'>
                Hardcore AI
              </p>
              <h2 className='text-2xl leading-[1.15] font-bold tracking-tight md:text-4xl'>
                {t('Ready to ship with a hardened AI gateway?')}
              </h2>
              <p className='mt-3 text-sm leading-relaxed opacity-75 md:text-base'>
                {t(
                  'Create an account, generate your first API key, and unify every model workflow in minutes.'
                )}
              </p>
            </div>
            <div className='flex shrink-0 flex-wrap items-center gap-3'>
              <Button
                className='group bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-md px-6 text-sm font-semibold'
                render={<Link to='/sign-up' />}
              >
                {t('Start Building')}
                <ArrowRight className='ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-0.5' />
              </Button>
              <Button
                variant='outline'
                className='h-11 rounded-md border-current/25 bg-transparent px-5 text-sm font-medium hover:bg-current/10'
                render={<Link to='/pricing' />}
              >
                {t('Models & Pricing')}
              </Button>
            </div>
          </div>
        </div>
      </AnimateInView>
    </section>
  )
}
