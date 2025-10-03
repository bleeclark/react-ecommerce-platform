import { Fragment, useState, useEffect } from 'react'
import Head from 'next/head'
import UserLayout from 'src/layouts/UserLayout'
import { Container, Typography } from '@mui/material'

const PrivacyPolicy = () => {
  return (
    <Fragment>
      <Head>
        <meta http-equiv='Content-Language' content='ar' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta
          name='description'
          content='سياسة الخصوصية في أنتي أجمل. شرح كامل لكيفية جمع واستخدام معلومات المستخدمين الشخصية.'
        />
        <meta name='keywords' content='أنتي أجمل، الخصوصية، شراء عبر الإنترنت، معلومات شخصية' />
        <title>سياسة الخصوصية - أنتي أجمل</title>
      </Head>
      <Container>
        <Typography variant='h4'>Privacy Policy</Typography>
      </Container>
    </Fragment>
  )
}

PrivacyPolicy.getLayout = page => <UserLayout>{page}</UserLayout>
PrivacyPolicy.guestGuard = true

export default PrivacyPolicy
