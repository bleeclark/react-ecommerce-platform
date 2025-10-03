import { useState, useEffect } from 'react'
import { CardNumberElement, CardCvcElement, CardExpiryElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { Box, FormControl, TextField, InputAdornment, Button } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import Icon from 'src/@core/components/icon'
import { useTranslation } from 'react-i18next'
import Translations from 'src/layouts/components/Translations'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'

const CheckoutForm = ({
  email,
  firstName,
  lastName,
  country,
  state,
  city,
  address,
  phone,
  amount,
  products,
  discount,
  shippingMethod,
  clientSecret,
  setDiscount,
  setClientSecret
}) => {
  const { t } = useTranslation()
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const [discountCode, setDiscountCode] = useState('')

  useEffect(() => {
    if (discountCode === '') {
      setDiscount(null)
    }
  }, [discountCode])

  const handleApplyDiscountCode = async () => {
    if (discountCode.trim() === '') {
      toast.error('Please enter a discount code.')
    } else {
      const { data } = await Http.post('/checkout/discount', {
        amount: amount,
        code: discountCode
      })

      if (data.status) {
        setDiscount(data.discount)
        setClientSecret(data.clientSecret)
        toast.success('Successfully applied.')
      } else {
        toast.error(data.msg)
      }
    }
  }

  const getPaidPrice = () => {
    if (discount) {
      if (discount.type === 'fixed') {
        return amount - discount.amount
      } else {
        return amount * (100 - discount.amount) / 100
      }
    } else {
      return amount;
    }
  }

  const getBoughtPrice = () => {
    let price = 0;
    products.forEach((product) => {
      const size = product.sizes.find(size => size.size === product.size);
      price = size.boughtPrice * product.qty;
    });
    
return price;
  }

  const getProfit = () => {
    return getPaidPrice() - getBoughtPrice();
  }

  const handleCheckout = async ev => {
    ev.preventDefault()
    if (!stripe || !elements) return

    if (email.trim() === '') {
      toast.error('Please enter a email for shipping.')
    } else if (firstName.trim() === '') {
      toast.error('Please enter a first name for shipping.')
    } else if (lastName.trim() === '') {
      toast.error('Please enter a last name for shipping.')
    } else if (!country) {
      toast.error('Please choose a country for shipping.')
    } else if (city.trim() === '') {
      toast.error('Please enter a city name for shipping.');
    } else if (address.trim() === '') {
      toast.error('Please enter a address for shipping.');
    } else if (phone.trim() === '') {
      toast.error('Please enter a phone number for shipping.');
    } else {
      setLoading(true)

      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardNumberElement)
        }
      });
      if (error) {
        toast.error(error.message);
      } else if (paymentIntent.status === 'succeeded') {
        const { data } = await Http.post('/orders', {
          email,
          firstName,
          lastName,
          country: country.isoCode,
          state: state,
          city: city,
          address,
          phone,
          discount: discount ?? null,
          paidPrice: getPaidPrice(),
          boughtPrice: getBoughtPrice(),
          profit: getProfit(),
          shippingMethod,
          paymentMethod: "stripe",
          products: products
        });
        if (data.status) {
          localStorage.removeItem('cartProducts');
          window.location.href = `/thankyou?order_id=${data.order._id}&payment_intent_client_secret=${clientSecret}`;
        } else {
          toast.error(data.msg);
        }
      }
    }
  }

  return (
    <Box component='form' onSubmit={handleCheckout}>
      <FormControl fullWidth sx={{ mb: 5 }}>
        <CardNumberElement
          className='card-number-element'
          options={{
            showIcon: true,
            iconStyle: 'default',
            style: {
              base: {
                fontSize: '18px'
              }
            }
          }}
        />
      </FormControl>
      <FormControl fullWidth sx={{ mb: 5 }}>
        <CardExpiryElement
          className='card-expiry-element'
          options={{
            showIcon: true,
            style: {
              base: {
                fontSize: '18px'
              }
            }
          }}
        />
      </FormControl>
      <FormControl fullWidth sx={{ mb: 5 }}>
        <CardCvcElement
          className='card-cvc-element'
          options={{
            showIcon: true,
            style: {
              base: {
                fontSize: '18px'
              }
            }
          }}
        />
      </FormControl>
      <FormControl fullWidth>
        <TextField
          placeholder={t('Enter gift card or discount code')}
          value={discountCode}
          size='small'
          onChange={ev => setDiscountCode(ev.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <Icon icon='uil:tag' color='#444F56' />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position='end'>
                <Button
                  type='button'
                  color='primary'
                  sx={{ color: '#00579f', fontFamily: 'Inter !important', fontWeight: 'bold' }}
                  onClick={handleApplyDiscountCode}
                >
                  <Translations text='Apply' />
                </Button>
              </InputAdornment>
            )
          }}
          sx={{
            mb: 5,
            '& .MuiInputBase-root': {
              color: '#444F56',
              py: 1,
              borderRadius: 0,
              border: '2px solid #4C11D9',
              boxShadow: 'none !important'
            },
            '& .MuiInputBase-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: 'rgba(47, 43, 61, 0.28)',
              borderWidth: '1px'
            }
          }}
        />
      </FormControl>
      <LoadingButton
        disabled={loading || !stripe}
        sx={{
          '&.MuiButtonBase-root': {
            backgroundColor: '#4C11D9',
            textTransform: 'uppercase',
            borderRadius: 0,
            width: '100%',
            padding: 3
          },
          '&.Mui-disabled': {
            backgroundColor: 'rgba(47, 43, 61, 0.12)'
          }
        }}
        size='large'
        variant='contained'
        color='primary'
        loading={loading}
        loadingPosition='start'
        startIcon={<Icon icon='mdi:payment' />}
        type='Submit'
      >
        {t('Place My Order')} ({getPaidPrice().toFixed(2)} $)
      </LoadingButton>
    </Box>
  )
}

export default CheckoutForm
