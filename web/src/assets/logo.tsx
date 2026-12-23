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
import type { SVGProps } from 'react'

import { cn } from '@/lib/utils'

export function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      id='hardcore-logo'
      viewBox='0 0 64 64'
      xmlns='http://www.w3.org/2000/svg'
      height='24'
      width='24'
      className={cn('size-6 shrink-0', className)}
      {...props}
    >
      <title>Hardcore AI</title>
      <rect width='64' height='64' fill='#050608' />
      <polygon points='14.00,12.00 24.00,12.00 24.00,30.17 14.00,36.00' fill='#F8FAFC' />
      <polygon points='14.00,42.20 24.00,36.37 24.00,52.00 14.00,52.00' fill='#F8FAFC' />
      <polygon points='40.00,12.00 50.00,12.00 50.00,15.00 40.00,20.83' fill='#F8FAFC' />
      <polygon points='40.00,27.03 50.00,21.20 50.00,52.00 40.00,52.00' fill='#F8FAFC' />
      <polygon points='24.00,22.67 40.00,13.33 40.00,20.83 24.00,30.17' fill='#94A3B8' />
      <polygon points='24.00,36.37 40.00,27.03 40.00,34.53 24.00,43.87' fill='#F8FAFC' />
    </svg>
  )
}
