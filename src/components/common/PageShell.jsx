import Navbar from '../navbar/Navbar.jsx'
import Footer from '../footer/Footer.jsx'
import FloatingWhatsApp from '../whatsapp/FloatingWhatsApp.jsx'

export default function PageShell({ children, showFooter = true }) {
  return (
    <div className="site-layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="site-main" style={{ flex: '1 0 auto' }}>
        {children}
      </main>
      {showFooter && <Footer />}
      <FloatingWhatsApp />
    </div>
  )
}
