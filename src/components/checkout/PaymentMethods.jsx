import { useState, useEffect } from 'react'
import { Box, Accordion, AccordionSummary, AccordionDetails, Radio, Typography } from '@mui/material'
import Icon from 'src/@core/components/icon'
import { useTranslation } from 'react-i18next'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import StripeCheckoutForm from './StripeCheckoutForm'

const PaymentMethods = ({
  email,
  firstName,
  lastName,
  country,
  state,
  city,
  address,
  phone,
  products,
  amount,
  currency,
  clientSecret,
  stripePubKey,
  shippingMethod,
  methods,
  setClientSecret
}) => {
  const [activeMethod, setActiveMethod] = useState('stripe')
  const [stripePromise, setStripePromise] = useState('')
  const [stripeDiscount, setStripeDiscount] = useState(null)
  const [iranDiscount, setIranDiscount] = useState(null)

  useEffect(() => {
    if (stripePubKey) {
      setStripePromise(loadStripe(stripePubKey))
    }
  }, [stripePubKey])

  const appearance = {
    theme: 'stripe',
    variables: {
      colorPrimary: '#0570de',
      borderRadius: '5px',
      spacingUnit: '5px',
      fontSizeBase: '20px'
    },
    rules: {
      '.Label': {
        marginBottom: '10px'
      }
    }
  }

  const getActualTotal = type => {
    if (type === 'stripe') {
      if (stripeDiscount) {
        if (stripeDiscount.type === 'fixed') {
          return (amount - stripeDiscount.amount).toFixed(2)
        } else {
          return ((amount * (100 - stripeDiscount.amount)) / 100).toFixed(2)
        }
      } else {
        return amount.toFixed(2)
      }
    } else {
      if (iranDiscount) {
        if (iranDiscount.tyep === 'fixed') {
          return (amount - iranDiscount.amount).toFixed(2)
        } else {
          return ((amount * (100 - iranDiscount.amount)) / 100).toFixed(2)
        }
      } else {
        return amount.toFixed(2)
      }
    }
  }

  return (
    <Box>
      {methods.map((method, idx) => (
        <Accordion
          key={idx}
          expanded={activeMethod === method.value}
          onChange={() => setActiveMethod(method.value)}
          sx={{ mb: 5, boxShadow: 'none', border: '1px solid rgba(47, 43, 61, 0.16)', borderRadius: '0px !important' }}
        >
          <AccordionSummary>
            <Box sx={{ display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Radio checked={method.value === activeMethod} />
                <Typography variant='h5'>{method.label}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Icon icon='mdi:cart' fontSize={20} />
                <Typography variant='h5' component='span' sx={{ lineHeight: 1.0 }}>
                  {getActualTotal(method.value)} $
                </Typography>
              </Box>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            {method.value === 'stripe' ? (
              <Box>
                {clientSecret && stripePromise && (
                  <Elements
                    stripe={stripePromise}
                    options={{
                      clientSecret,
                      appearance
                    }}
                  >
                    <StripeCheckoutForm
                      email={email}
                      firstName={firstName}
                      lastName={lastName}
                      country={country}
                      state={state}
                      city={city}
                      address={address}
                      phone={phone}
                      currency={currency}
                      amount={amount}
                      products={products}
                      shippingMethod={shippingMethod}
                      discount={stripeDiscount}
                      clientSecret={clientSecret}
                      setDiscount={setStripeDiscount}
                      setClientSecret={setClientSecret}
                    />
                  </Elements>
                )}
              </Box>
            ) : (
              <Box></Box>
            )}
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  )
}

export default PaymentMethods
