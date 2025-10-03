import { useState, useEffect } from 'react'
import { Box, Typography, TextField, InputAdornment, IconButton, Chip, Divider } from '@mui/material'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { useAuth } from 'src/hooks/useAuth'
import { useTranslation } from 'react-i18next'
import Translations from 'src/layouts/components/Translations'

const BasketItem = ({ id, product }) => {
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
    <Box>
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          flexDirection: {
            sm: 'row',
            xs: 'column'
          },
          gap: 3,
          mb: 1,

          // borderTop: theme => `1px solid ${theme.palette.divider}`,
          borderBottom: theme => `1px solid ${theme.palette.divider}`
        }}
      >
        <Box
          component='img'
          src={`/uploads/products/${product.images[0]}`}
          alt='product'
          sx={{
            width: {
              sm: 110,
              xs: '100%'
            },
            height: {
              sm: 110,
              xs: 150
            },
            objectFit: 'cover',
            backgroundColor: '#0000000d'
          }}
        />
        <Box sx={{ flex: 1, p: 1 }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', mb: 1 }}>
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
                  mr: 2,
                  color: '#38434C',
                  textDecoration: sizes[sizeIdx].discountedPrice && 'line-through'
                }}
              >
                {sizes[sizeIdx].sellPrice.toFixed(2)} $
              </Typography>
            )}
            <Typography variant='h5' sx={{ color: '#38434C' }}>
              {sizes[sizeIdx].discountedPrice > 0
                ? sizes[sizeIdx].discountedPrice.toFixed(2)
                : sizes[sizeIdx].sellPrice.toFixed(2)}{' '}
              $
            </Typography>
          </Box>
          <Typography
            variant='h5'
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 1,
              WebkitBoxOrient: 'vertical',
              fontSize: 16,
              color: '#38434C',
              overflow: 'hidden',
              mb: 1.5
            }}
          >
            {i18n.language === 'en' ? product.enName : product.irName}
          </Typography>
          <Box
            sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 2 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Typography sx={{ color: '#38434C', fontWeight: 600 }}>
                <Translations text='Qty' sx={{ textTransform: 'uppercase' }} />: {product.qty}
              </Typography>
              <TextField
                size='small'
                sx={{
                  maxWidth: {
                    sm: 100,
                    xs: 90
                  },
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
                    py: {
                      sm: 1.4,
                      xs: 1.1
                    }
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
                        sx={{
                          borderRadius: 0,
                          borderLeft: '1px solid #2f2b3d33',
                          background: '#fff',
                          height: {
                            sm: 32,
                            xs: 26
                          },
                          width: {
                            sm: 32,
                            xs: 27
                          }
                        }}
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
                        sx={{
                          borderRadius: 0,
                          borderRight: '1px solid #2f2b3d33',
                          background: '#fff',
                          height: {
                            sm: 32,
                            xs: 26
                          },
                          width: {
                            sm: 32,
                            xs: 27
                          }
                        }}
                        onClick={handleDecreaseQty}
                      >
                        <Icon icon='mdi:minus' />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Box>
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
                    },
                    height: {
                      sm: 32,
                      xs: 28
                    }
                  }}
                  onClick={() => handleSwitchSize(size.size)}
                />
              ))}
            </Box>
          </Box>
        </Box>
        <IconButton
          size='small'
          onClick={handleRemoveProduct}
          sx={{
            right: 1,
            top: 1,
            position: 'absolute',
            color: 'text.secondary'
          }}
        >
          <Icon icon='tabler:x' fontSize={18} />
        </IconButton>
      </Box>
    </Box>
  )
}

export default BasketItem
