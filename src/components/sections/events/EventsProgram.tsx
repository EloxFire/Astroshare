import type { EventFormat } from '../../../helpers/eventsFormats'
import '../../../styles/components/sections/events/eventsProgram.scss'

interface EventsProgramProps {
  format: EventFormat
}

export const EventsProgram = ({ format }: EventsProgramProps) => (
  <section className="events-program">
    <div className="page-container">
      <div className="program-head">
        <h2>{format.title}</h2>
        {format.description?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {format.programNote && <p className="program-note">{format.programNote}</p>}
      </div>

      {format.steps && (
        <>
          <h3>Programme de la soirée</h3>
          <div className="program-timeline">
            {format.steps.map((step) => (
              <div className="program-step" key={step.time}>
                <span className="step-time">{step.time}</span>
                <div className="step-body">
                  <span className="step-title">{step.title}</span>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  </section>
)

export default EventsProgram
