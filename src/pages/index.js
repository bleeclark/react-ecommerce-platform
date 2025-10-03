import { useEffect } from 'react'
import { useRouter } from 'next/router'

const Home = () => {
  const router = useRouter()
  
  useEffect(() => {
    router.push('/home')
  }, []);
}
Home.guestGuard = true

export default Home
