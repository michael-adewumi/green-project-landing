import { css } from '../lib/css'

interface Props {
  items: [string, string][]
  track: 'marquee-track' | 'backers-track'
  itemClass: string
}

/** Infinite marquee: the list is rendered twice so the loop is seamless. */
export default function Marquee({ items, track, itemClass }: Props) {
  return (
    <div className={track}>
      {[0, 1].map((round) =>
        items.map(([label, style]) => (
          <span key={`${round}-${label}`} className={`shrink-0 whitespace-nowrap ${itemClass}`} style={css(style)}>
            {label}
          </span>
        )),
      )}
    </div>
  )
}
