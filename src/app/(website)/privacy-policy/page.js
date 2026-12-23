import PageHero from '@/components/website/PageHero'
import { getSiteSettings } from '@/lib/theme'

export const metadata = {
  title: 'Privacy Policy | Dishaan Hi-tech (India) Pvt. Ltd.',
  description: 'How the Edox Flow employee app collects, uses and protects your data, including your location.',
}

// Linked from Google Play (Edox Flow). Keep it in step with what the app does and with the Data safety form.
const EFFECTIVE = '23 December 2026'

const SECTIONS = [
  {
    title: 'Who this is for',
    text: [
      'Edox Flow is the task and attendance app of Dishaan Hi-tech (India) Pvt. Ltd. ("the Company", "we"). Only employees and authorised users of the Company can use it. The Company creates the accounts; nobody can sign up in the app.',
      'This policy explains what the Edox Flow app collects, why, and what you can ask us to do with it.',
    ],
  },
  {
    title: 'What we collect',
    list: [
      ['Account details', 'your name, employee code, login name or mobile number, and your role and projects. Your password is sent over an encrypted connection and is stored only in encrypted (hashed) form.'],
      ['Location', 'your precise location, with its accuracy, when you mark attendance. See the next section.'],
      ['Attendance', 'the date and time of check-in and check-out, the site, your distance from it, and your working hours.'],
      ['Work you enter', 'tasks, work times, comments, daily reports, calendar entries, follow-ups, and the names and phone numbers of contacts you type into Connect To-Do.'],
      ['Technical records', 'basic server records of requests, such as the time and the internet address, kept for security and fault finding.'],
    ],
    after: ['The app does not read your phone contacts, photos, messages, camera or microphone. It has no advertisements and no advertising or analytics trackers.'],
  },
  {
    title: 'How your location is used',
    text: [
      'The app reads your location only while it is open and only when you press Check in, Check out, Where am I? or, for HR staff, Use my location while setting up a site. It never follows you in the background.',
      'When you check in or check out, your location is sent to the Company\'s server to confirm that you are within the permitted distance of your work site, and it is saved with that attendance record. "Where am I?" shows your distance on your phone only and is not sent to us.',
      'You can refuse or withdraw the location permission in your phone settings at any time. The rest of the app keeps working, but you will not be able to mark attendance in the app.',
    ],
  },
  {
    title: 'Why we use this data',
    text: ['We use it to let you sign in, to assign and follow up work, to record attendance, leave credit and working hours, to prepare work and performance reports, to send you work notifications, and to keep the system secure.'],
  },
  {
    title: 'Who can see it',
    text: [
      'Inside the Company, your data is seen only by people who need it for their work, such as your seniors, HR and system administrators, according to their permissions.',
      'We do not sell your data and do not share it for advertising. We use service providers to run the system, for example for hosting and for sending work notifications by WhatsApp, for which your mobile number and the message are passed to WhatsApp. We may also disclose data where the law requires it.',
      'If you open a site on the map, your phone opens Google Maps, which has its own privacy policy.',
    ],
  },
  {
    title: 'How it is protected',
    text: ['Data travels between the app and our server over an encrypted (HTTPS) connection. Your sign-in is kept in the secure storage of your phone. To open quickly, the app keeps copies of recent screens in its private storage; they are removed when you log out.'],
  },
  {
    title: 'How long we keep it',
    text: ['We keep your data while you work with the Company and afterwards for as long as it is needed for employment, accounting, audit or legal purposes. After that it is deleted or made anonymous.'],
  },
  {
    title: 'Your choices and requests',
    text: ['You may ask to see, correct or delete your personal data, or to close your account, by writing to us at the address below. Some records, such as attendance and payroll records, may have to be kept where the law requires it. We will tell you if that is the case.'],
  },
  {
    title: 'Children',
    text: ['Edox Flow is a workplace app and is not meant for anyone under 18.'],
  },
  {
    title: 'Changes to this policy',
    text: ['If this policy changes, the new version is published on this page with a new date.'],
  },
]

const body = { color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings()
  const email = settings.company_email || 'dishaan.hitech@gmail.com'
  const address = settings.company_address || 'Narayan Pakuria Uttarpara, Kolaghat, Purba Medinipur, West Bengal 721151, India'

  return (
    <>
      <PageHero title="Privacy Policy" description={`Edox Flow mobile app. Effective ${EFFECTIVE}.`} />
      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-3xl px-6 space-y-10">
          {SECTIONS.map((s) => (
            <div key={s.title}>
              <Heading>{s.title}</Heading>
              {s.text?.map((t) => <p key={t} className="text-base leading-relaxed mb-3" style={body}>{t}</p>)}
              {s.list && (
                <ul className="list-disc pl-5 space-y-2 mb-3 text-base leading-relaxed" style={body}>
                  {s.list.map(([name, t]) => <li key={name}><strong className="font-semibold">{name}:</strong> {t}</li>)}
                </ul>
              )}
              {s.after?.map((t) => <p key={t} className="text-base leading-relaxed" style={body}>{t}</p>)}
            </div>
          ))}
          <div>
            <Heading>Contact</Heading>
            <p className="text-base leading-relaxed" style={body}>
              Dishaan Hi-tech (India) Pvt. Ltd.<br />
              {address}<br />
              Email: <a href={`mailto:${email}`} className="underline" style={{ color: 'var(--color-heading-text, #212529)' }}>{email}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

function Heading({ children }) {
  return (
    <h2 className="text-2xl leading-tight mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 'var(--font-weight-heading, 500)', color: 'var(--color-heading-text, #212529)' }}>
      {children}
    </h2>
  )
}
