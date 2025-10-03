import Link from 'next/link'
import Box from '@mui/material/Box'
import { styled } from '@mui/material/styles'
import { useSettings } from 'src/@core/hooks/useSettings'

const LinkStyled = styled(Link)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  textDecoration: 'none',
  marginRight: theme.spacing(8)
}))

const AppBarContent = props => {
  const { appBarContent: userAppBarContent, appBarBranding: userAppBarBranding } = props
  const { settings } = useSettings()

  return (
    <Box sx={{ width: '100%', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
      {userAppBarBranding ? (
        userAppBarBranding(props)
      ) : (
        <LinkStyled href='/'>
          <img
            src={`/images/${settings.mode == 'dark' ? 'logo.svg' : 'logo-dark.svg'}`}
            width='150'
            height='50'
            alt='logo'
          />
        </LinkStyled>
      )}
      {userAppBarContent ? userAppBarContent(props) : null}
    </Box>
  )
}

export default AppBarContent
