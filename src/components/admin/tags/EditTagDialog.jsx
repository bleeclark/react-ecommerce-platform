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

const EditTagDialog = props => {
  const { open, tag, onSuccess, onClose } = props
  const [loading, setLoading] = useState(false)
  const [enName, setEnName] = useState('')
  const [irName, setIrName] = useState('')

  useEffect(() => {
    if (open) {
      setEnName(tag.enName)
      setIrName(tag.irName)
    }
  }, [open])

  const handleUpdateTag = async () => {
    if (enName.trim() === '') {
      toast.error('Please enter a tag name in english.')
    } else if (irName.trim() === '') {
      toast.error('Please enter a tag name in arabic.');
    } else {
      try {
        setLoading(true)
        const id = tag._id

        const { data } = await Http.put(`/admin/tags/${id}`, {
          enName,
          irName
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
          Edit Tag
        </Typography>
        <DialogCloseButton onClick={onClose}>
          <Icon icon='tabler:x' fontSize='1.25rem' />
        </DialogCloseButton>
      </DialogTitle>
      <DialogContent dividers>
        <FormControl fullWidth sx={{ mb: 5 }}>
          <TextField
            label='Name in english'
            size='small'
            value={enName}
            onChange={ev => setEnName(ev.target.value)}
          />
        </FormControl>
        <FormControl fullWidth>
          <TextField
            label='Name in arabic'
            size='small'
            sx={{ direction: 'rtl' }}
            value={irName}
            onChange={ev => setIrName(ev.target.value)}
          />
        </FormControl>
      </DialogContent>
      <DialogActions sx={{ p: '1rem !important' }}>
        <Button variant='contained' color='primary' disabled={loading} onClick={handleUpdateTag}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Update
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default EditTagDialog
