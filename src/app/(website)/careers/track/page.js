import PageHero from '@/components/website/PageHero'
import TrackForm from './TrackForm'

export const metadata = {
  title: 'Track your application | Dishaan Hi-tech (India) Pvt. Ltd.',
}

export default function TrackPage() {
  return (
    <>
      <PageHero title="Track your application" description="Enter the application ID from our email and the email you applied with." backLink="/careers" backLabel="All Positions" />
      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-md px-6">
          <TrackForm />
        </div>
      </section>
    </>
  )
}
