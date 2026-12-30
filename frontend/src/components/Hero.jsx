import { Link } from 'react-router-dom'

export default function Hero({ title, subtitle, ctaText, ctaLink }) {
  return (
    <section className="mb-6 rounded-xl bg-blue-50 px-6 py-10 text-center">
      <h1 className="mb-3 text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mb-6 text-gray-600">{subtitle}</p>
      <Link to={ctaLink} className="inline-block rounded-lg bg-blue-600 px-6 py-3 text-white">
        {ctaText}
      </Link>
    </section>
  )
}
