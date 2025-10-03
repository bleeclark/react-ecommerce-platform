import { useState } from 'react'
import { Box, Container, Grid, Typography, FormControl, TextField, InputAdornment, IconButton } from '@mui/material'
import Icon from 'src/@core/components/icon'
import CustomChip from 'src/@core/components/mui/chip'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'
import Translations from 'src/layouts/components/Translations'
import { textTransform } from '@mui/system'

const Newsletter = () => {
  const [email, setEmail] = useState('')

  const handleNewsletter = async () => {
    if (email.trim() === '') {
      toast.error('Please enter your email address.')
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error('Please enter a valid email address.')
    } else {
      const { data } = await Http.post('/newsletter', { email })
      if (data.status) {
        toast.success(data.msg)
        setEmail('')
      } else {
        toast.error(data.msg)
      }
    }
  }

  return (
    <Box
      sx={{
        px: {
          md: 0,
          xs: 5
        },
        py: 6,
        backgroundColor: '#f4f4f4',
        minHeight: {
          sm: 400,
          xs: 340
        }
      }}
    >
      <Grid container spacing={15}>
        <Grid item md={2} sx={{ display: { md: 'flex', xs: 'none' } }}>
          <img src={'/images/newsletters/flower.jpg'} alt='flower' />
        </Grid>
        <Grid item lg={5} md={6}>
          <CustomChip
            label={
              <Box>
                #<Translations text='Newsletter' sx={{ textTransform: 'uppercase' }} />
              </Box>
            }
            sx={{ mt: { md: 12, xs: 3 }, mb: 3 }}
          />
          <Typography variant='h2' sx={{ mb: 5 }}>
            <Translations text='Subscribe' sx={{ textTransform: 'uppercase' }} />
            <br /> <Translations text='To our newsletter' sx={{ textTransform: 'uppercase' }} />
          </Typography>
          <FormControl fullWidth sx={{ mb: 5 }}>
            <TextField
              label={<Translations text='Email' sx={{ textTransform: 'uppercase' }} />}
              size='large'
              variant='standard'
              value={email}
              onChange={ev => setEmail(ev.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position='end'>
                    <IconButton onClick={handleNewsletter} sx={{ borderRadius: 3 }}>
                      <img src='/images/newsletters/arrow-right.svg' />
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
          </FormControl>
          <Typography>
            <Translations text='By subscribing to the written newsletter, you agree to the terms of use' />
          </Typography>
        </Grid>
        <Grid item lg={5} md={4} sx={{ display: { md: 'flex', xs: 'none' } }}>
          <img src={'/images/newsletters/cream.png'} alt='Cream' />
        </Grid>
      </Grid>
    </Box>
  )
}

export default Newsletter
