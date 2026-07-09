import { Facebook, Phone } from 'lucide-react'
import { CONTACT } from '../../lib/site'
import logo from '../../assets/img/logo.png'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-base">
      <div className="wrap flex flex-wrap justify-between gap-8 py-12">
        <div className="max-w-[320px]">
          <img src={logo} alt="JD's Muscle Flex Gym" className="h-16 w-16 rounded-md object-cover" />
          <div className="mt-3 font-display text-[24px]">
            <span className="text-accent">JD&apos;S</span> MUSCLE FLEX GYM
          </div>
          <p className="mt-2 text-body-sm text-low">{CONTACT.tagline}. Tiaong, Quezon.</p>
        </div>

        <div className="flex flex-wrap gap-12">
          <div>
            <div className="mb-3 font-head text-body-sm uppercase tracking-head text-mid">Visit</div>
            <p className="m-0 text-body-sm leading-[var(--leading-body)] text-low">
              {CONTACT.addressLine1}
              <br />
              {CONTACT.addressLine2}
            </p>
          </div>
          <div>
            <div className="mb-3 font-head text-body-sm uppercase tracking-head text-mid">Contact</div>
            <p className="m-0 flex flex-col gap-1 text-body-sm text-low">
              <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2 hover:text-accent-hover">
                <Phone size={14} />
                {CONTACT.phone}
              </a>
              <a
                href={CONTACT.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-accent-hover"
              >
                <Facebook size={14} />
                Facebook
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="wrap border-t border-border-subtle py-5">
        <p className="m-0 text-body-xs text-low">
          © {year} {CONTACT.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
