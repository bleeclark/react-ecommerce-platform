import { useState } from 'react'
import { Box, Grid, Typography, Button, TextField, InputAdornment, IconButton, Chip } from '@mui/material'
import Link from 'next/link'
import { styled } from '@mui/material/styles'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { useTranslation } from 'react-i18next'
import Translations from 'src/layouts/components/Translations'
import { useAuth } from 'src/hooks/useAuth'
import { toast } from 'react-toastify'

const Title = styled(Typography)(({ theme }) => ({
  fontSize: 80,
  color: '#444F56',
  textAlign: 'center',
  lineHeight: '100px',
  marginBottom: 20,
  [theme.breakpoints.down('md')]: {
    fontSize: 50,
    lineHeight: '70px',
    marginBottom: 15
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: 30,
    lineHeight: '40px',
    marginBottom: 10
  }
}))

const SubTitle = styled(Typography)(({ theme }) => ({
  fontSize: 30,
  color: '#444F56',
  fontWeight: 600,
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  marginBottom: theme.spacing(2),
  [theme.breakpoints.down('sm')]: {
    fontSize: 20
  }
}))

const DescriptionWrap = styled(Box)(({ theme }) => ({
  color: 'text.secondary',
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitLineClamp: 4,
  WebkitBoxOrient: 'vertical',
  marginBottom: theme.spacing(2)
}))

const DiscountChip = ({ discount, direction }) => {
  return (
    <CustomChip
      skin='light'
      color='primary'
      label={
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon icon='mdi:tag' />
          {direction === 'ltr' ? (
            <Box component='span' sx={{ ml: 2 }}>
              Save {discount.amount}
              {discount.type == 'percentage' ? '%' : '$'} when you spend {discount.minimumBasket} ${' '}
              <strong>{discount.code}</strong>
            </Box>
          ) : (
            <Box component='span' sx={{ ml: 2 }}>
              وفر {discount.amount}$ عندما تنفق {discount.minimumBasket} $، {discount.code}
            </Box>
          )}
        </Box>
      }
      sx={{
        width: '100%',
        my: 1.5,
        backgroundColor: '#eaf5f6',
        color: '#004F71',
        borderRadius: 1,
        fontSize: 15,
        py: 5
      }}
    />
  )
}

const FeaturedProductCard = ({ product, discounts, direction }) => {
  const { i18n } = useTranslation()
  const { cartProducts, setCartProducts } = useAuth()
  const [sizeIdx, setSizeIdx] = useState(0)
  const [qty, setQty] = useState(1)
  const sizes = product.sizes.filter(size => size.quantity > 0)

  const getDiscountedPercent = () => {
    let size = sizes[sizeIdx]

    return Math.ceil(((size.sellPrice - size.discountedPrice) / size.sellPrice) * 100)
  }

  const handleAddToCard = () => {
    if (qty) {
      const id = product._id
      const size = sizes[sizeIdx].size
      const idx = cartProducts.findIndex(product => product._id === id && product.size === size)
      if (idx !== -1) {
        const products = cartProducts.map((product, idx) => {
          if (product._id === id && product.size === size) {
            return {
              ...product,
              qtry: product.qty + qty
            }
          }

          return product
        })

        localStorage.setItem('cartProducts', JSON.stringify(products))
        setCartProducts(products)
      } else {
        const products = [...cartProducts, { ...product, size: size, qty: qty }]
        localStorage.setItem('cartProducts', JSON.stringify(products))
        setCartProducts(products)
      }
      setSizeIdx(0)
      setQty(1)
      toast.success('Successfully added.')
    } else {
      toast.error('Please choose a quantity.')
    }
  }

  return (
    <Box>
      <Grid container spacing={6}>
        <Grid item lg={7} md={6} xs={12}>
          <Box sx={{ textAlign: 'right' }}>
            <img
              src={`/uploads/products/${product.images[0]}`}
              alt='product'
              style={{
                objectFit: 'cover',
                width: '100%',
                minHeight: 320,
                maxHeight: 460,
                height: '100%',
                background: '#00000011'
              }}
            />
          </Box>
        </Grid>
        <Grid item lg={5} md={6} xs={12}>
          <SubTitle>{i18n.language === 'en' ? product.enName : product.irName}</SubTitle>
          <DescriptionWrap>
            <Typography variant='h5' sx={{ fontSize: 16, wordWrap: 'pre-line' }}>
              {i18n.language === 'en' ? product.enDescription : product.irDescription}
            </Typography>
          </DescriptionWrap>
          {discounts.map((discount, idx) => (
            <DiscountChip key={idx} discount={discount} direction={direction} />
          ))}
          {sizes[sizeIdx].discountedPrice > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', my: 2 }}>
              <CustomChip
                skin='light'
                color='error'
                label={`${getDiscountedPercent()}%`}
                sx={{ borderRadius: 0, fontSize: 16, mr: 4, py: 2, background: '#FFF1F1' }}
              />
              <Typography
                variant='h3'
                sx={{
                  textDecoration: 'line-through',
                  fontSize: 16
                }}
              >
                {sizes[sizeIdx].sellPrice.toFixed(2)} $
              </Typography>
            </Box>
          )}
          <Typography variant='h2' sx={{ my: 2, fontSize: 24, fontWeight: 500 }}>
            {sizes[sizeIdx].discountedPrice > 0
              ? sizes[sizeIdx].discountedPrice.toFixed(2)
              : sizes[sizeIdx].sellPrice.toFixed(2)}{' '}
            $
          </Typography>
          <Box sx={{ mb: 4 }}>
            <TextField
              size='small'
              sx={{
                maxWidth: 115,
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
                  textAlign: 'center'
                },
                '&:focus': {
                  border: 'none'
                },
                mr: 4
              }}
              value={qty}
              onChange={ev => setQty(ev.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <IconButton
                      sx={{ borderRadius: 0, borderRight: '1px solid #2f2b3d33', background: '#fafafa' }}
                      onClick={() => setQty(qty => (qty > 1 ? qty - 1 : qty))}
                    >
                      <Icon icon='mdi:minus' />
                    </IconButton>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position='end'>
                    <IconButton
                      sx={{ borderRadius: 0, borderLeft: '1px solid #2f2b3d33', background: '#fafafa' }}
                      onClick={() => setQty(qty => qty + 1)}
                    >
                      <Icon icon='mdi:plus' />
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            {sizes.map((size, idx) => (
              <Chip
                key={idx}
                skin='light'
                label={size.size}
                className={idx === sizeIdx ? 'active' : ''}
                sx={{
                  borderRadius: 0,
                  py: 4.4,
                  fontSize: 15,
                  mx: 1,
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
            variant='contained'
            color='primary'
            sx={{
              width: '100%',
              gap: 2,
              mb: 4,
              backgroundColor: '#004F71',
              borderRadius: 0,
              '&:hover': {
                backgroundColor: '#023e58'
              }
            }}
            onClick={handleAddToCard}
          >
            <Translations text='Add to cart' sx={{ textTransform: 'uppercase' }} />{' '}
            {sizes[sizeIdx].discountedPrice > 0
              ? sizes[sizeIdx].discountedPrice.toFixed(2)
              : sizes[sizeIdx].sellPrice.toFixed(2)}{' '}
            $
          </Button>
          <Button
            component={Link}
            href={`/product/${product._id}`}
            variant='outlined'
            color='secondary'
            sx={{ width: '100%', borderRadius: 0, color: '#565656' }}
          >
            <Translations text='Details' />
          </Button>
        </Grid>
      </Grid>
    </Box>
  )
}

export default FeaturedProductCard
