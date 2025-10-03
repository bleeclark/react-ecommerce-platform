import { useState, useEffect } from 'react'
import { Card, Box, Typography, TextField, InputAdornment, IconButton, Chip } from '@mui/material'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { useAuth } from 'src/hooks/useAuth'
import { useTranslation } from 'react-i18next'

const CartItem = ({ id, product, mode }) => {
  const { i18n } = useTranslation()
  const [sizeIdx, setSizeIdx] = useState(0)
  const sizes = product.sizes.filter(size => size.quantity > 0)
  const { cartProducts, setCartProducts } = useAuth()

  useEffect(() => {
    setSizeIdx(sizes.findIndex(size => size.size === product.size))
  }, [sizes])

  const getDiscountedPercent = () => {
    let size = sizes[sizeIdx]

    return Math.ceil(((size.sellPrice - size.discountedPrice) / size.sellPrice) * 100)
  }

  const handleRemoveProduct = () => {
    const products = cartProducts.filter((product, idx) => idx !== id)
    localStorage.setItem('cartProducts', JSON.stringify(products))
    setCartProducts(products)
  }

  const handleDecreaseQty = () => {
    const products = cartProducts.map((product, idx) => {
      if (idx === id && product.qty > 1) {
        return {
          ...product,
          qty: product.qty - 1
        }
      }

      return product
    })
    localStorage.setItem('cartProducts', JSON.stringify(products))
    setCartProducts(products)
  }

  const handleIncreaseQty = () => {
    const products = cartProducts.map((product, idx) => {
      if (idx === id) {
        return {
          ...product,
          qty: product.qty + 1
        }
      }

      return product
    })
    localStorage.setItem('cartProducts', JSON.stringify(products))
    setCartProducts(products)
  }

  const handleSwitchSize = size => {
    const products = cartProducts.map((product, idx) => {
      if (idx === id) {
        return {
          ...product,
          size: size
        }
      } else {
        return product
      }
    })
    localStorage.setItem('cartProducts', JSON.stringify(products))
    setCartProducts(products)
  }
  
return (
    <Card
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        mb: 3,
        backgroundColor: mode === 'light' ? '#fff' : '#2f3248',
        boxShadow: 'none',
        borderRadius: 0,
        gap: 2
      }}
    >
      <Box sx={{ flex: 4, display: 'flex', gap: 2.5 }}>
        <img
          src={`/uploads/products/${product.images[0]}`}
          alt={`product`}
          style={{ width: 115, height: 115, objectFit: 'cover' }}
        />
        <Box
          sx={{
            py: 2
          }}
        >
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
            <CustomChip
              skin='light'
              color='error'
              label={`${getDiscountedPercent()}%`}
              sx={{
                borderRadius: 0,
                backgroundColor: '#FFF1F1',
                mr: 2,
                fontSize: 16,
                lineHeight: 1
              }}
            />
            {sizes[sizeIdx].discountedPrice > 0 && (
              <Typography
                variant='h5'
                sx={{
                  my: 2,
                  mr: 2,
                  color: '#38434C',
                  textDecoration: 'line-through'
                }}
              >
                {sizes[sizeIdx].sellPrice.toFixed(2)} $
              </Typography>
            )}
            <Typography
              variant='h5'
              sx={{
                my: 2,
                mr: 2,
                color: '#38434C'
              }}
            >
              {sizes[sizeIdx].discountedPrice > 0
                ? sizes[sizeIdx].discountedPrice.toFixed(2)
                : sizes[sizeIdx].sellPrice.toFixed(2)}{' '}
              $
            </Typography>
          </Box>
          <Typography variant='h5' sx={{ color: '#38434C', mb: 1 }}>
            {i18n.language === 'en' ? product.enName : product.irName}
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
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
                onClick={() => handleSwitchSize(size.size)}
              />
            ))}
          </Box>
        </Box>
      </Box>
      <Box sx={{ flex: 1, minWidth: 140 }}>
        <TextField
          size='small'
          sx={{
            maxWidth: 100,
            '& .MuiInputBase-root': {
              px: 0,
              overflow: 'hidden',
              textAlign: 'center',
              borderRadius: 0,
              background: '#E5EFF6'
            },
            '& .MuiInputBase-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: 'rgba(0, 0, 0, 0.23)',
              borderWidth: 1
            },
            '& .MuiInputBase-input': {
              textAlign: 'center',
              py: 1.4
            },
            '&:focus': {
              border: 'none'
            }
          }}
          value={product.qty}
          readOnly
          InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <IconButton
                  size='small'
                  sx={{ borderRadius: 0, borderLeft: '1px solid #2f2b3d33', background: '#fff' }}
                  onClick={handleIncreaseQty}
                >
                  <Icon icon='mdi:plus' />
                </IconButton>
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position='end'>
                <IconButton
                  size='small'
                  sx={{ borderRadius: 0, borderRight: '1px solid #2f2b3d33', background: '#fff' }}
                  onClick={handleDecreaseQty}
                >
                  <Icon icon='mdi:minus' />
                </IconButton>
              </InputAdornment>
            )
          }}
        />
      </Box>
      <Box sx={{ flex: 1, fontWeight: 600, color: '#38434C' }}>
        {(sizes[sizeIdx].sellPrice * product.qty).toFixed(2)} $
      </Box>
      <Box sx={{ flex: 1, fontWeight: 600, color: '#38434C' }}>{getDiscountedPercent()}%</Box>
      <Box sx={{ flex: 1, fontWeight: 600, color: '#38434C' }}>
        {(sizes[sizeIdx].discountedPrice * product.qty).toFixed(2)} $
      </Box>
      <IconButton
        size='small'
        color='error'
        onClick={() => handleRemoveProduct(idx)}
        sx={{ right: 5, top: 5, position: 'absolute', color: 'text.secondary' }}
      >
        <Icon icon='tabler:x' fontSize={18} />
      </IconButton>
    </Card>
  )
}

export default CartItem
