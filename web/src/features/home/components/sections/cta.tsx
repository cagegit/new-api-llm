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
    <section className='border-border bg-card text-foreground relative overflow-hidden border-t px-6 py-28 md:px-10 md:py-36 dark:border-white/10 dark:bg-black dark:text-white'>
      <div
        aria-hidden='true'
        className='via-foreground/20 pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent dark:via-white/30'
      />
      <AnimateInView
        className='mx-auto max-w-[1440px] text-center'
        animation='fade-up'
      >
        <h2 className='text-foreground mx-auto max-w-3xl text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.035em] dark:text-white'>
          {t('Deploy on Hardcore AI.')}
        </h2>
        <p className='text-muted-foreground mx-auto mt-5 max-w-lg text-base leading-relaxed dark:text-white/65'>
          {t(
            'Issue your first key and route production traffic through one hardened endpoint.'
          )}
        </p>
        <div className='mt-10 flex flex-wrap items-center justify-center gap-4'>
          <Button
            className='group h-12 rounded-[2px] px-8 text-xs font-semibold tracking-[0.16em] uppercase'
            render={<Link to='/sign-up' />}
          >
            {t('Start Building')}
            <ArrowRight className='ml-2 size-3.5 transition-transform duration-200 group-hover:translate-x-0.5' />
          </Button>
          <Button
            variant='outline'
            className='border-foreground/25 text-foreground hover:border-foreground hover:bg-foreground/5 hover:text-foreground h-12 rounded-[2px] bg-transparent px-8 text-xs font-semibold tracking-[0.16em] uppercase dark:border-white/30 dark:text-white dark:hover:border-white dark:hover:bg-white/10 dark:hover:text-white'
            render={<Link to='/pricing' />}
          >
            {t('View Pricing')}
          </Button>
        </div>
      </AnimateInView>
    </section>
  )
}
