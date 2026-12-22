import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import '@/index.css'
import { Shell } from './shell'
import { Resumen, Bandeja } from './pages/operation'
import { Clientes, Cliente, Embudo, Pendientes } from './pages/customers'
import { Agenda, Catalogo, Informacion } from './pages/business'
import { Factura, Configuracion } from './pages/account'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <ScrollTop />
      <Routes>
        <Route element={<Shell />}>
          <Route path="/resumen" element={<Resumen />} />
          <Route path="/bandeja" element={<Bandeja />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/cliente" element={<Cliente />} />
          <Route path="/embudo" element={<Embudo />} />
          <Route path="/pendientes" element={<Pendientes />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/informacion" element={<Informacion />} />
          <Route path="/factura" element={<Factura />} />
          <Route path="/configuracion" element={<Configuracion />} />
          <Route path="*" element={<Navigate to="/resumen" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  </StrictMode>,
)
