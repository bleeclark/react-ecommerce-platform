import { useState, useEffect, useRef } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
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

const EditBrandDialog = props => {
  const fileInputRef = useRef(null)
  const { open, brand, onSuccess, onClose } = props
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState('')
  const [image, setImage] = useState('')
  const [imageFile, setImageFile] = useState(null)

  useEffect(() => {
    if (open) {
      setName(brand.name)
      setImage(brand.image && `/uploads/brands/${brand.image}`)
    }
  }, [open])

  const handleUpdateBrand = async () => {
    if (name.trim() === '') {
      toast.error('Please enter a brand name.')
    } else {
      try {
        setLoading(true)
        const formData = new FormData()
        formData.append('name', name)
        if (imageFile) formData.append('image', imageFile)
        const id = brand._id
        const { data } = await Http.put(`/admin/brands/${id}`, formData)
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

  const handleChooseImage = ev => {
    fileInputRef.current.click()
  }

  const handleChangeImage = ev => {
    const image = ev.target.files[0]
    setImage(URL.createObjectURL(image))
    setImageFile(image)
  }

  return (
    <Dialog
      fullWidth
      maxWidth='xs'
      open={open}
      onClose={onClose}
      sx={{ '& .MuiDialog-paper': { maxWidth: 460, overflow: 'visible' } }}
    >
      <DialogTitle sx={{ p: 4 }}>
        <Typography variant='h5' component='span'>
          Edit Brand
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
              marginRight: 10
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
                Choose
              </Button>
              <Button variant='contained' color='error'>
                Remove
              </Button>
            </Box>
            <Typography color='error'>Allowed *.jpeg, *.jpg, *.png, *.gif</Typography>
            <Typography color='error'>Max file size of 5 MB</Typography>
          </Box>
        </Box>
        <FormControl fullWidth>
          <TextField label='Name' size='small' value={name} onChange={ev => setName(ev.target.value)} />
        </FormControl>
      </DialogContent>
      <DialogActions sx={{ p: '1rem !important' }}>
        <Button variant='contained' color='primary' disabled={loading} onClick={handleUpdateBrand}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Update
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default EditBrandDialog
