import { useState } from 'react'
import KeenSliderWrapper from 'src/@core/styles/libs/keen-slider'
import { Box, Badge, IconButton } from '@mui/material'
import Icon from 'src/@core/components/icon'
import { useKeenSlider } from 'keen-slider/react'
import clsx from 'clsx'

const ProductCarousel = props => {
  const { images, direction } = props
  const [loaded, setLoaded] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    rtl: direction,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel)
    },
    created() {
      setLoaded(true)
    }
  })

  return (
    <KeenSliderWrapper sx={{ mb: 5 }}>
      <Box className='navigation-wrapper' sx={{ height: '100%' }}>
        <Box ref={sliderRef} className='keen-slider' sx={{ height: '100%' }}>
          {images.map((image, idx) => (
            <Box key={idx} className='keen-slider__slide' sx={{ pt: '80%' }}>
              <Box sx={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }}>
                <img
                  src={`${process.env.NEXT_PUBLIC_URL}/uploads/products/${image}`}
                  alt={`slide_${idx + 1}`}
                  style={{ height: '100%', width: '100%', objectFit: 'cover' }}
                />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
      {loaded && instanceRef.current && (
        <Box className='swiper-dots' sx={{ mt: '-2rem !important' }}>
          {[...Array(instanceRef.current.track.details.slides.length).keys()].map(idx => {
            return (
              <Badge
                key={idx}
                variant='dot'
                sx={{
                  mx: 3,
                  '& .MuiBadge-dot': { width: '18px !important', height: '18px !important' },
                  '&.MuiBadge-root.active .MuiBadge-dot': {
                    backgroundColor: '#80B0CD !important'
                  }
                }}
                component='div'
                className={clsx({
                  active: currentSlide === idx
                })}
                onClick={ev => {
                  ev.preventDefault()
                  ev.stopPropagation()
                  instanceRef.current?.moveToIdx(idx)
                }}
              ></Badge>
            )
          })}
        </Box>
      )}
    </KeenSliderWrapper>
  )
}

export default ProductCarousel
