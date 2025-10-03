import { Fragment } from 'react'
import Head from 'next/head'
import UserLayout from 'src/layouts/UserLayout'
import { Container, Box, Divider, Button, Typography, Alert } from '@mui/material'
import Newsletter from 'src/components/home/Newsletter'
import Footer from 'src/layouts/components/horizontal/Footer'
import { useAuth } from 'src/hooks/useAuth'
import { useSettings } from 'src/@core/hooks/useSettings'
import Link from 'next/link'
import BasketItem from 'src/components/BasketItem'
import CartItem from 'src/components/cart/CartItem'
import Translations from 'src/layouts/components/Translations'

const Cart = () => {
  const {
    settings: { mode }
  } = useSettings()
  const { cartProducts } = useAuth()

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

  return (
    <Fragment>
      <Head>
        <meta http-equiv='Content-Language' content='ar' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta
          name='description'
          content='سلة التسوق الخاصة بك على أنتي أجمل. استعرض المنتجات المختارة، إجمالي السعر، واستمر في عملية الشراء.'
        />
        <meta name='keywords' content='أنتي أجمل، سلة التسوق، شراء عبر الإنترنت، إجمالي السعر' />
        <title>سلة التسوق - أنتي أجمل</title>
      </Head>
      <Container sx={{ mb: 3 }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            mb: 3
          }}
        >
          <Typography
            variant='h2'
            sx={{
              fontSize: {
                sm: 30,
                xs: 25
              },
              color: '#444F56',
              fontFamily: 'Inter !important',
              fontWeight: 600
            }}
          >
            <Translations text='Your Shopping Bag' />
          </Typography>
          <Button
            variant='contained'
            color='primary'
            endIcon={<img src='/images/basket-white.svg' width={15} style={{ marginTop: -3 }} />}
            component={Link}
            href='/checkout'
            sx={{
              display: 'flex',
              width: {
                sm: 'unset',
                xs: '100%'
              },
              alignItems: 'center',
              borderRadius: 0,
              fontFamily: 'Inter !important',
              background: '#4C11D9',
              fontWeight: 600
            }}
          >
            <Translations text='Place My Order' sx={{ textTransform: 'uppercase' }} />
          </Button>
        </Box>
        <Divider />
        <Box sx={{ py: 3.5 }}>
          {cartProducts.length ? (
            <Box sx={{ background: '#F2F7FA', py: 4, px: 5 }}>
              <Box sx={{ display: 'flex', mb: 2 }}>
                <Typography
                  variant='h5'
                  sx={{ flex: 4, minWidth: 140, fontFamily: 'Inter !important', color: '#444F56', fontWeight: 600 }}
                >
                  {cartProducts.length} <Translations text='Items in cart' sx={{ textTransform: 'uppercase' }} />
                </Typography>
              </Box>
              {cartProducts.map((product, idx) => (
                <BasketItem key={idx} id={idx} product={product} mode={mode} />

                // <CartItem key={idx} id={idx} product={product} mode={mode} />
              ))}
              <Typography
                variant='h4'
                sx={{
                  textAlign: 'right',
                  fontFamily: 'Inter !important',
                  color: '#444F56',
                  mt: 5,
                  mb: 1,
                  fontWeight: 600
                }}
              >
                <Translations text='Total' />: {getSubTotal()} $
              </Typography>
            </Box>
          ) : (
            <Typography
              color='error'
              sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 100 }}
            >
              <Translations text='There is no products that added into basket.' />
            </Typography>
          )}
        </Box>
        <Divider />
        <Alert
          severity='warning'
          sx={{ my: 4, borderRadius: 0, '& .MuiAlert-icon': { backgroundColor: 'transparent' } }}
        >
          * <Translations text='Please note that subtotal is not including the shipping fees.' />
        </Alert>
        <Box
          sx={{
            display: 'flex',
            gap: 3,
            flexDirection: {
              sm: 'row',
              xs: 'column'
            },
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <Button
            variant='outlined'
            color='primary'
            component={Link}
            href='/home'
            sx={{
              borderRadius: 0,
              width: {
                sm: 'unset',
                xs: '100%'
              },
              color: '#38434C',
              fontFamily: 'Inter !important',
              borderColor: '#C2C2C2',
              background: '#F2F7FA',
              fontWeight: 600,
              '&:hover': {
                borderColor: '#C2C2C2'
              }
            }}
          >
            <Translations text='Continue Shopping' sx={{ textTransform: 'uppercase' }} />
          </Button>
          <Button
            variant='contained'
            color='primary'
            endIcon={<img src='/images/basket-white.svg' width={15} style={{ marginTop: -3 }} />}
            component={Link}
            href='/checkout'
            sx={{
              display: 'flex',
              width: {
                sm: 'unset',
                xs: '100%'
              },
              alignItems: 'center',
              borderRadius: 0,
              fontFamily: 'Inter !important',
              background: '#4C11D9',
              fontWeight: 600
            }}
          >
            <Translations text='Place My Order' sx={{ textTransform: 'uppercase' }} />
          </Button>
        </Box>
      </Container>
      <Newsletter />
      <Footer />
    </Fragment>
  )
}

Cart.getLayout = page => <UserLayout>{page}</UserLayout>
Cart.guestGuard = true

export default Cart
