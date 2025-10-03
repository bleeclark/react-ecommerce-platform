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

const DeleteSocialLinkDialog = props => {
  const { open, socialLink, onSuccess, onClose } = props
  const [loading, setLoading] = useState(false)

  const handleDeleteSocialLink = async () => {
    try {
      const id = socialLink._id
      const { data } = await Http.delete(`/admin/social-links/${id}`)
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
        <Typography variant='h5'>Are you sure you want to delete this social link?</Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText>Once you delete this link, you can not revert it again.</DialogContentText>
      </DialogContent>
      <DialogActions className='dialog-actions-dense'>
        <Button variant='contained' disabled={loading} onClick={handleDeleteSocialLink}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Delete
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default DeleteSocialLinkDialog
