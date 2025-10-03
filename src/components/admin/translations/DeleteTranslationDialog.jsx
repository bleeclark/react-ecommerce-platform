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

const DeleteTranslationDialog = props => {
  const { open, translation, onSuccess, onClose } = props
  const [loading, setLoading] = useState(false)

  const handleDeleteTranslation = async () => {
    try {
      const id = translation._id
      const { data } = await Http.delete(`/admin/translations/${id}`)
      if (data.status) {
        toast.success(data.msg)
        setTimeout(() => {
          onSuccess()
          onClose()
        }, 500)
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
        <Typography variant='h5'>Are you sure you want to delete this translation?</Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText>Once you delete this translation, you can not revert it again.</DialogContentText>
      </DialogContent>
      <DialogActions className='dialog-actions-dense'>
        <Button variant='contained' disabled={loading} onClick={handleDeleteTranslation}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Delete
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default DeleteTranslationDialog
