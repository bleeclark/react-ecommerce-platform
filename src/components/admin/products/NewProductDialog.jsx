import { useState, useEffect, useCallback, useRef } from 'react'
import update from 'immutability-helper'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Box,
  FormControl,
  TextField,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Button,
  CircularProgress,
  Checkbox,
  FormControlLabel
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import { useDropzone } from 'react-dropzone'
import DialogCloseButton from 'src/components/DialogCloseButton'
import ProductThumbnail from 'src/@core/components/mui/avatar'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'
import { useSettings } from 'src/@core/hooks/useSettings'
import { DndProvider, useDrag, useDrop } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'

const FileItem = ({ src, index, onMove, onRemove }) => {
  const ref = useRef(null)
  const [{ handlerId }, drop] = useDrop({
    accept: 'box',
    collect(monitor) {
      return {
        handlerId: monitor.getHandlerId()
      }
    },
    hover(item) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index
      const hoverIndex = index
      if (dragIndex === hoverIndex) {
        return
      }
      onMove(dragIndex, hoverIndex)
      item.index = hoverIndex
    }
  });
  const [{ isDragging }, drag] = useDrag({
    type: 'box',
    item: () => {
      return { index }
    },
    collect: monitor => ({
      isDragging: monitor.isDragging()
    })
  })
  const opacity = isDragging ? 0 : 1
  drag(drop(ref))

  return (
    <Box sx={{ cursor: 'move', position: 'relative', display: 'inline-block', mr: 5, opacity }} ref={ref} data-handler-id={handlerId}>
      <ProductThumbnail src={src} alt='product' sx={{ width: 80, height: 80, borderRadius: 1 }} />
      <Button
        size='small'
        variant='contained'
        color='error'
        sx={{ minWidth: 20, px: 0.5, py: 0.5, borderRadius: 5, position: 'absolute', top: -8, right: -8 }}
        onClick={onRemove}
      >
        <Icon icon='mdi:close' fontSize='1rem' />
      </Button>
    </Box>
  )
}

const NewProductDialog = props => {
  const { open, categories, tags, brands, onSuccess, onClose } = props
  const { settings } = useSettings()
  const [loading, setLoading] = useState(false)
  const [images, setImages] = useState([])
  const [enName, setEnName] = useState('')
  const [irName, setIrName] = useState('')
  const [enIngredient, setEnIngredient] = useState('')
  const [irIngredient, setIrIngredient] = useState('')
  const [enDescription, setEnDescription] = useState('')
  const [irDescription, setIrDescription] = useState('')
  const [enHowtouse, setEnHowtouse] = useState('')
  const [irHowtouse, setIrHowtouse] = useState('')
  const [category, setCategory] = useState('')
  const [brand, setBrand] = useState('')

  const [sizes, setSizes] = useState([
    {
      size: '',
      quantity: 0,
      sellPrice: 0,
      discountedPrice: 0,
      boughtPrice: 0
    }
  ])
  const [tag, setTag] = useState('')
  const [isNew, setIsNew] = useState(false)
  const [isFeatured, setIsFeatured] = useState(false)

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: files => {
      let _images = [...images]
      for (let file of files) {
        _images.push({
          file: file,
          dataUrl: URL.createObjectURL(file)
        })
      }
      setImages(_images)
    }
  })

  useEffect(() => {
    if (open) {
      setImages([])
      setEnName('')
      setIrName('')
      setEnIngredient('')
      setIrIngredient('')
      setEnDescription('')
      setIrDescription('')
      setEnHowtouse('')
      setIrHowtouse('')
      setCategory('')
      setBrand('')
      setTag('')
      setSizes([
        {
          size: '',
          quantity: 0,
          sellPrice: 0,
          discountedPrice: 0,
          boughtPrice: 0
        }
      ])
      setIsNew(false)
      setIsFeatured(false)
    }
  }, [open])

  const moveImage = useCallback((dragIdx, hoverIdx) => {
    setImages(prevImages =>
      update(prevImages, {
        $splice: [
          [dragIdx, 1],
          [hoverIdx, 0, prevImages[dragIdx]]
        ]
      })
    )
  })
  
  const handleRemoveImage = id => {
    setImages(images => images.filter((image, idx) => idx !== id))
  }

  const handleAddSize = () => {
    setSizes([...sizes, { name: '', quantity: '', price: 0, discountedPrice: 0, boughtPrice: 0 }])
  }

  const handleRemoveSize = id => {
    setSizes(sizes.filter((size, idx) => idx !== id))
  }

  const updateSizes = (id, key, val) => {
    setSizes(
      sizes.map((size, idx) => {
        if (idx == id) {
          return {
            ...size,
            [key]: val
          }
        }

        return { ...size }
      })
    )
  }

  const checkSizeName = () => {
    let status = true
    for (let size of sizes) {
      if (size.size.trim() === '') {
        status = false
        break
      }
    }

    return status
  }

  const handleCreateProduct = async () => {
    if (!images.length) {
      toast.error('Please choose product images.')
    } else if (enName.trim() === '') {
      toast.error('Please enter a product name in english.')
    } else if (irName.trim() === '') {
      toast.error('Please enter a product name in arabic.')
    } else if (enDescription.trim() === '') {
      toast.error('Please enter a product description in english.')
    } else if (irDescription.trim() === '') {
      toast.error('Please enter a product description in arabic.')
    } else if (enHowtouse.trim() === '') {
      toast.error('Please enter a product "How to use" in english.')
    } else if (irHowtouse.trim() === '') {
      toast.error('Please enter a product "How to use" in perisan.')
    } else if (category.trim() === '') {
      toast.error('Please enter a product category.')
    } else if (!checkSizeName()) {
      toast.error('Please enter a size name.')
    } else {
      try {
        setLoading(true)
        const formData = new FormData()
        for (let image of images) {
          formData.append('images', image.file)
        }
        formData.append('enName', enName)
        formData.append('irName', irName)
        formData.append('enIngredient', enIngredient)
        formData.append('irIngredient', irIngredient)
        formData.append('enDescription', enDescription)
        formData.append('irDescription', irDescription)
        formData.append('enHowtouse', enHowtouse)
        formData.append('irHowtouse', irHowtouse)
        formData.append('category', category)
        formData.append('brand', brand)
        formData.append('tag', tag)
        formData.append('sizes', JSON.stringify(sizes))
        formData.append('isNew', isNew)
        formData.append('isFeatured', isFeatured)
        const { data } = await Http.post('/admin/products', formData)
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
      maxWidth='md'
      open={open}
      onClose={onClose}
      sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
    >
      <DialogTitle sx={{ p: 4 }}>
        <Typography variant='h5' component='span'>
          New Product
        </Typography>
        <DialogCloseButton onClick={onClose}>
          <Icon icon='tabler:x' fontSize='1.25rem' />
        </DialogCloseButton>
      </DialogTitle>
      <DialogContent dividers sx={{ paddingBottom: '.6rem !important' }}>
        <Grid container columnSpacing={5} sx={{ mb: 5 }}>
          <Grid item sm={6} xs={12}>
            <Box {...getRootProps({ className: 'dropzone' })} sx={{ mb: images.length ? 5 : 0 }}>
              <input {...getInputProps()} />
              <Box
                sx={{
                  display: 'flex',
                  textAlign: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  minHeight: 156,
                  borderRadius: 1,
                  border: settings.mode === 'light' ? '1px solid #2f2b3d33' : '1px solid #50536a'
                }}
              >
                <Box
                  sx={{
                    mb: 2,
                    width: 48,
                    height: 48,
                    display: 'flex',
                    borderRadius: 1,
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Icon icon='bytesize:upload' fontSize='3rem' />
                </Box>
                <Typography variant='h6' sx={{ mb: 2.5 }}>
                  Drag & drop product images
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item sm={6} xs={12}>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <TextField
                    label='Product name in english'
                    size='small'
                    value={enName}
                    onChange={ev => setEnName(ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <TextField
                    label='Product name in arabic'
                    size='small'
                    sx={{ direction: 'rtl' }}
                    value={irName}
                    onChange={ev => setIrName(ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel size='small'>Product Category</InputLabel>
                  <Select
                    label='Product Category'
                    size='small'
                    value={category}
                    sx={{ '& .MuiInputBase-input': { display: 'flex', justifyContent: 'space-between' } }}
                    onChange={ev => setCategory(ev.target.value)}
                  >
                    <MenuItem value=''>No Category</MenuItem>
                    {categories.map((category, idx) => (
                      <MenuItem
                        key={idx}
                        value={category._id}
                        sx={{ display: 'flex', justifyContent: 'space-between' }}
                      >
                        <Box component='span'>{category.enName}</Box>
                        <Box component='span' direction='rtl'>
                          {category.irName}
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12}>
          <DndProvider backend={HTML5Backend}>
            {images.map((image, idx) => (
              <FileItem 
                key={idx} 
                index={idx}
                src={image.dataUrl}
                onMove={moveImage}
                onRemove={() => handleRemoveImage(idx)} 
              />
            ))}
          </DndProvider>
          </Grid>
        </Grid>
        <Grid container spacing={5} sx={{ mb: 5 }}>
          <Grid item sm={6} xs={12}>
            <FormControl fullWidth>
              <InputLabel size='small'>Product Brand</InputLabel>
              <Select label='Product Brand' size='small' value={brand} onChange={ev => setBrand(ev.target.value)}>
                <MenuItem value=''>No Brand</MenuItem>
                {brands.map((brand, idx) => (
                  <MenuItem key={idx} value={brand._id}>
                    {brand.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item sm={6} xs={12}>
            <FormControl fullWidth>
              <InputLabel size='small'>Product Tag</InputLabel>
              <Select
                label='Product Tag'
                size='small'
                value={tag}
                onChange={ev => setTag(ev.target.value)}
                sx={{ '& .MuiInputBase-input': { display: 'flex', justifyContent: 'space-between', gap: 4 } }}
              >
                <MenuItem size='small'>No Tag</MenuItem>
                {tags.map((tag, idx) => (
                  <MenuItem key={idx} value={tag._id} sx={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
                    <Box component='span'>{tag.enName}</Box>
                    <Box component='span' direction='rtl'>
                      {tag.irName}
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
        <Box>
          {sizes.map((size, idx) => (
            <Grid key={idx} container spacing={5} sx={{ mb: 5 }}>
              <Grid item sm={2.4} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    label='Size'
                    size='small'
                    value={size.size}
                    onChange={ev => updateSizes(idx, 'size', ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item sm={2.2} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    type='number'
                    label='Quantity'
                    size='small'
                    value={size.quantity}
                    onChange={ev => updateSizes(idx, 'quantity', ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item sm={2.2} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    label='Sell Price'
                    size='small'
                    type='number'
                    value={size.sellPrice}
                    onChange={ev => updateSizes(idx, 'sellPrice', ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item sm={2.2} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    label='Discounted Price'
                    size='small'
                    type='number'
                    value={size.discountedPrice}
                    onChange={ev => updateSizes(idx, 'discountedPrice', ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item sm={2.2} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    label='Bought Price'
                    size='small'
                    type='number'
                    value={size.boughtPrice}
                    onChange={ev => updateSizes(idx, 'boughtPrice', ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item sm={0.8} xs={12}>
                {idx === 0 ? (
                  <Button variant='contained' sx={{ p: 2, minWidth: 35 }} onClick={handleAddSize}>
                    <Icon icon='mdi:plus' fontSize={20} />
                  </Button>
                ) : (
                  <Button
                    color='error'
                    variant='contained'
                    size='small'
                    sx={{ p: 2, minWidth: 35 }}
                    onClick={() => handleRemoveSize(idx)}
                  >
                    <Icon icon='mdi:close' fontSize={20} />
                  </Button>
                )}
              </Grid>
            </Grid>
          ))}
        </Box>
        <Grid container spacing={5}>
          <Grid item sm={6} xs={12}>
            <FormControl fullWidth>
              <TextField
                label='Product description in english'
                size='small'
                type='textarea'
                multiline
                rows={5}
                value={enDescription}
                onChange={ev => setEnDescription(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item sm={6} xs={12}>
            <FormControl fullWidth>
              <TextField
                label='Product description in arabic'
                size='small'
                type='textarea'
                sx={{ direction: 'rtl' }}
                multiline
                rows={5}
                value={irDescription}
                onChange={ev => setIrDescription(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item sm={6} xs={12}>
            <FormControl fullWidth>
              <TextField
                label='Ingredients in english'
                size='small'
                type='textarea'
                multiline
                rows={5}
                value={enIngredient}
                onChange={ev => setEnIngredient(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item sm={6} xs={12}>
            <FormControl fullWidth>
              <TextField
                label='Ingredients in arabic'
                size='small'
                type='textarea'
                sx={{ direction: 'rtl' }}
                multiline
                rows={5}
                value={irIngredient}
                onChange={ev => setIrIngredient(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item sm={6} xs={12}>
            <FormControl fullWidth>
              <TextField
                label='How to use in english'
                size='small'
                type='textarea'
                multiline
                rows={5}
                value={enHowtouse}
                onChange={ev => setEnHowtouse(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item sm={6} xs={12}>
            <FormControl fullWidth>
              <TextField
                label='How to use in arabic'
                size='small'
                type='textarea'
                sx={{ direction: 'rtl' }}
                multiline
                rows={5}
                value={irHowtouse}
                onChange={ev => setIrHowtouse(ev.target.value)}
              />
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ mt: -4, display: 'flex', gap: 3 }}>
              <FormControlLabel
                label='New Product'
                control={<Checkbox size='small' checked={isNew} onChange={ev => setIsNew(ev.target.checked)} />}
              />
              <FormControlLabel
                label='Featured Product'
                control={<Checkbox checked={isFeatured} onChange={ev => setIsFeatured(ev.target.checked)} />}
              />
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ p: '1rem !important' }}>
        <Button variant='contained' color='primary' disabled={loading} onClick={handleCreateProduct}>
          {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }} />} Create
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default NewProductDialog
