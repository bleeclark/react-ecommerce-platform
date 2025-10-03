import { useState, useEffect, Fragment } from 'react'
import Head from 'next/head'
import UserLayout from 'src/layouts/UserLayout'
import {
  Container,
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  FormControl,
  TextField,
  Autocomplete,
  Divider
} from '@mui/material'
import { useSettings } from 'src/@core/hooks/useSettings'
import { useAuth } from 'src/hooks/useAuth'
import { Country } from 'country-state-city'
import { styled } from '@mui/material/styles'
import PhoneInput from 'react-phone-input-2'
import ShippingRadio from 'src/components/checkout/ShippingRadio'
import PaymentMethods from 'src/components/checkout/PaymentMethods'
import BasketItem from 'src/components/BasketItem'
import Newsletter from 'src/components/home/Newsletter'
import Footer from 'src/layouts/components/horizontal/Footer'
import Translations from 'src/layouts/components/Translations'
import { useTranslation } from 'react-i18next'
import Http from 'src/services/Http'

const FlexBox = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginTop: 5,
  marginBottom: 5
})

const Checkout = () => {
  const {
    settings: { mode }
  } = useSettings()
  const { i18n, t } = useTranslation()
  const { cartProducts } = useAuth()
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [countries, setCountries] = useState([])
  const [country, setCountry] = useState(null)
  const [state, setState] = useState('')
  const [city, setCity] = useState('')
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [deliveryOptions, setDeliveryOptions] = useState([])
  const [shippingMethod, setShippingMethod] = useState('')
  const [stripePubKey, setStripePubKey] = useState('')
  const [clientSecret, setClientSecret] = useState('')

  const paymentMethods = [
    {
      value: 'stripe',
      label: t('CREDIT CARD')
    }
  ]

  useEffect(() => {
    prepareCheckout()
  }, [cartProducts])

  useEffect(() => {
    setCountries(Country.getAllCountries())
  }, [])

  const prepareCheckout = async () => {
    const total = getSubTotal()
    if (total > 0) {
      const { data } = await Http.post('/checkout/prepare', {
        amount: getSubTotal()
      })

      setClientSecret(data.clientSecret)
      setStripePubKey(data.stripePubKey)
      setDeliveryOptions(data.deliveryOptions)
      setShippingMethod(data.deliveryOptions.length && data.deliveryOptions[0]._id)
    }
  }

  const handleShippingMethod = method => {
    setShippingMethod(method)
  }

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

  const getTotal = () => {
    let total = 0
    cartProducts.forEach(product => {
      const size = product.sizes.find(size => size.size === product.size)
      if (size.discountedPrice > 0) {
        total += size.discountedPrice * product.qty
      } else {
        total += size.sellPrice * product.qty
      }
    })

    if (shippingMethod) {
      let option = deliveryOptions.find(option => option._id === shippingMethod)
      total += option.price
    }

    return total.toFixed(2)
  }

  const getShippingMethodName = id => {
    let option = deliveryOptions.find(option => option._id === id)

    return option ? (i18n.language === 'en' ? option.enName : option.irName) : t('Pending section of shipping method')
  }

  const getShippingPrice = id => {
    let option = deliveryOptions.find(option => option._id === id)

    return option && option.price ? `${option.price.toFixed(2)} $` : t('Free')
  }

  return (
    <Fragment>
      <Head>
        <meta http-equiv='Content-Language' content='ar' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta
          name='description'
          content='صفحة الدفع على أنتي أجمل. أدخل معلومات الحساب، اختر طريقة الدفع، وأكد الطلب النهائي.'
        />
        <meta name='keywords' content='أنتي أجمل، الدفع، شراء عبر الإنترنت، الدفع' />
        <title>أنتي أجمل - بيع منتجات التجميل من أشهر العلامات التجارية الفاخرة</title>
      </Head>
      <Container>
        <Grid container spacing={6}>
          <Grid item md={6} xs={12}>
            <Card
              sx={{
                mb: 5,
                overflow: 'visible',
                backgroundColor: mode === 'light' ? '#fff' : '#2f3248',
                borderRadius: 0,
                boxShadow: 'none',
                border: '1px solid #B4CFDA'
              }}
            >
              <CardContent>
                <Typography
                  variant='h4'
                  sx={{ mb: 5, color: '#444F56', fontFamily: 'Inter !important', fontWeight: 'bold' }}
                >
                  <Translations text='Shipping Address' sx={{ textTransform: 'uppercase' }} />
                </Typography>
                <FormControl fullWidth sx={{ mb: 5 }}>
                  <TextField
                    size='small'
                    label={t('Email')}
                    value={email}
                    onChange={ev => setEmail(ev.target.value)}
                    sx={{ '& .MuiInputBase-root': { borderRadius: 0 } }}
                  />
                </FormControl>
                <Grid container spacing={5}>
                  <Grid item md={6} xs={12}>
                    <FormControl fullWidth>
                      <TextField
                        size='small'
                        label={t('First Name')}
                        value={firstName}
                        onChange={ev => setFirstName(ev.target.value)}
                        sx={{ '& .MuiInputBase-root': { borderRadius: 0 } }}
                      />
                    </FormControl>
                  </Grid>
                  <Grid item md={6} xs={12}>
                    <FormControl fullWidth>
                      <TextField
                        size='small'
                        label={t('Last Name')}
                        value={lastName}
                        onChange={ev => setLastName(ev.target.value)}
                        sx={{ '& .MuiInputBase-root': { borderRadius: 0 } }}
                      />
                    </FormControl>
                  </Grid>
                  <Grid item md={6} xs={12}>
                    <FormControl fullWidth>
                      <Autocomplete
                        value={country}
                        options={countries}
                        getOptionLabel={option => option.name}
                        onChange={(ev, val) => setCountry(val)}
                        sx={{ '& .MuiInputBase-root': { borderRadius: 0 } }}
                        renderInput={params => <TextField {...params} size='small' label={t('Country')} />}
                      />
                    </FormControl>
                  </Grid>
                  <Grid item md={6} xs={12}>
                    <FormControl fullWidth>
                      <TextField
                        value={state}
                        size='small'
                        label={t('State')}
                        onChange={ev => setState(ev.target.value)}
                        sx={{ '& .MuiInputBase-root': { borderRadius: 0 } }}
                      />
                    </FormControl>
                  </Grid>
                  <Grid item md={6} xs={12}>
                    <FormControl fullWidth>
                      <TextField
                        value={city}
                        label={t('City')}
                        size='small'
                        onChange={ev => setCity(ev.target.value)}
                        sx={{ '& .MuiInputBase-root': { borderRadius: 0 } }}
                      />
                    </FormControl>
                  </Grid>
                  <Grid item md={6} xs={12}>
                    <FormControl fullWidth>
                      <TextField
                        size='small'
                        label={t('Address')}
                        value={address}
                        onChange={ev => setAddress(ev.target.value)}
                        sx={{ '& .MuiInputBase-root': { borderRadius: 0 } }}
                      />
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <FormControl fullWidth sx={{ direction: 'rtl' }}>
                      <PhoneInput
                        country={'gb'}
                        value={phone}
                        onChange={phone => setPhone(phone)}
                        inputStyle={{ borderRadius: 0 }}
                      />
                    </FormControl>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            <Card
              sx={{
                mb: 5,
                overflow: 'visible',
                backgroundColor: mode === 'light' ? '#fff' : '#2f3248',
                borderRadius: 0,
                boxShadow: 'none',
                border: '1px solid #B4CFDA'
              }}
            >
              <CardContent>
                <Typography
                  variant='h4'
                  sx={{ mb: 5, color: '#444F56', fontFamily: 'Inter !important', fontWeight: 'bold' }}
                >
                  <Translations text='Shipping Method' sx={{ textTransform: 'uppercase' }} />
                </Typography>
                <Box>
                  {deliveryOptions.map((deliveryOption, idx) => (
                    <ShippingRadio
                      key={idx}
                      name='shipping-methond-radio'
                      data={deliveryOption}
                      selected={shippingMethod}
                      onChange={handleShippingMethod}
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
            <Card
              sx={{
                mb: 5,
                overflow: 'visible',
                backgroundColor: mode === 'light' ? '#fff' : '#2f3248',
                borderRadius: 0,
                boxShadow: 'none',
                border: '1px solid #B4CFDA'
              }}
            >
              <CardContent>
                <Typography
                  variant='h4'
                  sx={{ mb: 5, color: '#444F56', fontFamily: 'Inter !important', fontWeight: 'bold' }}
                >
                  <Translations text='Payment Method' sx={{ textTransform: 'uppercase' }} />
                </Typography>
                <Box>
                  <PaymentMethods
                    email={email}
                    firstName={firstName}
                    lastName={lastName}
                    country={country}
                    state={state}
                    city={city}
                    address={address}
                    phone={phone}
                    shippingMethod={shippingMethod}
                    stripePubKey={stripePubKey}
                    clientSecret={clientSecret}
                    products={cartProducts}
                    amount={Number(getTotal())}
                    currency='gbp'
                    methods={paymentMethods}
                    setClientSecret={val => setClientSecret(val)}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item md={6} xs={12}>
            <Card
              sx={{
                mb: 5,
                overflow: 'visible',
                backgroundColor: '#F2F7FA',
                borderRadius: 0,
                boxShadow: 'none'
              }}
            >
              <CardContent>
                <Typography
                  variant='h4'
                  sx={{ mb: 3, color: '#444F56', fontFamily: 'Inter !important', fontWeight: 'bold' }}
                >
                  <Translations text='Order Summary' sx={{ textTransform: 'uppercase' }} />
                </Typography>
                <Box>
                  <Typography sx={{ mb: 2, color: '#444F56', fontFamily: 'Inter !important' }}>
                    {cartProducts.length} <Translations text='Items in cart' sx={{ textTransform: 'uppercase' }} />
                  </Typography>
                  {cartProducts.map((product, idx) => (
                    <BasketItem key={idx} id={idx} product={product} />
                  ))}
                </Box>
              </CardContent>
            </Card>
            <FlexBox>
              <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                <Translations text='Subtotal' />
              </Typography>
              <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                {getSubTotal()} $
              </Typography>
            </FlexBox>
            <FlexBox>
              <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                <Translations text='Shipping' />
              </Typography>
              <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                {getShippingMethodName(shippingMethod)}
              </Typography>
            </FlexBox>
            <FlexBox>
              <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                <Translations text='Discount' />
              </Typography>
              <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                {getShippingPrice(shippingMethod)}
              </Typography>
            </FlexBox>
            <Divider />
            <FlexBox>
              <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                <Translations text='Order Total' />
              </Typography>
              <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                {getTotal()} $
              </Typography>
            </FlexBox>
            <Box sx={{ mt: 5 }}>
              <Typography
                variant='h4'
                sx={{ mb: 3, color: '#444F56', fontWeight: 600, fontFamily: 'Inter !important' }}
              >
                <Translations text='Shipping Address' sx={{ textTransform: 'uppercase' }} />
              </Typography>
              {!address && !city && !country && !phone ? (
                <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                  <Translations text='Pending section of shipping address' />
                </Typography>
              ) : (
                <Fragment>
                  <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                    {address}
                  </Typography>
                  <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                    {city}
                  </Typography>
                  <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                    {country && country.isoCode}
                  </Typography>
                  <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                    {phone}
                  </Typography>
                </Fragment>
              )}
            </Box>
            <Box sx={{ mt: 5 }}>
              <Typography
                variant='h4'
                sx={{ mb: 3, color: '#444F56', fontFamily: 'Inter !important', fontWeight: 600 }}
              >
                <Translations text='Shipping Method' sx={{ textTransform: 'uppercase' }} />
              </Typography>
              <FlexBox>
                <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                  {getShippingMethodName(shippingMethod)}
                </Typography>
                <Typography variant='h5' sx={{ color: '#444F56', fontFamily: 'Inter !important' }}>
                  {getShippingPrice(shippingMethod)}
                </Typography>
              </FlexBox>
            </Box>
          </Grid>
        </Grid>
      </Container>
      <Newsletter />
      <Footer />
    </Fragment>
  )
}

Checkout.getLayout = page => <UserLayout>{page}</UserLayout>
Checkout.guestGuard = true

export default Checkout
