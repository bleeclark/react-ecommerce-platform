import { useState, useEffect, useRef } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  FormControl,
  TextField,
  CircularProgress,
  Button,
  Typography
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import DialogCloseButton from 'src/components/DialogCloseButton'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'

const EditSocialLinkDialog = props => {
  const { open, socialLink, onSuccess, onClose } = props
  const fileInputRef = useRef(null)
  const [loading, setLoading] = useState(false)
  const [icon, setIcon] = useState('')
  const [iconFile, setIconFile] = useState(null)
  const [url, setUrl] = useState('')

  useEffect(() => {
    if (open) {
      setIcon(socialLink.icon && `/uploads/social-links/${socialLink.icon}`);
      setIconFile(null)
      setUrl(socialLink.url ?? '')
    }
  }, [open])

  const handleChooseIcon = ev => {
    fileInputRef.current.click()
  }

  const handleChangeIcon = ev => {
    const image = ev.target.files[0]
    setIcon(URL.createObjectURL(image))
    setIconFile(image)
  }

  const handleRemoveIcon = () => {
    setIcon(socialLink.icon && `/uploads/social-links/${socialLink.icon}`)
    setIconFile(null)
  }

  const handleUpdateIcon = async () => {
    if (url.trim() === '') {
      toast.error('Please enter a social link.')
    } else {
      try {
        setLoading(true)
        const formData = new FormData()
        if (iconFile) formData.append('icon', iconFile)
        formData.append('url', url)
        const { data } = await Http.put(`/admin/social-links/${socialLink._id}`, formData)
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
        setLoading(false)
      }
    }
  }

  return (
    <Dialog
      fullWidth
      maxWidth='xs'
      open={open}
      onClose={onClose}
      sx={{ '& .MuiDialog-paper': { maxWidth: 500, overflow: 'visible' } }}
    >
      <DialogTitle sx={{ p: 4 }}>
        <Typography variant='h5' component='span'>
          Edit Social Link
        </Typography>
        <DialogCloseButton onClick={onClose}>
          <Icon icon='tabler:x' fontSize='1.25rem' />
        </DialogCloseButton>
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', mb: 5 }}>
          <Box
            component='img'
            src={icon ? icon : '/images/camera.png'}
            alt='brand'
            sx={{
              width: 100,
              height: 100,
              background: '#00000033',
              objectFit: 'contain',
              borderRadius: 1,
              overflow: 'hidden',
              mr: 5
            }}
          />
          <Box sx={{ display: 'flex', alignItems: 'flex-start', flexDirection: 'column' }}>
            <Box sx={{ mt: 1, mb: 3 }}>
              <input
                type='file'
                style={{ display: 'none' }}
                accept='image/*'
                ref={fileInputRef}
                onChange={handleChangeIcon}
              />
              <Button variant='contained' color='primary' sx={{ mr: 2 }} onClick={handleChooseIcon}>
                Choose Icon
              </Button>
              <Button variant='contained' color='error' onClick={handleRemoveIcon}>
                Remove Icon
              </Button>
            </Box>
            <Typography color='error'>Allowed *.jpeg, *.jpg, *.png, *.gif</Typography>
            <Typography color='error'>You can upload max file size of 5 MB.</Typography>
          </Box>
        </Box>
        <FormControl fullWidth>
          <TextField label='Social Link' size='small' value={url} onChange={ev => setUrl(ev.target.value)} />
        </FormControl>
      </DialogContent>
      <DialogActions sx={{ p: '1rem !important' }}>
        <Button variant='contained' color='primary' disabled={loading} onClick={handleUpdateIcon}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Update
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default EditSocialLinkDialog
