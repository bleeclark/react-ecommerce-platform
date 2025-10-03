import { useState } from 'react'
import Link from 'next/link'
import { Box, Card, CardContent, Typography, Button, Chip } from '@mui/material'
import CustomChip from 'src/@core/components/mui/chip'
import ProductCarousel from 'src/components/product/ProductCarousel'
import Icon from 'src/@core/components/icon'
import { useAuth } from 'src/hooks/useAuth'
import { toast } from 'react-toastify'
import { useTranslation } from 'react-i18next'
import Translations from 'src/layouts/components/Translations'

const ProductCard = ({ product, mode = 'light' }) => {
  const { i18n } = useTranslation()
  const { cartProducts, setCartProducts } = useAuth()
  const [sizeIdx, setSizeIdx] = useState(0)
  const sizes = product.sizes.filter(size => size.quantity > 0)

  const getDiscountedPercent = () => {
    let size = sizes[sizeIdx]

    return Math.ceil(((size.sellPrice - size.discountedPrice) / size.sellPrice) * 100)
  }

  const handleAddToCard = () => {
    const id = product._id
    const size = sizes[sizeIdx].size
    const idx = cartProducts.findIndex(product => product._id === id && product.size === size)
    if (idx !== -1) {
      const products = cartProducts.map((product, idx) => {
        if (product._id === id && product.size === size) {
          return {
            ...product,
            qty: product.qty + 1
          }
        }

        return product
      })

      localStorage.setItem('cartProducts', JSON.stringify(products))
      setCartProducts(products)
    } else {
      const products = [...cartProducts, { ...product, size: size, qty: 1 }]
      localStorage.setItem('cartProducts', JSON.stringify(products))
      setCartProducts(products)
    }
    toast.success('Successfully added.')
  }

  return (
    <Card
      className='keen-slider__slide'
      sx={{
        position: 'relative',
        overflow: 'visible !important',
        backgroundColor: mode === 'light' && '#fff',
        boxShadow: 'none'
      }}
    >
      {product.tag && (
        <Box
          sx={{
            zIndex: 100,
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <CustomChip
            skin='light'
            label={i18n.language === 'en' ? product.tag.enName : product.tag.irName}
            sx={{ backgroundColor: '#E5EFF6', borderRadius: 0, transform: 'translateY(-50%)', minWidth: 120 }}
          />
        </Box>
      )}
      {sizes[sizeIdx].discountedPrice > 0 && (
        <Box
          sx={{
            zIndex: 100,
            position: 'absolute',
            top: 15,
            right: 0,
            display: 'flex',
            alignItems: 'center',
            px: 2
          }}
        >
          <CustomChip
            skin='light'
            color='error'
            label={`${getDiscountedPercent()}%`}
            sx={{
              borderRadius: 0,
              my: 2,
              backgroundColor: '#FFF1F1',
              mr: 2,
              fontSize: 18,
              lineHeight: 1
            }}
          />
          <Typography
            sx={{
              my: 2,
              mr: 2,
              fontSize: 20,
              color: '#38434C',
              fontWeight: 'bold',
              textDecoration: 'line-through'
            }}
          >
            {sizes[sizeIdx].sellPrice.toFixed(2)} $
          </Typography>
        </Box>
      )}
      <Link href={`/product/${product._id}`}>
        <ProductCarousel component={Link} href={`/product/${product._id}`} images={product.images} />
      </Link>
      <CardContent>
        <Typography
          variant='h5'
          sx={{
            mb: 2,
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            fontSize: 16,
            color: '#38434C'
          }}
        >
          {i18n.language === 'en' ? product.enName : product.irName}
        </Typography>
        <Typography
          sx={{
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            color: '#38434C',
            mb: 5
          }}
        >
          {i18n.language === 'en' ? product.enDescription : product.irDescription}
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', mb: 4, gap: 2 }}>
          {sizes.map((size, idx) => (
            <Chip
              key={idx}
              label={size.size}
              className={idx === sizeIdx ? 'active' : ''}
              size='sm'
              sx={{
                borderRadius: 0,
                color: '#9AA3A9',
                backgroundColor: '#E5EFF6',
                border: '1px solid #AAB7C2',
                '&.active': {
                  color: '#38434C',
                  backgroundColor: '#EFF7FF',
                  border: '1px solid #000'
                }
              }}
              onClick={() => setSizeIdx(idx)}
            />
          ))}
        </Box>
        <Button
          variant='outlined'
          color='primary'
          sx={{ py: 3, px: 1, width: '100%', borderRadius: 0, borderColor: '#AAB7C2', color: '#38434C' }}

          // startIcon={<Icon icon='mdi:cart-variant' />}
          onClick={handleAddToCard}
        >
          <Box component='span' sx={{ mr: 2 }}>
            <Translations text='Add to bag' sx={{ textTransform: 'uppercase' }} />
          </Box>
          {sizes[sizeIdx].discountedPrice > 0
            ? sizes[sizeIdx].discountedPrice.toFixed(2)
            : sizes[sizeIdx].sellPrice.toFixed(2)}{' '}
          $
        </Button>
      </CardContent>
    </Card>
  )
}

export default ProductCard
