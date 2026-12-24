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
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'

export function HardenedCoreSection() {
  const { t } = useTranslation()

  const specs = [
    {
      title: t('Atomic Quota Accounting'),
      detail: t(
        'PostgreSQL row locks and Redis Lua pre-reservation prevent concurrent double-spend and cap overages.'
      ),
    },
    {
      title: t('SSRF & Plugin Isolation'),
      detail: t(
        'IPv4/IPv6 special-range and zone-ID filtering block private egress, including third-party plugin fetches.'
      ),
    },
    {
      title: t('Strict Identity & Proxy Hygiene'),
      detail: t(
        'Exact gateway proxy pinning, Argon2id password hashing, optional RSA login encryption, and TOTP 2FA.'
      ),
    },
    {
      title: t('Zero External Telemetry'),
      detail: t(
        'No third-party tracking beacons, restricted 0640 log files, self-hosted TLS 1.3, and automated daily backups.'
      ),
    },
  ]

  return (
    <section className='border-border bg-background text-foreground grid grid-cols-1 border-b lg:grid-cols-12 dark:bg-black dark:text-white'>
      <div className='relative min-h-[340px] overflow-hidden lg:col-span-6 lg:min-h-[680px]'>
        <picture>
          <source type='image/webp' srcSet='/visuals/machined-core.webp' />
          <img
            src='/visuals/machined-core.jpg'
            alt=''
            aria-hidden='true'
            width={1400}
            height={788}
            loading='lazy'
            decoding='async'
            className='absolute inset-0 size-full object-cover brightness-105 contrast-95 invert dark:brightness-100 dark:contrast-100 dark:invert-0'
          />
        </picture>
        <div
          aria-hidden='true'
          className='from-background/80 to-background/20 lg:to-background/90 pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent lg:bg-gradient-to-r lg:from-transparent dark:from-black/75 dark:via-transparent dark:to-black/30 dark:lg:from-transparent dark:lg:to-black/85'
        />
      </div>

      <div className='flex flex-col justify-center px-6 py-20 md:px-14 lg:col-span-6 lg:px-16 lg:py-24'>
        <AnimateInView animation='fade-up'>
          <h2 className='text-foreground text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.03em] dark:text-white'>
            {t('Hardened to the metal.')}
          </h2>
          <p className='text-muted-foreground mt-4 max-w-lg text-[15px] leading-relaxed dark:text-white/65'>
            {t(
              'Security is not an add-on plugin. Every request passes through audited, defense-in-depth infrastructure built for production traffic.'
            )}
          </p>

          <dl className='divide-border border-border mt-12 divide-y border-y dark:divide-white/12 dark:border-white/12'>
            {specs.map((spec) => (
              <div key={spec.title} className='py-6'>
                <dt className='text-foreground text-sm font-semibold tracking-tight md:text-base dark:text-white'>
                  {spec.title}
                </dt>
                <dd className='text-muted-foreground mt-1.5 text-sm leading-relaxed dark:text-white/60'>
                  {spec.detail}
                </dd>
              </div>
            ))}
          </dl>
        </AnimateInView>
      </div>
    </section>
  )
}
