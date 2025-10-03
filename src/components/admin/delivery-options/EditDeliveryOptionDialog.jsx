import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  TextField,
  Typography,
  Button,
  CircularProgress
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import DialogCloseButton from 'src/components/DialogCloseButton'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'

const EditDeliveryOptionDialog = props => {
  const { open, deliveryOption, onSuccess, onClose } = props
  const [loading, setLoading] = useState(false)
  const [enName, setEnName] = useState('')
  const [irName, setIrName] = useState('')
  const [price, setPrice] = useState(0)
  const [enDescription, setEnDescription] = useState('')
  const [irDescription, setIrDescription] = useState('')

  useEffect(() => {
    if (open) {
      setEnName(deliveryOption.enName)
      setIrName(deliveryOption.irName)
      setPrice(deliveryOption.price)
      setEnDescription(deliveryOption.enDescription)
      setIrDescription(deliveryOption.irDescription)
    }
  }, [open])

  const handleUpdateDeliveryOption = async () => {
    if (enName.trim() === '') {
      toast.error('Please enter a delivery option name in english.')
    } else if (irName.trim() === '') {
      toast.error('Please enter a delivery option name in arabic.')
    } else if (price < 0) {
      toast.error('Price can not less than 0.')
    } else {
      try {
        setLoading(true)
        const id = deliveryOption._id

        const { data } = await Http.put(`/admin/delivery-options/${id}`, {
          enName,
          irName,
          price,
          enDescription,
          irDescription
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
          Edit Delivery Option
        </Typography>
        <DialogCloseButton onClick={onClose}>
          <Icon icon='tabler:x' fontSize='1.25rem' />
        </DialogCloseButton>
      </DialogTitle>
      <DialogContent dividers>
        <FormControl fullWidth sx={{ mb: 5 }}>
          <TextField label='Name in english' size='small' value={enName} onChange={ev => setEnName(ev.target.value)} />
        </FormControl>
        <FormControl fullWidth sx={{ mb: 5 }}>
          <TextField
            label='Name in arabic'
            size='small'
            value={irName}
            onChange={ev => setIrName(ev.target.value)}
            sx={{ direction: 'rtl' }}
          />
        </FormControl>
        <FormControl fullWidth sx={{ mb: 5 }}>
          <TextField
            label='Price'
            size='small'
            type='number'
            value={price}
            onChange={ev => setPrice(ev.target.value)}
          />
        </FormControl>
        <FormControl fullWidth sx={{ mb: 5 }}>
          <TextField
            type='textarea'
            size='small'
            multiline
            minRows={4}
            label='Description in english'
            value={enDescription}
            onChange={ev => setEnDescription(ev.target.value)}
          />
        </FormControl>
        <FormControl fullWidth>
          <TextField
            type='textarea'
            size='small'
            multiline
            minRows={4}
            sx={{ direction: 'rtl' }}
            label='Description in arabic'
            value={irDescription}
            onChange={ev => setIrDescription(ev.target.value)}
          />
        </FormControl>
      </DialogContent>
      <DialogActions sx={{ p: '1rem !important' }}>
        <Button variant='contained' color='primary' disabled={loading} onClick={handleUpdateDeliveryOption}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Update
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default EditDeliveryOptionDialog
