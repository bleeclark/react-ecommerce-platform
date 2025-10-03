import { useState, useEffect } from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions, Chip, Grid, Box, Typography, Button } from '@mui/material'
import Icon from 'src/@core/components/icon'
import DialogCloseButton from 'src/components/DialogCloseButton'
import { Country, State } from 'country-state-city'
import moment from 'moment'

const OrderDetailDialog = ({ open, order, onClose }) => {
  const getStatusColor = () => {
    switch (order.status) {
      case 'pending':
        return 'error'
      case 'shipped':
        return 'warning'
      case 'delivered':
        return 'success'
      default:
        return 'error'
    }
  }

  return (
    <Dialog
      fullWidth
      maxWidth='md'
      open={open}
      onClose={onClose}
      sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
    >
      <DialogTitle sx={{ p: 4, display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant='h5' component='span'>
          Order Detail
        </Typography>
        <Chip size='small' color={getStatusColor()} label={order.status?.toUpperCase()} sx={{ mr: 4 }} />
        <DialogCloseButton onClick={onClose}>
          <Icon icon='tabler:x' fontSize='1.25rem' />
        </DialogCloseButton>
      </DialogTitle>
      {Object.keys(order).length > 0 && (
        <DialogContent dividers sx={{ paddingBottom: '.6rem !important' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mb: 4 }}>
            <Typography variant='h5'>Order Number: {order._id}</Typography>
            <Typography>{moment(order.createdAt).format('DD/MM/YYYY HH:mm:ss')}</Typography>
          </Box>
          <Box sx={{ mb: 5 }}>
            <Grid container spacing={4}>
              <Grid item md={6} xs={12}>
                <Typography variant='h5' sx={{ mb: 3 }}>
                  Orderer Information:
                </Typography>
                <Typography>First Name: {order.firstName}</Typography>
                <Typography>Last Name: {order.lastName}</Typography>
                <Typography>Email: {order.email}</Typography>
                <Typography>Phone: +{order.phone}</Typography>
              </Grid>
              <Grid item md={6}>
                <Typography variant='h5' sx={{ mb: 3 }}>
                  Shipping Address:
                </Typography>
                <Typography>Country: {Country.getCountryByCode(order.country)?.name}</Typography>
                {order.state && (
                  <Typography>State: {State.getStateByCodeAndCountry(order.state, order.country).name}</Typography>
                )}
                <Typography>City: {order.city}</Typography>
                <Typography>Address: {order.address ?? ''}</Typography>
              </Grid>
            </Grid>
          </Box>
          <Box sx={{ mb: 5 }}>
            <Typography variant='h5' sx={{ mb: 3 }}>
              Order Details:
            </Typography>
            {order.products.map((product, idx) => (
              <Box key={idx} sx={{ display: 'flex', mb: 2, border: theme => `1px solid ${theme.palette.divider}` }}>
                <img
                  src={`/uploads/products/${product.images[0]}`}
                  alt='product'
                  width='110'
                  height='110'
                  style={{ objectFit: 'cover', background: '#00000033' }}
                />
                <Box sx={{ flex: 1, p: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mb: 1 }}>
                    <Typography variant='h6'>{product.enName}</Typography>
                    <Typography variant='h6' sx={{ direction: 'rtl' }}>
                      {product.irName}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 1 }}>
                    <Typography
                      sx={{
                        display: '-webkit-box',
                        overflow: 'hidden',
                        WebkitLineClamp: 1,
                        WebkitBoxOrient: 'vertical'
                      }}
                    >
                      {product.enDescription}
                    </Typography>
                    <Typography
                      sx={{
                        display: '-webkit-box',
                        overflow: 'hidden',
                        WebkitLineClamp: 1,
                        WebkitBoxOrient: 'vertical',
                        direction: 'rtl'
                      }}
                    >
                      {product.irDescription}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                    <Typography>QTY: {product.qty}</Typography>
                    <Typography>
                      Price: {product.sizes.find(size => size.size === product.size).discountedPrice} $
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))}
            <Typography variant='h5' sx={{ mt: 3, textAlign: 'right' }}>
              Total Price: {order.paidPrice} $
            </Typography>
          </Box>
        </DialogContent>
      )}
      <DialogActions sx={{ pt: 5 }}>
        <Button variant='contained' color='error' onClick={onClose} sx={{ display: 'flex', gap: 2 }}>
          <Icon icon='tabler:x' fontSize='1.2rem' /> Close
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default OrderDetailDialog
