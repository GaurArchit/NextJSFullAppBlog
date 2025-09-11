import Layout from '../components/layout/layout'
import '../styles/globals.css'
import Head from 'next/head';
function MyApp({ Component, pageProps }) {
  return (
    // <Layout> //By adding layout here it will now be implemeted on all pages
    <Layout> 
      <Head>
        <meta name='viewport' content='width=device-width ,initial-scale=1' />
      </Head>
      <Component {...pageProps} />
    </Layout>
  )
}

export default MyApp
