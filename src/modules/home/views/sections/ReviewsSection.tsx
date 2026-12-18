import { ArrowUpRightIcon, StarIcon } from 'lucide-react'
import ExternalLink from 'src/core/components/Buttons/ExternalLink.tsx'
import SectionHeading from 'src/core/components/Typography/SectionHeading.tsx'
import { format } from 'src/core/i18n'
import { clinic, type Review } from 'src/data/clinic.ts'
import useLocale from 'src/hooks/useLocale.ts'

const ReviewCard = ({ review }: { review: Review }) => {
  const { t } = useLocale()

  return (
    <li data-tilt className='card-surface flex flex-col rounded-xl p-7'>
      <div role='img' aria-label={format(t.reviews.ratingLabel, { value: review.rating })} className='flex gap-1 text-accent'>
        {Array.from({ length: review.rating }, (_, index) => <StarIcon key={index} size={18} fill='currentColor' />)}
      </div>
      <blockquote lang={review.locale} className='my-5'>{review.text}</blockquote>
      <ExternalLink href={review.url ?? clinic.googleMapsUrl} className='mt-auto inline-flex min-h-11 items-center text-button font-semibold text-primary'>{review.author}</ExternalLink>
    </li>
  )
}

const ReviewsSection = () => {
  const { t } = useLocale()
  const hasReviews = clinic.reviews.length > 0

  return (
    <section id='reviews' aria-labelledby='reviews-title' className='bg-(image:--gradient-section) py-18 md:py-24'>
      <div className='container-page'>
        <div className='flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between'>
          <SectionHeading id='reviews-title' title={t.reviews.title} description={hasReviews ? undefined : t.reviews.emptyText} />
          <div data-reveal='right' className='shrink-0'>
            <ExternalLink href={clinic.googleMapsUrl} className='app-btn app-btn-secondary max-sm:w-full'>
              {t.actions.readReviews}
              <ArrowUpRightIcon size={18} strokeWidth={1.8} className='arrow-icon' />
            </ExternalLink>
          </div>
        </div>

        {hasReviews && (
          <ul data-reveal-group className='mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
            {clinic.reviews.map(review => <ReviewCard key={review.author} review={review} />)}
          </ul>
        )}
      </div>
    </section>
  )
}

export default ReviewsSection
