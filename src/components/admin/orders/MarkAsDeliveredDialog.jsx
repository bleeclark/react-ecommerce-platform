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
import Icon from 'src/@core/components/icon'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'

const MarkAsDeliveredDialog = ({ open, id, onComplete, onClose }) => {
  const [loading, setLoading] = useState(false)

  const handleMarkAsDelivered = async () => {
    try {
      setLoading(true)
      const { data } = await Http.put(`/admin/orders/${id}/delivered`)
      if (data.status) {
        onComplete()
        toast.success(data.msg)
        setTimeout(() => {
          onClose()
          setLoading(false)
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
    <Dialog fullWidth size='sm' open={open} onClose={onClose}>
      <DialogTitle>
        <Typography variant='h5'>Do you want to mark as shipped?</Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText>
          Once you really want this order to mark as shipped, please click the button below.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button variant='contained' disabled={loading} onClick={handleMarkAsDelivered} sx={{ display: 'flex', gap: 2 }}>
          {loading ? (
            <CircularProgress size={16} color='secondary' />
          ) : (
            <Icon icon='tdesign:undertake-delivery' fontSize={20} />
          )}{' '}
          Yes
        </Button>
        <Button variant='contained' color='error' onClick={onClose} sx={{ display: 'flex', gap: 2 }}>
          <Icon icon='material-symbols:cancel-outline' fontSize={20} /> No
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default MarkAsDeliveredDialog
