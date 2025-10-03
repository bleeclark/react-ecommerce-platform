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

const DeleteNewsletterDialog = props => {
  const { open, newsletter, onSuccess, onClose } = props
  const [loading, setLoading] = useState(false)

  const handleDeleteContact = async () => {
    try {
      const id = newsletter._id
      const { data } = await Http.delete(`/admin/newsletters/${id}`)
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
        <Typography variant='h5'>Are you sure you want to delete this newsletter?</Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText>Once you delete this newsletter, you can not revert it again.</DialogContentText>
      </DialogContent>
      <DialogActions className='dialog-actions-dense'>
        <Button variant='contained' disabled={loading} onClick={handleDeleteContact}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Delete
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default DeleteNewsletterDialog
