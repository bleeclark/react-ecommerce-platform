import { useState, useEffect } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Divider,
  Grid,
  Box,
  FormControl,
  TextField,
  Typography,
  CircularProgress,
  Button
} from '@mui/material'
import AdminLayout from 'src/layouts/AdminLayout'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'

const Settings = () => {
  const [loading, setLoading] = useState(false)
  const [PAYPING_API_KEY, setPAYPING_API_KEY] = useState('')
  const [STRIPE_PUBLIC_KEY, setSTRIPE_PUBLIC_KEY] = useState('')
  const [STRIPE_SECRET_KEY, setSTRIPE_SECRET_KEY] = useState('')
  const [SENDGRID_API_KEY, setSENDGRID_API_KEY] = useState('')
  const [SENDGRID_USER, setSENDGRID_USER] = useState('')
  const [TWILIO_API_KEY, setTWILIO_API_KEY] = useState('')
  const [TWILIO_SECRET_KEY, setTWILIO_SECRET_KEY] = useState('')
  const [TWILIO_PHONE, setTWILIO_PHONE] = useState('')

  useEffect(() => {
    fetchSetting()
  }, [])

  const fetchSetting = async () => {
    const { data } = await Http.get('/admin/settings')
    setPAYPING_API_KEY(data.PAYPING_API_KEY)
    setSTRIPE_PUBLIC_KEY(data.STRIPE_PUBLIC_KEY)
    setSTRIPE_SECRET_KEY(data.STRIPE_SECRET_KEY)
    setSENDGRID_API_KEY(data.SENDGRID_API_KEY)
    setSENDGRID_USER(data.SENDGRID_USER)
    setTWILIO_API_KEY(data.TWILIO_API_KEY)
    setTWILIO_SECRET_KEY(data.TWILIO_SECRET_KEY)
    setTWILIO_PHONE(data.TWILIO_PHONE)
  }

  const handleUpdateSetting = async () => {
    if (PAYPING_API_KEY.trim() === '') {
      toast.error('Please enter a payping api key.')
    } else if (STRIPE_PUBLIC_KEY.trim() === '') {
      toast.error('Please enter a stripe publishable key.')
    } else if (STRIPE_SECRET_KEY.trim() === '') {
      toast.error('Please enter a stripe secret key.')
    } else if (SENDGRID_API_KEY.trim() === '') {
      toast.error('Please enter a sendgrid api key.')
    } else if (SENDGRID_USER.trim() === '') {
      toast.error('Please enter a sendgrid user.')
    } else if (TWILIO_API_KEY.trim() === '') {
      toast.error('Please enter a twilio api key.')
    } else if (TWILIO_SECRET_KEY.trim() === '') {
      toast.error('Please enter a twilio secret key.')
    } else if (TWILIO_PHONE.trim() === '') {
      toast.error('Please enter a twilio phone.')
    } else {
      try {
        setLoading(true)

        const { data } = await Http.post('/admin/settings', {
          PAYPING_API_KEY,
          STRIPE_PUBLIC_KEY,
          STRIPE_SECRET_KEY,
          SENDGRID_API_KEY,
          SENDGRID_USER,
          TWILIO_API_KEY,
          TWILIO_SECRET_KEY,
          TWILIO_PHONE
        })
        if (data.status) {
          toast.success(data.msg)
        } else {
          toast.error(data.msg)
        }
      } catch (err) {
        toast.error(err.message)
      } finally {
        setTimeout(() => setLoading(false), 500)
      }
    }
  }
  
return (
    <Card>
      <CardHeader title={<Typography variant='h4'>Settings</Typography>} />
      <Divider />
      <CardContent>
        <Grid container spacing={6}>
          <Grid item lg={4} md={6} sm={12}>
            <FormControl fullWidth>
              <TextField
                label='Payping Api Key'
                value={PAYPING_API_KEY}
                onChange={ev => setPAYPING_API_KEY(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item lg={4} md={6} sm={12}>
            <FormControl fullWidth>
              <TextField
                label='Stripe Public Key'
                value={STRIPE_PUBLIC_KEY}
                onChange={ev => setSTRIPE_PUBLIC_KEY(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item lg={4} md={6} sm={12}>
            <FormControl fullWidth>
              <TextField
                label='Stripe Secret Key'
                value={STRIPE_SECRET_KEY}
                onChange={ev => setSTRIPE_SECRET_KEY(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item lg={4} md={6} sm={12}>
            <FormControl fullWidth>
              <TextField
                label='Sendgrid API Key'
                value={SENDGRID_API_KEY}
                onChange={ev => setSENDGRID_API_KEY(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item lg={4} md={6} sm={12}>
            <FormControl fullWidth>
              <TextField
                label='Sendgrid User Email'
                value={SENDGRID_USER}
                onChange={ev => setSENDGRID_USER(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item lg={4} md={6} sm={12}>
            <FormControl fullWidth>
              <TextField
                label='Twilio API Key'
                value={TWILIO_API_KEY}
                onChange={ev => setTWILIO_API_KEY(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item lg={4} md={6} sm={12}>
            <FormControl fullWidth>
              <TextField
                label='Twilio Secret Key'
                value={TWILIO_SECRET_KEY}
                onChange={ev => setTWILIO_SECRET_KEY(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item lg={4} md={6} sm={12}>
            <FormControl fullWidth>
              <TextField
                label='Twilio Phone Number'
                value={TWILIO_PHONE}
                onChange={ev => setTWILIO_PHONE(ev.target.value)}
              />
            </FormControl>
          </Grid>
        </Grid>
        <Divider sx={{ my: 6 }} />
        <Box sx={{ textAlign: 'right' }}>
          <Button size='large' disabled={loading} variant='contained' onClick={handleUpdateSetting}>
            {loading && <CircularProgress size={18} color='secondary' sx={{ mr: 2 }} />} Update
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}

Settings.getLayout = page => <AdminLayout>{page}</AdminLayout>
Settings.authGuard = true

export default Settings
