import { useState } from 'react'
import KeenSliderWrapper from 'src/@core/styles/libs/keen-slider'
import { Box, Badge, IconButton } from '@mui/material'
import { useKeenSlider } from 'keen-slider/react'
import clsx from 'clsx'

const ProductMainCarousel = props => {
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
    <KeenSliderWrapper sx={{ mb: 5, position: 'relative' }}>
      <Box className='navigation-wrapper' sx={{ height: '100%' }}>
        <Box ref={sliderRef} className='keen-slider' sx={{ height: '100%' }}>
          {images.map((image, idx) => (
            <Box key={idx} className='keen-slider__slide'>
              <img
                src={`${process.env.NEXT_PUBLIC_URL}/uploads/products/${image}`}
                alt={`slide_${idx + 1}`}
                style={{ width: '100%', minHeight: 340, maxHeight: 570, height: '100%', objectFit: 'cover' }}
              />
            </Box>
          ))}
        </Box>
      </Box>
      {loaded && instanceRef.current && (
        <Box
          sx={{
            position: 'absolute',
            height: '100%',
            top: 0,
            gap: 5,
            display: 'flex',
            px: 5,
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column'
          }}
        >
          {[...Array(instanceRef.current.track.details.slides.length).keys()].map(idx => {
            return (
              <IconButton
                key={idx}
                sx={{
                  borderRadius: 50,
                  width: 50,
                  height: 50,
                  border: '2px solid #fff',
                  overflow: 'hidden',
                  '&.active': {
                    borderColor: '#80b0cd'
                  }
                }}
                className={clsx({
                  active: currentSlide === idx
                })}
                onClick={() => {
                  instanceRef.current?.moveToIdx(idx)
                }}
              >
                <img
                  src={`${process.env.NEXT_PUBLIC_URL}/uploads/products/${images[idx]}`}
                  width='48'
                  height='48'
                  style={{ objectFit: 'cover' }}
                />
              </IconButton>
            )
          })}
        </Box>
      )}
      {loaded && instanceRef.current && (
        <Box className='swiper-dots' sx={{ mt: '-2rem !important' }}>
          {[...Array(instanceRef.current.track.details.slides.length).keys()].map(idx => {
            return (
              <Badge
                key={idx}
                variant='dot'
                sx={{
                  mx: 3,
                  '& .MuiBadge-dot': { width: '15px !important', height: '15px !important' },
                  '&.MuiBadge-root.active .MuiBadge-dot': {
                    backgroundColor: '#80B0CD !important'
                  }
                }}
                component='div'
                className={clsx({
                  active: currentSlide === idx
                })}
                onClick={() => {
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

export default ProductMainCarousel
