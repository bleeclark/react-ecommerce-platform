import { Fragment, useState, useEffect } from 'react'
import Head from 'next/head'
import { useSettings } from 'src/@core/hooks/useSettings'
import { Box, Container, Grid, Card, CardContent, Typography, Skeleton } from '@mui/material'
import UserLayout from 'src/layouts/UserLayout'
import Newsletter from 'src/components/home/Newsletter'
import Footer from 'src/layouts/components/horizontal/Footer'
import { useTranslation } from 'react-i18next'
import Translations from 'src/layouts/components/Translations'
import { loadStripe } from '@stripe/stripe-js'
import Http from 'src/services/Http'
import { Country } from 'country-state-city'
import { toast } from 'react-toastify'

const Thankyou = () => {
  const {
    settings: { mode }
  } = useSettings()
  const { i18n, t } = useTranslation()
  const orderId = new URLSearchParams(window.location.search).get('order_id')
  const clientSecret = new URLSearchParams(window.location.search).get('payment_intent_client_secret')
  const [order, setOrder] = useState(null)

  useEffect(() => {
    if (orderId) {
      fetchOrder()
      confirmPayment()
    }
  }, [orderId])

  useEffect(() => {}, [])

  const fetchOrder = async () => {
    const { data } = await Http.get(`/orders/${orderId}`)
    setOrder(data)
  }

  const confirmPayment = async () => {
    const { data } = await Http.get('/checkout/stripe-pubkey')
    const stripePromise = loadStripe(data)
    if (!clientSecret) {
      toast.error('Payment proceed is failed.')

      return
    } else {
      stripePromise.then(stripe => {
        stripe.retrievePaymentIntent(clientSecret).then(async ({ paymentIntent }) => {
          switch (paymentIntent.status) {
            case 'succeeded':
              await Http.put(`/orders/${orderId}`, {
                isPaid: true
              })
            case 'processing':
              break
            default:
              toast.error('Unexpected error occured while processing payment. Please try order again.')
              await Http.delete(`/orders/${orderId}`)
              break
          }
        })
      })
    }
  }

  return (
    <Fragment>
      <Head>
        <meta http-equiv='Content-Language' content='ar' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta
          name='description'
          content='تأكيد الطلب على أنتي أجمل. استعرض تفاصيل الطلب، رقم الطلب، والتأكيد النهائي للشراء.'
        />
        <meta name='keywords' content='أنتي أجمل، تأكيد الطلب، شراء عبر الإنترنت، طلب' />
        <title>تأكيد الطلب - أنتي أجمل</title>
      </Head>
      <Container sx={{ py: 5, mb: 3 }}>
        {order ? (
          <Grid container spacing={8}>
            <Grid item md={6} xs={12}>
              <Typography
                variant='h3'
                sx={{ mb: 5, color: '#444F56', fontFamily: 'Inter !important', fontSize: 40, fontWeight: 600 }}
              >
                <Translations text='Thank you for your order' />
              </Typography>
              <Box>
                <Typography
                  variant='h5'
                  sx={{ fontFamily: 'Inter !important', fontSize: 20, color: '#444F56', fontWeight: 600 }}
                >
                  <Translations text='Order Number' />
                </Typography>
                <Typography
                  sx={{ fontFamily: 'Inter !important', fontSize: 20, color: '#444F56', fontWeight: 600, mb: 4 }}
                >
                  {order._id}
                </Typography>
                <Typography
                  variant='h5'
                  sx={{ fontFamily: 'Inter !important', fontSize: 20, color: '#444F56', fontWeight: 600 }}
                >
                  <Translations text='Delivery Address' />
                </Typography>
                <Typography
                  sx={{ fontFamily: 'Inter !important', fontSize: 20, color: '#444F56', fontWeight: 600, mb: 4 }}
                >
                  {order.address}, {order.city}, {Country.getCountryByCode(order.country).name}
                </Typography>
                <Typography sx={{ fontFamily: 'Inter !important', fontSize: 20, color: '#444F56', mb: 4 }}>
                  <Translations text='An order confirmation email will be sent to your email' />: {order.email}
                </Typography>
                <Box
                  sx={{
                    border: theme => `1px solid ${theme.palette.divider}`,
                    p: 4,
                    backgroundColor: mode === 'light' ? '#fff' : '#2f3248',
                    minHeight: 235
                  }}
                >
                  <Typography sx={{ fontFamily: 'Inter !important', fontSize: 20, color: '#444F56', mb: 4 }}>
                    <Translations text='Dear' /> {order.firstName} {order.LastName}
                  </Typography>
                  <Typography sx={{ fontFamily: 'Inter !important', fontSize: 20, color: '#444F56', mb: 4 }}>
                    <Translations text='Your order has been received successfully and will be shipped to you as soon as possible. We are committed to delivering your order promptly and will do our utmost to expedite the process.' />
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item md={6} xs={12}>
              <Card
                sx={{ backgroundColor: mode === 'light' ? '#F2F7FA' : '#2f3248', borderRadius: 0, boxShadow: 'none' }}
              >
                <CardContent>
                  <Typography
                    variant='h4'
                    sx={{ mb: 4, fontFamily: 'Inter !important', color: '#444F56', fontWeight: 600 }}
                  >
                    <Translations text='Order Summary' />
                  </Typography>
                  <Typography variant='h6' sx={{ mb: 2, fontFamily: 'Inter !important', color: '#444F56' }}>
                    {order.products.length} <Translations text='Items in cart' sx={{ textTransform: 'uppercase' }} />
                  </Typography>
                  <Box>
                    {order.products.map((product, idx) => (
                      <Box
                        key={idx}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          mb: 2,
                          gap: 2,
                          background: '#fff',
                          border: theme => `1px solid ${theme.palette.divider}`
                        }}
                      >
                        <img
                          src={`/uploads/products/${product.images[0]}`}
                          style={{ width: 90, height: 90, objectFit: 'cover' }}
                        />
                        <Box>
                          <Typography variant='h6' sx={{ mb: 1.5, color: '#38434C', fontSize: 16 }}>
                            {i18n.language === 'en' ? product.enName : product.irName}
                          </Typography>
                          <Typography variant='h6' sx={{ mb: 1.5, color: '#38434C', fontSize: 16 }}>
                            {t('Qty')}: {product.qty}
                          </Typography>
                          <Typography variant='h6' sx={{ color: '#38434C', fontSize: 16 }}>
                            {product.sizes.find(size => size.size === product.size).discountedPrice > 0
                              ? product.sizes.find(size => size.size === product.size).discountedPrice.toFixed(2)
                              : product.sizes.find(size => size.size === product.size).sellPrice.toFixed(2)}{' '}
                            $
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  my: 4
                }}
              >
                <Typography
                  variant='h4'
                  sx={{ fontSize: 20, color: '#444F56', fontFamily: 'Inter !important', fontWeight: 600 }}
                >
                  <Translations text='Order Total' />
                </Typography>
                <Typography sx={{ fontSize: 20, color: '#444F56', fontFamily: 'Inter !important', fontWeight: 600 }}>
                  {order.paidPrice.toFixed(2)} $
                </Typography>
              </Box>
            </Grid>
          </Grid>
        ) : (
          <Box>
            <Skeleton variant='rectangular' height={40} sx={{ mb: 4 }} />
            <Skeleton variant='rectangular' height={40} sx={{ mb: 4 }} />
            <Skeleton variant='rectangular' height={150} sx={{ mb: 4 }} />
            <Skeleton variant='rectangular' height={20} sx={{ mb: 4 }} />
            <Skeleton variant='rectangular' height={20} sx={{ mb: 4 }} />
            <Skeleton variant='rectangular' height={20} sx={{ mb: 4 }} />
            <Skeleton variant='rectangular' height={20} sx={{ mb: 4 }} />
            <Skeleton variant='rectangular' sx={{ width: '50%', mb: 4 }} height={20} />
            <Skeleton variant='rectangular' sx={{ width: '50%' }} height={20} />
          </Box>
        )}
      </Container>
      <Newsletter />
      <Footer />
    </Fragment>
  )
}

Thankyou.getLayout = page => <UserLayout>{page}</UserLayout>
Thankyou.guestGuard = true

export default Thankyou
