import { useState, Fragment } from 'react'
import Head from 'next/head'
import UserLayout from 'src/layouts/UserLayout'
import {
  Container,
  Card,
  CardContent,
  Box,
  Grid,
  Typography,
  FormControl,
  TextField,
  InputLabel,
  Select,
  MenuItem,
  Button,
  CircularProgress
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import Newsletter from 'src/components/home/Newsletter'
import Footer from 'src/layouts/components/horizontal/Footer'
import PhoneInput from 'react-phone-input-2'
import Translations from 'src/layouts/components/Translations'
import Http from 'src/services/Http'
import { useSettings } from 'src/@core/hooks/useSettings'
import { toast } from 'react-toastify'
import 'react-phone-input-2/lib/material.css'
import { useRouter } from 'next/router'

const ContactUs = () => {
  const {
    settings: { direction }
  } = useSettings()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [reason, setReason] = useState('')
  const [message, setMessage] = useState('')

  const handleSendMessage = async () => {
    if (firstName.trim() === '') {
      toast.error('Please enter a first name.')
    } else if (lastName.trim() === '') {
      toast.error('Please enter a last name.')
    } else if (email.trim() === '') {
      toast.error('Please enter an email.')
    } else if (phone.trim() === '') {
      toast.error('Please enter a phone number.')
    } else if (reason.trim() === '') {
      toast.error('Please enter a reason.')
    } else {
      try {
        setLoading(true)

        const { data } = await Http.post('/contact', {
          firstName,
          lastName,
          email,
          phone,
          reason,
          message
        })

        if (data.status) {
          toast.success(data.msg)
          router.push('/contact-confirmation')
        } else {
          toast.error(data.msg)
        }
      } catch (err) {
        toast.error(err.message)
      } finally {
        setLoading(false)
      }
    }
  }

  return (
    <Fragment>
      <Head>
        <meta http-equiv='Content-Language' content='ar' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta
          name='description'
          content='تواصل معنا. معلومات الاتصال مع أنتي أجمل للإجابة على أسئلتك. نموذج الاتصال ومعلومات الاتصال.'
        />
        <meta name='keywords' content='أنتي أجمل، تواصل معنا، معلومات الاتصال، نموذج الاتصال' />
        <title>تواصل معنا - أنتي أجمل</title>
      </Head>
      <Container sx={{ py: 5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Card sx={{ maxWidth: 750 }}>
          <CardContent sx={{ p: 8 }}>
            <Typography variant='h2' sx={{ mb: 3 }}>
              <Translations text='Customer Support Center' /> 24/7
            </Typography>
            <Typography variant='h6'>
              <Translations text='Fill out this form to get in touch with our expert team.' />
            </Typography>
            <Box sx={{ py: 1, display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'center', mb: 4 }}>
              <Typography sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Icon icon='tabler:square-filled' /> <span>info@luxeglow.vip</span>
              </Typography>
              <Typography sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Icon icon='tabler:square-filled' /> <span>business@luxeglow.vip</span>
              </Typography>
            </Box>
            <Grid container spacing={5}>
              <Grid item md={6} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    label={<Translations text='First Name' />}
                    value={firstName}
                    onChange={ev => setFirstName(ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item md={6} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    label={<Translations text='Last Name' />}
                    value={lastName}
                    onChange={ev => setLastName(ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item md={6} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    type='email'
                    label={<Translations text='Email' />}
                    value={email}
                    onChange={ev => setEmail(ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item md={6} xs={12}>
                <FormControl fullWidth sx={{ direction: 'rtl' }}>
                  <PhoneInput
                    country='us'
                    specialLabel=''
                    value={phone}
                    containerClass='contact-phone-input'
                    inputStyle={{
                      borderRadius: '8px',
                      padding: '25.5px 14px 25.5px 60px'
                    }}
                    buttonStyle={{
                      borderTopLeftRadius: '8px',
                      borderBottomLeftRadius: '8px'
                    }}
                    onChange={phone => setPhone(phone)}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth sx={{ mb: 5 }}>
                  <InputLabel>
                    <Translations text='Reason for Inquiry' />
                  </InputLabel>
                  <Select
                    label={<Translations text='Reason for Inquiry' />}
                    value={reason}
                    onChange={ev => setReason(ev.target.value)}
                  >
                    <MenuItem value='help'>
                      <Translations text='Help with a product' />
                    </MenuItem>
                    <MenuItem value='track'>
                      <Translations text='Tracking my order' />
                    </MenuItem>
                    <MenuItem value='market'>
                      <Translations text='Marketing' />
                    </MenuItem>
                    <MenuItem value='press'>
                      <Translations text='Press' />
                    </MenuItem>
                    <MenuItem value='new'>
                      <Translations text='New Business' />
                    </MenuItem>
                    <MenuItem value='other'>
                      <Translations text='Other' />
                    </MenuItem>
                  </Select>
                </FormControl>
                <FormControl fullWidth sx={{ mb: 6 }}>
                  <TextField
                    label={<Translations text='Message' />}
                    multiline
                    minRows={6}
                    value={message}
                    onChange={ev => setMessage(ev.target.value)}
                  />
                </FormControl>
                <Button
                  variant='contained'
                  size='large'
                  color='secondary'
                  disabled={loading}
                  sx={{ width: '100%', py: 4, background: '#333', '&:hover': { background: '#222' } }}
                  onClick={handleSendMessage}
                >
                  {loading && <CircularProgress size={20} sx={{ mr: 4, color: '#ffffff' }} />}{' '}
                  <span sx={{ textTransform: 'upper-case' }}>
                    <Translations text='Submit' />
                  </span>
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
      <Newsletter />
      <Footer />
    </Fragment>
  )
}

ContactUs.getLayout = page => <UserLayout>{page}</UserLayout>
ContactUs.guestGuard = true

export default ContactUs
