import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  FormControl,
  TextField,
  InputLabel,
  Select,
  MenuItem,
  Button,
  CircularProgress
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import DialogCloseButton from 'src/components/DialogCloseButton'
import { toast } from 'react-toastify'
import Http from 'src/services/Http'

const EditTranslationDialog = ({ open, translation, onSuccess, onClose }) => {
  const [loading, setLoading] = useState(false)
  const [key, setKey] = useState('')
  const [language, setLanguage] = useState('en')
  const namespace = 'common'
  const [value, setValue] = useState('')

  useEffect(() => {
    if (open) {
      setLanguage(translation.language)
      setKey(translation.key)
      setValue(translation.value)
    }
  }, [open])

  const handleUpdateTranslation = async () => {
    if (key.trim() === '') {
        toast.error('Please enter a key.')
    } else if (value.trim() === '') {
        toast.error('Please enter a value.');
    } else {
        try {
            setLoading(true);
    
            const id = translation._id;

            const { data } = await Http.put(`/admin/translations/${id}`, {
                language,
                namespace,
                key,
                value
            });
    
            if (data.status) {
                toast.success(data.msg);
                setTimeout(() => {
                    onSuccess();
                    onClose();
                }, 500)
            } else {
                toast.error(data.msg);
            }
        } catch (err) {
            toast.error(err.message);
        } finally {
            setTimeout(() => setLoading(false), 500);
        }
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
          Edit Translation
        </Typography>
        <DialogCloseButton onClick={onClose}>
          <Icon icon='tabler:x' fontSize='1.25rem' />
        </DialogCloseButton>
      </DialogTitle>
      <DialogContent dividers>
        <FormControl fullWidth sx={{ mb: 5 }}>
            <InputLabel size='small'>Language</InputLabel>
            <Select label='Language' size='small' value={language} onChange={ev => setLanguage(ev.target.value)}>
                <MenuItem value='en'>English</MenuItem>
                <MenuItem value='ir'>Arabic</MenuItem>
            </Select>
        </FormControl>
        <FormControl fullWidth sx={{ mb: 5 }}>
            <TextField
                label='Key'
                size='small'
                value={key}
                onChange={ev => setKey(ev.target.value)}
                multiline
                minRows={4}
            />
        </FormControl>
        <FormControl fullWidth>
            <TextField
                label='Value'
                size='small'
                value={value}
                onChange={ev => setValue(ev.target.value)}
                multiline
                minRows={4}
                sx={{ direction: language == 'en' ? 'ltr' : 'rtl' }}
            />
        </FormControl>
      </DialogContent>
      <DialogActions sx={{ p: '1rem !important' }}>
        <Button variant='contained' color='primary' disabled={loading} onClick={handleUpdateTranslation}>
            {loading && <CircularProgress color='secondary' size={18} sx={{ mr: 2 }}/>} Update
        </Button>
        <Button variant='contained' color='error' onClick={onClose}>
            Cancel
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default EditTranslationDialog
