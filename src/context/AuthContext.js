import { createContext, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Http from 'src/services/Http'
import authConfig from 'src/configs/auth'
import { toast } from 'react-toastify'

const defaultProvider = {
  user: null,
  loading: true,
  cartProducts: [],
  setUser: () => null,
  setLoading: () => Boolean,
  setCartProducts: () => null,
  login: () => Promise.resolve(),
  logout: () => Promise.resolve()
}
const AuthContext = createContext(defaultProvider)

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(defaultProvider.user)
  const [loading, setLoading] = useState(defaultProvider.loading)
  const [cartProducts, setCartProducts] = useState(defaultProvider.cartProducts)
  const router = useRouter()

  useEffect(() => {
    localStorage.cartProducts && setCartProducts(JSON.parse(localStorage.getItem('cartProducts')))
    initAuth()
  }, [])

  const initAuth = async () => {
    const storedToken = window.localStorage.getItem(authConfig.storageTokenKeyName)
    if (storedToken) {
      setLoading(true)
      await Http.get(authConfig.meEndpoint, {
        headers: {
          Authorization: storedToken
        }
      })
        .then(async response => {
          setLoading(false)
          setUser({ ...response.data.user })
        })
        .catch(() => {
          localStorage.removeItem('user')
          localStorage.removeItem('token')
          setUser(null)
          setLoading(false)
          if (authConfig.onTokenExpiration === 'logout' && !router.pathname.includes('login')) {
            router.replace('/login')
          }
        })
    } else {
      setLoading(false)
    }
  }

  const handleLogin = (params, errorCallback) => {
    Http
      .post(authConfig.loginEndpoint, params)
      .then(async response => {
        if (response.data.status) {
          params.rememberMe ? window.localStorage.setItem(authConfig.storageTokenKeyName, response.data.token) : null
          const returnUrl = router.query.returnUrl
          setUser({ ...response.data.user })
          params.rememberMe ? window.localStorage.setItem('user', JSON.stringify(response.data.user)) : null
          const redirectURL = returnUrl && returnUrl !== '/admin' ? returnUrl : '/admin/products'
          router.replace(redirectURL)
          toast.success(response.data.msg);
        } else {
          toast.error(response.data.msg);
        }
      })
      .catch(err => {
        if (errorCallback) errorCallback(err)
      })
  }

  const handleLogout = () => {
    setUser(null)
    window.localStorage.clear();
    router.push('/admin/login')
  }

  const values = {
    user,
    loading,
    cartProducts,
    setUser,
    setLoading,
    setCartProducts,
    initAuth,
    login: handleLogin,
    logout: handleLogout
  }

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>
}

export { AuthContext, AuthProvider }
