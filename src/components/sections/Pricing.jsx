import { Check } from 'lucide-react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import StatDisplay from '../ui/StatDisplay'
import Reveal, { StaggerGroup, StaggerItem } from '../ui/Reveal'
import { PLANS, CONTACT } from '../../lib/site'

// Membership sign-up happens over Facebook Messenger (no online payment), so
// every plan CTA opens the gym's page — these are the "payment" buttons.
export default function Pricing() {
  return (
    <section id="pricing" className="section bg-surface py-24">
      <div className="wrap">
        <Reveal preset="fade-up" className="mx-auto max-w-[640px] text-center">
          <span className="eyebrow">Membership</span>
          <h2 className="section-title">Pick your plan</h2>
          <p className="lede mx-auto">
            Straight rates, no sign-up fee. Message us to lock one in and start the same day.
          </p>
        </Reveal>

        <StaggerGroup
          className="mt-12 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.07}
        >
          {PLANS.map((p) => (
            <StaggerItem key={p.name} preset="fade-up" className="h-full">
              <div
                className="relative flex h-full flex-col rounded-lg p-8"
                style={{
                  background: p.primary ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                  border: `1px solid ${p.primary ? 'var(--accent)' : 'var(--border-default)'}`,
                  boxShadow: p.primary ? 'var(--shadow-accent-glow)' : 'var(--shadow-sm)',
                }}
              >
                {p.primary && (
                  <span className="absolute -top-3 left-8">
                    <Badge tone="accent">Best Value</Badge>
                  </span>
                )}
                <h3 className="mb-4 font-head text-head-md uppercase tracking-head">{p.name}</h3>
                <StatDisplay value={p.price} prefix="₱" label={p.note} size="lg" tone={p.primary ? 'accent' : 'high'} />
                <ul className="my-6 grid flex-1 list-none gap-3 p-0">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-body-md leading-[var(--leading-body)] text-mid">
                      <Check size={18} className="mt-0.5 shrink-0 text-accent-hover" strokeWidth={2.25} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={p.primary ? 'primary' : 'secondary'}
                  size="lg"
                  href={CONTACT.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  {p.cta}
                </Button>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal preset="fade-up" className="mt-8 flex flex-wrap items-center justify-center gap-3 text-center">
          <Badge tone="neutral">Also Offered</Badge>
          <span className="text-body-md text-mid">
            Personal coaching and custom diet plans. Ask at the front desk for details.
          </span>
        </Reveal>
      </div>
    </section>
  )
}
