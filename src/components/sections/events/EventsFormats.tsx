import { EVENT_FORMATS } from '../../../helpers/eventsFormats'
import '../../../styles/components/sections/events/eventsFormats.scss'

interface EventsFormatsProps {
  selectedId: string
  onSelect: (id: string) => void
}

export const EventsFormats = ({ selectedId, onSelect }: EventsFormatsProps) => (
  <section className="events-formats">
    <div className="page-container">
      <div className="formats-head">
        <h2>Les formats</h2>
        <span>De nouveaux rendez-vous arrivent régulièrement</span>
      </div>

      <div className="formats-grid">
        {EVENT_FORMATS.map((format) => {
          const selected = format.id === selectedId

          return (
            <article
              className={`format-card${format.comingSoon ? ' is-disabled' : ''}${selected ? ' is-selected' : ''}`}
              key={format.id}
              role={format.comingSoon ? undefined : 'button'}
              tabIndex={format.comingSoon ? undefined : 0}
              aria-pressed={format.comingSoon ? undefined : selected}
              onClick={format.comingSoon ? undefined : () => onSelect(format.id)}
              onKeyDown={format.comingSoon ? undefined : (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(format.id)
                }
              }}
            >
              <div className="format-thumb">
                <img src={format.image} alt={format.imageAlt} />
                {format.credit && <span className="format-credit">{format.credit}</span>}
              </div>
              <div className="format-text">
                <div className="format-tags">
                  {format.tags.map((tag) => (
                    <span className={`tag tag-${tag.variant}`} key={tag.label}>{tag.label}</span>
                  ))}
                </div>
                <h3>{format.title}</h3>
                <p>{format.summary}</p>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  </section>
)

export default EventsFormats
