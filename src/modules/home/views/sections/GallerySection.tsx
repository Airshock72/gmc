import StockPhotoNote from 'src/core/components/Decor/StockPhotoNote.tsx'
import AppImage from 'src/core/components/Images/AppImage.tsx'
import useLocale from 'src/hooks/useLocale.ts'
import useGalleryAnimation from 'src/modules/home/hooks/useGalleryAnimation.ts'

/**
 * On larger screens the photo stays in place and grows to fill the window while the visitor scrolls.
 * The motion-safe classes give it the room to do that. Otherwise it is a normal photo.
 */
const GallerySection = () => {
  const { t } = useLocale()
  const ref = useGalleryAnimation()

  return (
    <section ref={ref} id='gallery' aria-labelledby='gallery-title' className='pb-18 md:pb-24 xl:pb-32'>
      <div className='gallery-stage max-md:container-page md:motion-safe:h-[220vh] md:motion-reduce:container-page'>
        <div className='gallery-frame image-frame relative aspect-4/5 max-h-[80dvh] w-full rounded-2xl md:motion-reduce:aspect-video md:motion-safe:sticky md:motion-safe:top-0 md:motion-safe:aspect-auto md:motion-safe:h-dvh md:motion-safe:max-h-none md:motion-safe:rounded-none'>
          <AppImage image='treatmentRoom' sizes='100vw' />
          <div className='gallery-title absolute inset-0 flex items-end bg-linear-to-t from-primary-dark/85 via-primary-dark/25 to-transparent pb-10 md:pb-20'>
            <div className='container-page'>
              <h2 id='gallery-title' className='max-w-3xl text-section text-white'>{t.gallery.title}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className='container-page'>
        <div className='mt-5 grid gap-5 sm:grid-cols-2 md:mt-10'>
          <div data-reveal-image data-parallax-image className='image-frame aspect-4/3 rounded-2xl'>
            <AppImage image='equipment' sizes='(min-width: 640px) 50vw, 100vw' />
          </div>
          <div data-reveal-image data-parallax-image className='image-frame aspect-4/3 rounded-2xl sm:mt-16'>
            <AppImage image='prostheticModel' sizes='(min-width: 640px) 50vw, 100vw' />
          </div>
        </div>
        <StockPhotoNote className='mt-5 text-ink-muted' />
      </div>
    </section>
  )
}

export default GallerySection
