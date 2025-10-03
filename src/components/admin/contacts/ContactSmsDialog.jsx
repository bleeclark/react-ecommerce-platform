import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Typography,
  FormControl,
  TextField,
  Button,
  CircularProgress,
  Box
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import PhoneInput from 'react-phone-input-2'
import DialogCloseButton from 'src/components/DialogCloseButton'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'
import 'react-phone-input-2/lib/material.css'

const ContactSmsDialog = props => {
  const { open, contact, onClose } = props
  const [loading, setLoading] = useState(false)
  const [phone, setPhone] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    if (open) {
      setPhone(contact.phone)
      setContent('')
    }
  }, [open])

  const handleSendSms = async () => {
    if (phone.trim() === '') {
      toast.error('Please enter an phone address.')
    } else {
      try {
        setLoading(true)

        const { data } = await Http.post(`/admin/contacts/${contact._id}/send-sms`, {
          phone,
          content
        })

        if (data.status) {
          toast.success(data.msg)
          onClose()
        } else {
          toast.error(data.msg)
        }
      } catch (err) {
        toast.error(err.message)
      } finally {
        setLoading(false)
      }
    }
  }

  return (
    <Dialog fullWidth maxWidth='md' open={open} sx={{ '& .MuiDialog-paper': { maxWidth: 700, overflow: 'visible' } }}>
      <DialogTitle sx={{ p: 4 }}>
        <Typography variant='h5' component='span'>
          Send SMS
        </Typography>
        <DialogCloseButton onClick={onClose}>
          <Icon icon='tabler:x' fontSize='1.25rem' />
        </DialogCloseButton>
      </DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={5}>
          <Grid item md={7} xs={12}>
            <FormControl fullWidth sx={{ mb: 5 }}>
              <PhoneInput specialLabel='' country='us' value={phone} onChange={phone => setPhone(phone)}/>
              {/* <TextField label='Phone' size='small' value={phone} onChange={ev => setPhone(ev.target.value)} /> */}
            </FormControl>
            <FormControl fullWidth>
              <TextField
                label='Content'
                size='small'
                multiline
                minRows={17}
                value={content}
                onChange={ev => setContent(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item md={5} xs={12}>
            <Box
              sx={{
                border: theme => `1px solid ${theme.palette.divider}`,
                height: '100%',
                borderRadius: 3,
                background: theme => theme.palette.success.dark,
                p: 4,
                color: theme => theme.palette.text.primary
              }}
            >
              <Typography sx={{ mb: 2, color: '#fafafa' }}>
                Thanks for your question
              </Typography>
              <Typography sx={{ mb: 2, color: '#fafafa' }}>
                Dear {contact.firstName} {contact.lastName}
              </Typography>
              <Typography sx={{ whiteSpace: 'pre', color: '#fafafa' }}>{content}</Typography>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ p: '1rem !important' }}>
        <Button variant='contained' color='primary' disabled={loading} onClick={handleSendSms}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Send Now
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ContactSmsDialog
