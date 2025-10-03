import { useState, useEffect } from 'react'
import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  Divider,
  Box,
  FormControl,
  TextField,
  Typography,
  CircularProgress,
  Button
} from '@mui/material'
import AdminLayout from 'src/layouts/AdminLayout'
import PhoneInput from 'react-phone-input-2'
import { useAuth } from 'src/hooks/useAuth'
import { toast } from 'react-toastify'
import 'react-phone-input-2/lib/material.css'
import Http from 'src/services/Http'

const Profile = () => {
  const { user, initAuth } = useAuth()
  const [profileLoading, setProfileLoading] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName ?? '')
      setLastName(user.lastName ?? '')
      setEmail(user.email ?? '')
      setPhone(user.phone ?? '')
      setAddress(user.address ?? '')
    }
  }, [user])

  const handleUpdateProfile = async () => {
    if (firstName.trim() === '') {
      toast.error('Please enter a first name.')
    } else if (lastName.trim() === '') {
      toast.error('Please enter a last name.')
    } else if (email.trim() === '') {
      toast.error('Please enter an email.')
    } else if (phone.trim() === '') {
      toast.error('Please enter a phone number.')
    } else {
      try {
        setProfileLoading(true)

        const { data } = await Http.put(`/admin/profile/${user._id}/update`, {
          firstName,
          lastName,
          email,
          phone,
          address
        })

        if (data.status) {
          toast.success(data.msg)
        } else {
          toast.error(data.msg)
        }
      } catch (err) {
        toast.error(err.message)
      } finally {
        setTimeout(() => {
          initAuth()
          setProfileLoading(false)
        }, 500)
      }
    }
  }

  const handleUpdatePassword = async () => {
    if (currentPassword.trim() === '') {
      toast.error('Please enter a current password.')
    } else if (password.trim() === '') {
      toast.error('Please enter a password.')
    } else if (password.trim() !== passwordConfirmation.trim()) {
      toast.error("Passwords don't match.")
    } else {
      try {
        setPasswordLoading(true)

        const { data } = await Http.put(`/admin/profile/${user._id}/update-password`, {
          currentPassword,
          password
        })

        if (data.status) {
          toast.success(data.msg)
          setCurrentPassword('')
          setPassword('')
          setPasswordConfirmation('')
        } else {
          toast.error(data.msg)
        }
      } catch (err) {
        toast.error(err.message)
      } finally {
        setTimeout(() => {
          setPasswordLoading(false)
        }, 500)
      }
    }
  }

  return (
    <Grid container spacing={5}>
      <Grid item md={6} xs={12}>
        <Card>
          <CardHeader title={<Typography variant='h4'>Profile</Typography>} />
          <Divider />
          <CardContent>
            <Grid container spacing={5}>
              <Grid item md={6} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    label='First Name'
                    size='small'
                    value={firstName}
                    onChange={ev => setFirstName(ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item md={6} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    label='Last Name'
                    size='small'
                    value={lastName}
                    onChange={ev => setLastName(ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item md={6} xs={12}>
                <FormControl fullWidth>
                  <TextField
                    label='Email'
                    type='email'
                    size='small'
                    value={email}
                    onChange={ev => setEmail(ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item md={6} xs={12}>
                <FormControl fullWidth>
                  <PhoneInput specialLabel='' country='us' value={phone} onChange={phone => setPhone(phone)} />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <TextField
                    label='Address'
                    size='small'
                    value={address}
                    onChange={ev => setAddress(ev.target.value)}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ textAlign: 'right' }}>
                  <Button variant='contained' disabled={profileLoading} onClick={handleUpdateProfile}>
                    {profileLoading && <CircularProgress size={16} thickness={5} sx={{ color: '#fafafa', mr: 2 }} />}{' '}
                    Update Profile
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
      <Grid item md={6} xs={12}>
        <Card>
          <CardHeader title={<Typography variant='h4'>Update Password</Typography>} />
          <Divider />
          <CardContent>
            <FormControl fullWidth sx={{ mb: 5 }}>
              <TextField
                type='password'
                label='Current Password'
                size='small'
                autoComplete='new-password'
                value={currentPassword}
                onChange={ev => setCurrentPassword(ev.target.value)}
              />
            </FormControl>
            <FormControl fullWidth sx={{ mb: 5 }}>
              <TextField
                type='password'
                label='Password'
                size='small'
                autoComplete='new-password'
                value={password}
                onChange={ev => setPassword(ev.target.value)}
              />
            </FormControl>
            <FormControl fullWidth sx={{ mb: 5 }}>
              <TextField
                type='password'
                label='Confirmation'
                size='small'
                autoComplete='new-password'
                value={passwordConfirmation}
                onChange={ev => setPasswordConfirmation(ev.target.value)}
              />
            </FormControl>
            <Box sx={{ textAlign: 'right' }}>
              <Button variant='contained' disabled={passwordLoading} onClick={handleUpdatePassword}>
                {passwordLoading && <CircularProgress size={16} thickness={5} sx={{ color: '#fafafa', mr: 2 }} />} Change
                Password
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

Profile.getLayout = page => <AdminLayout>{page}</AdminLayout>
Profile.authGuard = true

export default Profile
