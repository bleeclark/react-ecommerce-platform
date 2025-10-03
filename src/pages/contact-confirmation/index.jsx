import { useState } from 'react'
import Head from 'next/head'
import UserLayout from 'src/layouts/UserLayout'
import { Container, Card, CardContent, Typography, Box, Button } from '@mui/material'
import Link from 'next/link'
import Icon from 'src/@core/components/icon'
import { useTranslation } from 'react-i18next'

const ContactConfirmation = () => {
  const { t } = useTranslation()

  return (
    <Container
      sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 200px)' }}
    >
      <Head>
        <meta http-equiv='Content-Language' content='ar' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta name='description' content='تم إرسال رسالتك بنجاح. شكراً لتواصلك مع أنتي أجمل.' />
        <meta name='keywords' content='أنتي أجمل، تواصل معنا، إرسال ناجح' />
        <title>تم إرسال الرسالة - أنتي أجمل</title>
      </Head>
      <Card sx={{ flexBasis: 500 }}>
        <CardContent sx={{ p: 10 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 4 }}>
            <Box
              sx={{
                borderRadius: 50,
                width: 70,
                height: 70,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#eaf9f0'
              }}
            >
              <Icon icon='mdi:tick' color='#76be38' fontSize={40} />
            </Box>
          </Box>
          <Typography variant='h3' sx={{ textAlign: 'center', mb: 5 }}>
            {t('Your message has been successfully received and is being reviewed by our team')}
          </Typography>
          <Typography variant='h5' sx={{ textAlign: 'center', mb: 5 }}>
            {t('We will respond to your request as soon as possible, usually within 24 hours.')}
          </Typography>
          <Box sx={{ textAlign: 'center' }}>
            <Button component={Link} href='/contact-us' variant='outlined' sx={{ borderRadius: 0, px: 8 }}>
              {t('Go back')}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  )
}

ContactConfirmation.getLayout = page => <UserLayout>{page}</UserLayout>
ContactConfirmation.guestGuard = true

export default ContactConfirmation
