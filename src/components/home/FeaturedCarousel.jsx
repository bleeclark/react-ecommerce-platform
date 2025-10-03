import { useState } from 'react'
import KeenSliderWrapper from 'src/@core/styles/libs/keen-slider'
import { Container, Box, Badge } from '@mui/material'
import FeaturedProductCard from './FeaturedProductCard'
import { useKeenSlider } from 'keen-slider/react'
import clsx from 'clsx'

const FeaturedCarousel = props => {
  const { products, direction, discounts } = props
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
    <Container>
      <KeenSliderWrapper sx={{ mb: 5, position: 'relative' }}>
        <Box className='navigation-wrapper'>
          <Box ref={sliderRef} className='keen-slider'>
            {products.map((product, idx) => (
              <Box key={idx} className='keen-slider__slide' sx={{ py: 5.2 }}>
                <FeaturedProductCard product={product} discounts={discounts} direction={direction} />
              </Box>
            ))}
          </Box>
        </Box>
        {loaded && instanceRef.current && (
          <Box
            className='swiper-dots'
            sx={{
              display: 'flex',
              position: 'absolute',
              top: 0,
              bottom: 0,
              alignItems: 'center',
              flexDirection: 'column'
            }}
          >
            {[...Array(instanceRef.current.track.details.slides.length).keys()].map(idx => {
              return (
                <Badge
                  key={idx}
                  variant='dot'
                  component='div'
                  className={clsx({
                    active: currentSlide === idx
                  })}
                  sx={{
                    my: 3,
                    mx: '2rem !important',
                    '&.MuiBadge-root.active .MuiBadge-dot': {
                      backgroundColor: '#80B0CD !important'
                    }
                  }}
                  onClick={() => {
                    instanceRef.current?.moveToIdx(idx)
                  }}
                ></Badge>
              )
            })}
          </Box>
        )}
      </KeenSliderWrapper>
    </Container>
  )
}

export default FeaturedCarousel
