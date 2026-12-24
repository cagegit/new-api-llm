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
import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'
import { useSystemConfig } from '@/hooks/use-system-config'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { systemName, logo, loading } = useSystemConfig()

  return (
    <div className='bg-background relative grid min-h-svh w-full grid-cols-1 lg:grid-cols-12'>
      <div className='border-border bg-muted/50 text-foreground relative hidden overflow-hidden border-r lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:p-12 dark:border-white/10 dark:bg-black dark:text-white'>
        {/* Dark mode: hero monolith image + dark scrim */}
        <div aria-hidden='true' className='pointer-events-none hidden dark:block'>
          <picture>
            <source type='image/webp' srcSet='/visuals/hero-monolith.webp' />
            <img
              src='/visuals/hero-monolith.jpg'
              alt=''
              aria-hidden='true'
              width={1600}
              height={900}
              decoding='async'
              className='pointer-events-none absolute inset-0 size-full object-cover object-right opacity-75'
            />
          </picture>
          <div
            aria-hidden='true'
            className='pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/70'
          />
        </div>
        {/* Light mode: clean architectural engineering grid */}
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 block bg-[linear-gradient(to_right,rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.045)_1px,transparent_1px)] bg-[size:48px_48px] dark:hidden'
        />
        <Link
          to='/'
          className='text-foreground relative z-10 inline-flex items-center gap-3 transition-opacity hover:opacity-80 dark:text-white'
        >
          <img
            src={logo}
            alt={t('Logo')}
            className='border-border size-8 rounded-[2px] border object-cover dark:border-white/15'
          />
          <span className='text-xs font-bold tracking-[0.22em] uppercase'>
            {systemName}
          </span>
        </Link>
        <div className='text-foreground relative z-10 max-w-sm dark:text-white'>
          <p className='text-2xl leading-[1.15] font-semibold tracking-[-0.02em]'>
            {t('Inference without limits.')}
          </p>
          <p className='text-muted-foreground mt-3 text-sm leading-relaxed dark:text-white/65'>
            {t(
              'One hardened endpoint for OpenAI, Claude, Gemini, and DeepSeek—engineered for zero-buffer streaming and production scale.'
            )}
          </p>
        </div>
      </div>

      <div className='relative flex flex-col justify-center px-6 py-20 lg:col-span-7 lg:px-16'>
        <Link
          to='/'
          className='absolute top-5 left-6 z-10 inline-flex items-center gap-2.5 transition-opacity hover:opacity-80 lg:hidden'
        >
          {loading ? (
            <Skeleton className='size-7 rounded-[2px]' />
          ) : (
            <img
              src={logo}
              alt={t('Logo')}
              className='border-border size-7 rounded-[2px] border object-cover'
            />
          )}
          <span className='text-xs font-bold tracking-[0.2em] uppercase'>
            {systemName}
          </span>
        </Link>
        <div className='mx-auto w-full max-w-[440px]'>{children}</div>
      </div>
    </div>
  )
}
