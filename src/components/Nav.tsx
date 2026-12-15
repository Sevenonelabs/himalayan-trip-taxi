import { Menu, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

import { BRAND, NAV } from '../data'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { ButtonLink, IconButton } from './Button'
import { CurrencyMenu } from './CurrencyMenu'
import { Logo } from './Logo'
import { Modal } from './Modal'

/** White top bar: logo left, page links centred, currency and contact right. A drawer below 1024px. */
export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const { bookings } = useStore()
  const active = bookings.filter((b) => b.status === 'Requested').length

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const link = ({ isActive }: { isActive: boolean }) =>
    cx('relative inline-flex h-10 items-center px-3 text-[14px] text-ink transition-colors hov:text-moss', isActive && 'text-moss after:absolute after:inset-x-3 after:bottom-1.5 after:h-px after:bg-current')

  return (
    <header className={cx('sticky top-0 z-50 bg-paper/95 backdrop-blur transition-shadow duration-[var(--duration-base)]', scrolled && 'shadow-[0_1px_0_var(--color-line)]')}>
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center gap-4 px-5 sm:px-8 lg:h-[88px] lg:px-20">
        <Logo />
        <nav aria-label="Main" className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-4">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} className={link}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          {active > 0 && (
            <NavLink to="/trips" className={({ isActive }) => cx(link({ isActive }), 'hidden sm:inline-flex')}>
              My trips
              <span className="round ml-1.5 inline-flex size-5 items-center justify-center rounded-full bg-moss text-[11px] font-semibold text-white">{active}</span>
            </NavLink>
          )}
          <CurrencyMenu className="hidden sm:block" />
          <a
            href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
            className="hidden items-center gap-1.5 px-2 text-[14px] font-medium text-moss transition-colors hover:text-moss-2 xl:inline-flex"
          >
            <Phone className="size-3.5 shrink-0" aria-hidden />
            <span>{BRAND.phone}</span>
          </a>
          <ButtonLink to="/contact" variant="outline" size="sm" chevron className="hidden sm:inline-flex">
            Contact us
          </ButtonLink>
          <IconButton tone="bare" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="text-ink lg:hidden">
            <Menu className="size-5" aria-hidden />
          </IconButton>
        </div>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Menu" side>
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {[...NAV, { label: 'My trips', to: '/trips' }, { label: 'Contact us', to: '/contact' }].map((n) => (
              <li key={n.to} className="border-b border-line">
                <NavLink to={n.to} className={({ isActive }) => cx('display flex min-h-14 items-center text-[26px] transition-colors hov:text-moss', isActive ? 'text-moss' : 'text-ink')}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 flex items-center justify-between">
          <span className="text-[13px] text-muted">Show prices in</span>
          <CurrencyMenu />
        </div>
        <div className="mt-8 border-t border-line pt-5">
          <p className="text-[11px] font-medium tracking-[0.1em] text-muted uppercase">Proprietor</p>
          <p className="display mt-0.5 text-[20px] font-semibold text-ink">{BRAND.owner}</p>
          <a
            href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
            className="mt-1.5 inline-flex items-center gap-2 text-[19px] font-semibold text-moss transition-colors hover:text-moss-2"
          >
            <Phone className="size-4 shrink-0" aria-hidden />
            <span>{BRAND.phone}</span>
          </a>
          <p className="mt-1.5 text-[13px] text-muted">{BRAND.email}</p>
        </div>
      </Modal>
    </header>
  )
}
