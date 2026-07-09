import { Milk } from 'lucide-react'
import Card from '../ui/Card'
import StatDisplay from '../ui/StatDisplay'
import SmoothieCup from '../ui/SmoothieCup'
import Reveal, { StaggerGroup, StaggerItem } from '../ui/Reveal'
import { FLAVORS } from '../../lib/flavors'

export default function SnackBar() {
  return (
    <section id="snackbar" className="section py-24">
      <div className="wrap">
        <Reveal preset="fade-up">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow">The Snack Bar</span>
              <h2 className="section-title mb-0">Refuel after you lift</h2>
              <p className="lede mt-3 flex items-center gap-2">
                <Milk size={18} className="shrink-0 text-accent-hover" />
                Protein smoothies on a non-fat milk base. Five flavors, one price.
              </p>
            </div>
            <StatDisplay value="150" prefix="₱" label="Every flavor" size="xl" tone="accent" />
          </div>
        </Reveal>

        <StaggerGroup
          className="mt-12 grid grid-cols-2 gap-4 min-[520px]:grid-cols-3 min-[900px]:grid-cols-5"
          stagger={0.08}
        >
          {FLAVORS.map((f, i) => (
            <StaggerItem key={f.id} preset="pop">
              <Card className="flex h-full flex-col items-center justify-start px-4 py-6 transition-colors hover:border-border-strong">
                <SmoothieCup flavor={f} size={84} showLabel index={i} />
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
