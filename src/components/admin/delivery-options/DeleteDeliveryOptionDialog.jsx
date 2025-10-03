import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Typography,
  Button,
  CircularProgress
} from '@mui/material'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'

const DeleteDeliveryOptionDialog = props => {
  const { open, deliveryOption, onSuccess, onClose } = props
  const [loading, setLoading] = useState(false)

  const handleDeleteDeliveryOption = async () => {
    try {
      const id = deliveryOption._id
      const { data } = await Http.delete(`/admin/delivery-options/${id}`)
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

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>
        <Typography variant='h5'>Are you sure you want to delete this delivery option?</Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText>Once you delete this delivery option, you can not revert it again.</DialogContentText>
      </DialogContent>
      <DialogActions className='dialog-actions-dense'>
        <Button variant='contained' disabled={loading} onClick={handleDeleteDeliveryOption}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Delete
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default DeleteDeliveryOptionDialog
