import { Check, UserRoundCheck, Salad, ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import StatDisplay from '../ui/StatDisplay'
import Reveal, { StaggerGroup, StaggerItem } from '../ui/Reveal'
import { PLANS, CONTACT } from '../../lib/site'

const ADDONS = [
  { icon: UserRoundCheck, title: 'Personal Coaching', body: 'One-on-one sessions built around your goals.' },
  { icon: Salad, title: 'Custom Diet Plans', body: 'A meal plan that matches how you train.' },
]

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

        <Reveal preset="fade-up" className="mt-8">
          <div
            className="flex flex-col gap-6 rounded-lg border border-accent/40 p-6 md:flex-row md:items-center md:p-8"
            style={{ background: 'linear-gradient(120deg, var(--accent-wash), var(--bg-elevated) 70%)' }}
          >
            <div className="md:max-w-[280px]">
              <Badge tone="accent">Also Offered</Badge>
              <h3 className="mt-3 font-head text-head-md uppercase tracking-head text-high">
                More than a membership
              </h3>
              <p className="mt-1 text-body-sm text-mid">
                Want faster results? Add these on top of any plan.
              </p>
            </div>

            <div className="grid flex-1 gap-4 sm:grid-cols-2">
              {ADDONS.map((a) => {
                const Icon = a.icon
                return (
                  <div
                    key={a.title}
                    className="flex items-start gap-3 rounded-md border border-border-default bg-base/40 p-4"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-accent text-[var(--text-on-accent)]">
                      <Icon size={20} />
                    </span>
                    <div>
                      <div className="font-head text-head-sm uppercase tracking-head text-high">{a.title}</div>
                      <p className="mt-0.5 text-body-sm leading-[var(--leading-body)] text-mid">{a.body}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="shrink-0">
              <Button href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                Ask About Add-Ons
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
