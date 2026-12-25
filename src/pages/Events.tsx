import { useEffect, useState } from 'react'
import EventsHero from '../components/sections/events/EventsHero'
import EventsFormats from '../components/sections/events/EventsFormats'
import EventsProgram from '../components/sections/events/EventsProgram'
import EventsTicketing from '../components/sections/events/EventsTicketing'
import EventsHowItWorks from '../components/sections/events/EventsHowItWorks'
import EventsPracticalInfo from '../components/sections/events/EventsPracticalInfo'
import EventsPrivatize from '../components/sections/events/EventsPrivatize'
import { EVENT_FORMATS } from '../helpers/eventsFormats'
import { useReferralSource } from '../helpers/useReferralSource'

const Events = () => {
  const [selectedFormatId, setSelectedFormatId] = useState(EVENT_FORMATS[0].id)
  const selectedFormat = EVENT_FORMATS.find((format) => format.id === selectedFormatId) ?? EVENT_FORMATS[0]

  const referralSource = useReferralSource()
  useEffect(() => {
    if (referralSource) console.info(`[Events] Provenance détectée : ${referralSource}`)
  }, [referralSource])

  return (
    <>
      <EventsHero />
      <EventsFormats selectedId={selectedFormatId} onSelect={setSelectedFormatId} />
      <EventsProgram format={selectedFormat} />
      <EventsTicketing />
      <EventsHowItWorks />
      <EventsPracticalInfo />
      <EventsPrivatize />
    </>
  )
}

export default Events
