import { Fragment, useState, useEffect } from 'react'
import Head from 'next/head'
import UserLayout from 'src/layouts/UserLayout'
import { Container, Typography } from '@mui/material'

const TermsAndUse = () => {
  return (
    <Fragment>
      <Head>
        <meta http-equiv='Content-Language' content='ar' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta
          name='description'
          content='الشروط والأحكام لاستخدام خدمات ومنتجات أنتي أجمل. شرح كامل للمسؤوليات وحقوق المستخدمين.'
        />
        <meta name='keywords' content='أنتي أجمل، الشروط والأحكام، شراء عبر الإنترنت، المسؤولية' />
        <title>الشروط والأحكام - أنتي أجمل</title>
      </Head>
      <Container>
        <Typography variant='h4'>Terms of Conditions</Typography>
      </Container>
    </Fragment>
  )
}

TermsAndUse.getLayout = page => <UserLayout>{page}</UserLayout>
TermsAndUse.guestGuard = true

export default TermsAndUse
