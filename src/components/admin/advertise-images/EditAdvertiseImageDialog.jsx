import { useState, useEffect, useRef } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  CircularProgress,
  Button,
  Typography,
  FormControl,
  TextField
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import DialogCloseButton from 'src/components/DialogCloseButton'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'

const EditAdvertiseImageDialog = props => {
  const { open, advertiseImage, onSuccess, onClose } = props
  const fileInputRef = useRef(null)
  const [loading, setLoading] = useState(false)
  const [image, setImage] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [url, setUrl] = useState('')

  useEffect(() => {
    if (open) {
      setImage(advertiseImage.image && `/uploads/advertise-images/${advertiseImage.image}`)
      setImageFile(null)
      setUrl(advertiseImage.url ?? '')
    }
  }, [open])

  const handleChooseImage = ev => {
    fileInputRef.current.click()
  }

  const handleChangeImage = ev => {
    const image = ev.target.files[0]
    setImage(URL.createObjectURL(image))
    setImageFile(image)
  }

  const handleRemoveImage = () => {
    setImage(advertiseImage.image && `/uploads/advertise-images/${advertiseImage.image}`)
    setImageFile(null)
  }

  const handleUpdateImage = async () => {
    try {
      if (url.trim() === '') {
        toast.error('Please enter a page url.')
      } else {
        setLoading(true)
        const formData = new FormData()
        formData.append('image', imageFile)
        formData.append('url', url)
        const id = advertiseImage._id
        const { data } = await Http.put(`/admin/advertise-images/${id}`, formData)
        if (data.status) {
          toast.success(data.msg)
          onSuccess()
          onClose()
        } else {
          toast.error(data.msg)
        }
      }
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog
      fullWidth
      maxWidth='sm'
      open={open}
      onClose={onClose}
      sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
    >
      <DialogTitle sx={{ p: 4 }}>
        <Typography variant='h5' component='span'>
          Edit Avertise Image
        </Typography>
        <DialogCloseButton onClick={onClose}>
          <Icon icon='tabler:x' fontSize='1.25rem' />
        </DialogCloseButton>
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', mb: 5 }}>
          <img
            src={image ? image : '/images/camera.png'}
            alt='brand'
            style={{
              width: 100,
              height: 100,
              background: '#00000033',
              objectFit: 'contain',
              borderRadius: 8,
              overflow: 'hidden',
              marginRight: 15
            }}
          />
          <Box sx={{ display: 'flex', alignItems: 'flex-start', flexDirection: 'column' }}>
            <Box sx={{ mt: 1, mb: 3 }}>
              <input
                type='file'
                style={{ display: 'none' }}
                accept='image/*'
                ref={fileInputRef}
                onChange={handleChangeImage}
              />
              <Button variant='contained' color='primary' sx={{ mr: 2 }} onClick={handleChooseImage}>
                Choose Image
              </Button>
              <Button variant='contained' color='error' onClick={handleRemoveImage}>
                Remove Image
              </Button>
            </Box>
            <Typography color='error'>Allowed *.jpeg, *.jpg, *.png, *.gif</Typography>
            <Typography color='error'>You can upload max file size of 5 MB.</Typography>
          </Box>
        </Box>
        <FormControl fullWidth>
          <TextField
            label='Page URL'
            placeholder='ex: intiajmal.online/categories'
            size='small'
            value={url}
            onChange={ev => setUrl(ev.target.value)}
          />
        </FormControl>
      </DialogContent>
      <DialogActions sx={{ p: '1rem !important' }}>
        <Button variant='contained' color='primary' disabled={loading} onClick={handleUpdateImage}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Update
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default EditAdvertiseImageDialog
