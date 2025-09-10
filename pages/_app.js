import Layout from '../components/layout/layout'
import '../styles/globals.css'

function MyApp({ Component, pageProps }) {
  return (
    // <Layout> //By adding layout here it will now be implemeted on all pages
    <Layout> 
      <Component {...pageProps} />
    </Layout>
  )
}

export default MyApp
