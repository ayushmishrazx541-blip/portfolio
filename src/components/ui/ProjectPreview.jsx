import {
  Cloud,
  CloudRain,
  CloudSun,
  Droplets,
  MapPin,
  Search,
  Thermometer,
  Wind,
} from 'lucide-react'

const forecast = [
  { day: 'Mon', icon: CloudSun, temp: '33°' },
  { day: 'Tue', icon: Cloud, temp: '31°' },
  { day: 'Wed', icon: CloudRain, temp: '29°' },
  { day: 'Thu', icon: CloudSun, temp: '34°' },
  { day: 'Fri', icon: Cloud, temp: '30°' },
]

const stats = [
  { icon: Droplets, label: 'Humidity', value: '64%' },
  { icon: Wind, label: 'Wind', value: '12 km/h' },
  { icon: Thermometer, label: 'Feels like', value: '35°' },
]

export default function ProjectPreview() {
  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-charcoal shadow-subtle">
      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/50" />
        </div>
        <span className="font-mono text-[10px] tracking-wide text-muted">
          skycast-weather
        </span>
        <span className="w-[42px]" aria-hidden="true" />
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
          <Search size={15} className="text-muted" aria-hidden="true" />
          <span className="text-xs text-muted">Search a city...</span>
        </div>

        <div className="mt-7 flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              <MapPin size={12} className="text-accent" aria-hidden="true" />
              Bhilai, IN
            </p>
            <p className="mt-3 font-display text-6xl font-semibold tracking-tight text-mist sm:text-7xl">
              32<span className="text-accent">°</span>
            </p>
            <p className="mt-1 text-sm text-muted">Partly cloudy</p>
          </div>

          <div className="relative grid h-20 w-20 shrink-0 place-items-center sm:h-24 sm:w-24">
            <div className="absolute inset-0 rounded-full border border-white/[0.05] bg-linear-to-br from-accent/[0.12] to-violet/[0.04]" />
            <CloudSun
              size={62}
              strokeWidth={1.2}
              className="relative text-accent sm:size-[72px]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="mt-7 grid grid-cols-3 gap-2">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"
            >
              <stat.icon
                size={14}
                strokeWidth={1.7}
                className="text-violet"
                aria-hidden="true"
              />
              <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-muted">
                {stat.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-mist">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-5 gap-2 border-t border-white/[0.07] pt-5">
          {forecast.map((day) => (
            <div key={day.day} className="flex flex-col items-center gap-2">
              <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
                {day.day}
              </span>
              <day.icon
                size={17}
                strokeWidth={1.5}
                className="text-accent/80"
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-mist/90">{day.temp}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
