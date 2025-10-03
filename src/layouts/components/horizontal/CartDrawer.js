import { Fragment, useState } from 'react'
import Icon from 'src/@core/components/icon'
import CustomBadge from 'src/@core/components/mui/badge'
import { IconButton, Drawer as MuiDrawer, Box, Divider, Grid, Typography, Button } from '@mui/material'
import { useRouter } from 'next/router'
import { styled } from '@mui/material/styles'
import PerfectScrollbar from 'react-perfect-scrollbar'
import Translations from 'src/layouts/components/Translations'
import { useAuth } from 'src/hooks/useAuth'
import BasketItem from 'src/components/BasketItem'

const Drawer = styled(MuiDrawer)(({ theme }) => ({
  width: 540,
  zIndex: theme.zIndex.modal,
  '& .MuiFormControlLabel-root': {
    marginRight: '0.6875rem'
  },
  '& .MuiDrawer-paper': {
    border: 0,
    width: 540,
    zIndex: theme.zIndex.modal,
    boxShadow: theme.shadows[9]
  },
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    '& .MuiDrawer-paper': {
      width: '100%'
    }
  }
}))

const CustomizerSpacing = styled('div')(({ theme }) => ({
  padding: theme.spacing(4, 4)
}))

const CartDrawer = () => {
  const router = useRouter()
  const { cartProducts } = useAuth()
  const [open, setOpen] = useState(false)

  const getSubTotal = () => {
    let subTotal = 0
    cartProducts.forEach(product => {
      const size = product.sizes.find(size => size.size === product.size)
      if (size.discountedPrice > 0) {
        subTotal += size.discountedPrice * product.qty
      } else {
        subTotal += size.sellPrice * product.qty
      }
    })

    return subTotal.toFixed(2)
  }

  const handleToBasket = () => {
    router.push('/cart')
    setOpen(false)
  }

  const handleToCheckout = () => {
    router.push('/checkout')
    setOpen(false)
  }

  return (
    <Fragment>
      <CustomBadge overlap='circular' color='error' badgeContent={cartProducts.length}>
        <IconButton color='primary' sx={{ ml: 3 }} onClick={() => setOpen(true)}>
          <img src='/images/basket.svg' alt='cart' height='25' />
        </IconButton>
      </CustomBadge>
      <Drawer anchor='right' open={open}>
        <Box
          className='customizer-header'
          sx={{
            position: 'relative',
            p: theme => theme.spacing(3.5, 5),
            borderBottom: theme => `1px solid ${theme.palette.divider}`
          }}
        >
          <Typography variant='h5' sx={{ fontFamily: 'Inter !important', fontWeight: 600, color: '#444F56' }}>
            <Translations text='Order Summary' />
          </Typography>
          <Typography variant='h6' sx={{ fontFamily: 'Inter !important', textTransform: 'uppercase' }}>
            {cartProducts.length} <Translations text='Items in cart' sx={{ textTransform: 'lowercase' }} />
          </Typography>
          <IconButton
            onClick={() => setOpen(false)}
            sx={{
              right: 20,
              top: '50%',
              position: 'absolute',
              color: 'text.secondary',
              transform: 'translateY(-50%)'
            }}
          >
            <Icon icon='tabler:x' fontSize={20} />
          </IconButton>
        </Box>
        <PerfectScrollbar options={{ wheelPropagation: false }}>
          <CustomizerSpacing className='customizer-body'>
            {cartProducts.map((product, idx) => (
              <BasketItem key={idx} id={idx} product={product} />
            ))}
          </CustomizerSpacing>
        </PerfectScrollbar>
        <Divider />
        <CustomizerSpacing className='customizer-body'>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <Typography variant='h5' sx={{ color: '#38434C' }}>
              <Translations text='Subtotal' />: (<Translations text='Before Delivery' />)
            </Typography>
            <Typography variant='h5' sx={{ fontSize: 24, fontWeight: 600, color: '#38434C' }}>
              {getSubTotal()} $
            </Typography>
          </Box>
        </CustomizerSpacing>
        <Divider />
        <Box sx={{ p: theme => theme.spacing(3.5, 5) }}>
          <Grid container spacing={5}>
            <Grid item md={6} xs={12}>
              <Button
                onClick={handleToBasket}
                variant='outlined'
                color='primary'
                size='large'
                startIcon={<Icon icon='mdi:eye-circle-outline' />}
                sx={{ width: '100%', fontWeight: 600, borderColor: '#B6B6B6', borderRadius: 0, color: '#111' }}
              >
                <Translations text='View Basket' />
              </Button>
            </Grid>
            <Grid item md={6} xs={12}>
              <Button
                onClick={handleToCheckout}
                variant='contained'
                color='primary'
                size='large'
                endIcon={<img src='/images/basket-white.svg' alt='cart' height='18' />}
                sx={{
                  width: '100%',
                  background: '#00579F',
                  fontWeight: 600,
                  borderRadius: 0,
                  '&:hover': {
                    background: '#00579f'
                  }
                }}
              >
                <Translations text='Place My Order' />
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Drawer>
    </Fragment>
  )
}

export default CartDrawer
