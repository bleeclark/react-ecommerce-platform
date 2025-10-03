import { useState, useEffect, useRef } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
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

const EditCategoryDialog = props => {
  const fileInputRef = useRef(null)
  const { open, category, onSuccess, onClose } = props
  const [loading, setLoading] = useState(false)
  const [image, setImage] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [enName, setEnName] = useState('')
  const [irName, setIrName] = useState('')
  const [enDescription, setEnDescription] = useState('')
  const [irDescription, setIrDescription] = useState('')

  useEffect(() => {
    if (open) {
      setImage(category.image && `/uploads/categories/${category.image}`)
      setImageFile(null)
      setEnName(category.enName)
      setIrName(category.irName)
      setEnDescription(category.enDescription)
      setIrDescription(category.irDescription)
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

  const handleUpdateCategory = async () => {
    if (enName.trim() === '') {
      toast.error('Please enter a category name in english.')
    } else if (irName.trim() === '') {
      toast.error('Please enter a category name in arabic.')
    } else {
      try {
        setLoading(true)
        const id = category._id
        const formData = new FormData()
        if (imageFile) formData.append('image', imageFile)
        formData.append('enName', enName)
        formData.append('irName', irName)
        formData.append('enDescription', enDescription)
        formData.append('irDescription', irDescription)
        const { data } = await Http.put(`/admin/categories/${id}`, formData)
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
      sx={{ '& .MuiDialog-paper': { maxWidth: 500, overflow: 'visible' } }}
    >
      <DialogTitle sx={{ p: 4 }}>
        <Typography variant='h5' component='span'>
          Edit Category
        </Typography>
        <DialogCloseButton onClick={onClose}>
          <Icon icon='tabler:x' fontSize='1.25rem' />
        </DialogCloseButton>
      </DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={5}>
          <Grid item xs={12}>
            <Box sx={{ display: 'flex' }}>
              <Box
                component='img'
                src={image ? image : '/images/camera.png'}
                alt='image'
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
                <Typography color='error'>You can upload max file size of 5 MB.</Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item sm={6} xs={12}>
            <FormControl fullWidth>
              <TextField
                label='Name in english'
                size='small'
                value={enName}
                onChange={ev => setEnName(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item sm={6} xs={12}>
            <FormControl fullWidth>
              <TextField
                label='Name in arabic'
                size='small'
                sx={{ direction: 'rtl' }}
                value={irName}
                onChange={ev => setIrName(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <FormControl fullWidth>
              <TextField
                type='textarea'
                size='small'
                multiline
                minRows={5}
                label='Description in english'
                value={enDescription}
                onChange={ev => setEnDescription(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <FormControl fullWidth>
              <TextField
                type='textarea'
                size='small'
                multiline
                minRows={5}
                label='Description in arabic'
                sx={{ direction: 'rtl' }}
                value={irDescription}
                onChange={ev => setIrDescription(ev.target.value)}
              />
            </FormControl>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ p: '1rem !important' }}>
        <Button variant='contained' color='primary' disabled={loading} onClick={handleUpdateCategory}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Update
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default EditCategoryDialog
