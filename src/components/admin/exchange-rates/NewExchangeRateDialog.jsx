import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  TextField,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Button,
  CircularProgress
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import DialogCloseButton from 'src/components/DialogCloseButton'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'

const NewExchangeRateDialog = props => {
  const { open, onSuccess, onClose } = props
  const [loading, setLoading] = useState(false)
  const [currencyFrom, setCurrencyFrom] = useState('gbp')
  const [currencyTo, setCurrencyTo] = useState('irr')
  const [rate, setRate] = useState(0)
  const currencies = ['gbp', 'euro', 'usd']

  useEffect(() => {
    if (open) {
      setCurrencyFrom('gbp')
      setCurrencyTo('irr')
      setRate(1)
    }
  }, [open])

  const handleCreateRate = async () => {
    if (rate <= 0) {
      toast.error('Please enter an exchange rate.')
    } else {
      try {
        setLoading(true)

        const { data } = await Http.post('/admin/exchange-rates', {
          currencyFrom,
          currencyTo,
          rate
        })
        if (data.status) {
          toast.success(data.msg)
          onSuccess()
          onClose()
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
    <Dialog
      fullWidth
      maxWidth='xs'
      open={open}
      onClose={onClose}
      sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
    >
      <DialogTitle sx={{ p: 4 }}>
        <Typography variant='h5' component='span'>
          New Exchange Rate
        </Typography>
        <DialogCloseButton onClick={onClose}>
          <Icon icon='tabler:x' fontSize='1.25rem' />
        </DialogCloseButton>
      </DialogTitle>
      <DialogContent dividers>
        <FormControl fullWidth sx={{ mb: 5 }}>
          <InputLabel size='small'>Currency From</InputLabel>
          <Select
            label='Currency From'
            size='small'
            value={currencyFrom}
            onChange={ev => setCurrencyFrom(ev.target.value)}
          >
            {currencies.map((currency, idx) => (
              <MenuItem key={idx} value={currency}>
                {currency.toUpperCase()}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl fullWidth sx={{ mb: 5 }}>
          <TextField label='Currency To' size='small' value={currencyTo.toUpperCase()} readOnly />
        </FormControl>
        <FormControl fullWidth>
          <TextField type='number' size='small' label='Rate' value={rate} onChange={ev => setRate(ev.target.value)} />
        </FormControl>
      </DialogContent>
      <DialogActions sx={{ p: '1rem !important' }}>
        <Button variant='contained' color='primary' disabled={loading} onClick={handleCreateRate}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Create
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default NewExchangeRateDialog
