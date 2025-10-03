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
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import DatePicker from 'react-datepicker'
import DialogCloseButton from 'src/components/DialogCloseButton'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'
import moment from 'moment'

const EditDiscountDialog = props => {
  const { open, discount, onSuccess, onClose } = props
  const [loading, setLoading] = useState(false)
  const [code, setCode] = useState('')
  const [type, setType] = useState('percentage')
  const [amount, setAmount] = useState(0)
  const [expiredAt, setExpiredAt] = useState(new Date())
  const [minimumBasket, setMinimumBasket] = useState(0)
  const [status, setStatus] = useState(true)

  useEffect(() => {
    if (open) {
      setCode(discount.code)
      setType(discount.type)
      setAmount(discount.amount)
      setExpiredAt(new Date(discount.expiredAt))
      setMinimumBasket(discount.minimumBasket)
      setStatus(discount.status)
    }
  }, [open])

  const handleUpdateDiscount = async () => {
    if (code.trim() === '') {
      toast.error('Please enter a promo code.')
    } else if (amount <= 0) {
      toast.error('Please enter an amount.')
    } else {
      try {
        setLoading(true)
        const id = discount._id

        const { data } = await Http.put(`/admin/discounts/${id}`, {
          code,
          type,
          amount,
          expiredAt: moment(expiredAt).format('YYYY-MM-DD HH:mm:ss'),
          minimumBasket,
          status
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
          Edit Discount
        </Typography>
        <DialogCloseButton onClick={onClose}>
          <Icon icon='tabler:x' fontSize='1.25rem' />
        </DialogCloseButton>
      </DialogTitle>
      <DialogContent dividers sx={{ overflow: 'visible' }}>
        <DatePickerWrapper>
          <FormControl fullWidth sx={{ mb: 5 }}>
            <TextField label='Discount Code' size='small' value={code} onChange={ev => setCode(ev.target.value)} />
          </FormControl>
          <FormControl fullWidth sx={{ mb: 5 }}>
            <InputLabel size='small'>Discount Type</InputLabel>
            <Select size='small' label='Discount Type' value={type} onChange={ev => setType(ev.target.value)}>
              <MenuItem value='percentage'>Percentage</MenuItem>
              <MenuItem value='fixed'>Fixed</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth sx={{ mb: 5 }}>
            <TextField
              type='number'
              label='Discount Amount'
              size='small'
              value={amount}
              onChange={ev => setAmount(ev.target.value)}
            />
          </FormControl>
          <FormControl fullWidth sx={{ mb: 5 }}>
            <DatePicker
              showTimeSelect
              timeFormat='HH:mm:ss'
              timeIntervals={10}
              selected={expiredAt}
              dateFormat='dd/MM/yyyy HH:mm:ss'
              onChange={date => setExpiredAt(date)}
              customInput={<TextField fullWidth label='Expired At' size='small' />}
            />
          </FormControl>
          <FormControl fullWidth sx={{ mb: 5 }}>
            <TextField
              size='small'
              type='number'
              label='Minimum Basket'
              value={minimumBasket}
              onChange={ev => setMinimumBasket(ev.target.value)}
            />
          </FormControl>
          <FormControl fullWidth>
            <InputLabel size='small'>Status</InputLabel>
            <Select label='Status' size='small' value={status} onChange={ev => setStatus(ev.target.value)}>
              <MenuItem value={true}>Enabled</MenuItem>
              <MenuItem value={false}>Disabled</MenuItem>
            </Select>
          </FormControl>
        </DatePickerWrapper>
      </DialogContent>
      <DialogActions sx={{ p: '1rem !important' }}>
        <Button variant='contained' color='primary' disabled={loading} onClick={handleUpdateDiscount}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Update
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default EditDiscountDialog
