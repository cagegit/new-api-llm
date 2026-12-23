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
import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'

import { HtmlContent } from '@/components/html-content'
import { useStatus } from '@/hooks/use-status'
import { useSystemConfig } from '@/hooks/use-system-config'
import { cn } from '@/lib/utils'

interface FooterLink {
  text: string
  href: string
}

interface FooterColumnProps {
  title: string
  links: FooterLink[]
}

interface FooterProps {
  logo?: string
  name?: string
  columns?: FooterColumnProps[]
  copyright?: string
  className?: string
}

function LegalLinks(props: { leadingSeparator?: boolean }) {
  const { t } = useTranslation()
  const { status } = useStatus()
  const items: { key: string; label: string; href: string }[] = []
  if (status?.user_agreement_enabled) {
    items.push({
      key: 'user-agreement',
      label: t('User Agreement'),
      href: '/user-agreement',
    })
  }
  if (status?.privacy_policy_enabled) {
    items.push({
      key: 'privacy-policy',
      label: t('Privacy Policy'),
      href: '/privacy-policy',
    })
  }
  if (items.length === 0) return null
  return (
    <>
      {items.map((item, index) => (
        <Fragment key={item.key}>
          {(props.leadingSeparator || index > 0) && (
            <span aria-hidden='true' className='text-muted-foreground/40'>
              ·
            </span>
          )}
          <Link
            to={item.href}
            className='hover:text-foreground transition-colors duration-200'
          >
            {item.label}
          </Link>
        </Fragment>
      ))}
    </>
  )
}

export function Footer(props: FooterProps) {
  const { t } = useTranslation()
  const { systemName, logo: systemLogo, footerHtml } = useSystemConfig()

  let displayLogo = '/hardcore-mark.svg'
  if (systemLogo && systemLogo !== '/logo.png') {
    displayLogo = systemLogo
  } else if (props.logo && props.logo !== '/logo.png') {
    displayLogo = props.logo
  }
  const displayName = systemName || props.name || 'Hardcore AI'
  const currentYear = 2026

  const links: FooterLink[] = [
    { text: t('Models & Pricing'), href: '/pricing' },
    { text: t('Dashboard'), href: '/dashboard' },
    { text: t('About'), href: '/about' },
    { text: t('Sign in'), href: '/sign-in' },
  ]

  if (footerHtml) {
    return (
      <footer
        className={cn(
          'border-border bg-background relative z-10 border-t',
          props.className
        )}
      >
        <div className='mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row md:px-10'>
          <HtmlContent
            variant='embedded'
            content={footerHtml}
            className='custom-footer text-muted-foreground min-w-0 text-center text-xs sm:text-left'
          />
          <div className='text-muted-foreground flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs'>
            <LegalLinks />
            <span>
              {displayName} © {currentYear}
            </span>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer
      className={cn(
        'border-border bg-background relative z-10 border-t',
        props.className
      )}
    >
      <div className='mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row md:px-10'>
        <Link to='/' className='inline-flex items-center gap-2.5'>
          <img
            src={displayLogo}
            alt={displayName}
            className='border-border size-6 rounded-[2px] border object-cover'
          />
          <span className='text-[11px] font-bold tracking-[0.2em] uppercase'>
            {displayName}
          </span>
        </Link>

        <nav className='flex flex-wrap items-center justify-center gap-x-8 gap-y-2'>
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className='text-muted-foreground hover:text-foreground text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors'
            >
              {link.text}
            </Link>
          ))}
        </nav>

        <div className='text-muted-foreground flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs'>
          <span>
            © {currentYear} {displayName}
          </span>
          <LegalLinks leadingSeparator />
        </div>
      </div>
    </footer>
  )
}
