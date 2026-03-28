import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { 
  Package, Truck, User, CalendarDays, MapPin, Building, 
  ShieldCheck, Clock, Star, Phone, CheckCircle2, ArrowDown
} from 'lucide-react'

// ==========================================
// COMPONENTES DE APOYO
// ==========================================
const Feature = ({ icon: Icon, title, desc }) => (
  <div className="flex flex-col items-center text-center p-4">
    <div className="bg-[#0e9604]/10 p-4 rounded-2xl mb-4">
      <Icon className="h-8 w-8 text-[#0e9604]" />
    </div>
    <h3 className="text-white font-bold mb-2 font-plus">{title}</h3>
    <p className="text-[#72796c] text-sm font-manrope">{desc}</p>
  </div>
)

// ==========================================
// 1. PANTALLA DEL CLIENTE (Con Vitrina Completa)
// ==========================================
function PantallaCliente() {
  const [nombre, setNombre] = useState('')
  const [fecha, setFecha] = useState('')
  const [origen, setOrigen] = useState('')
  const [destino, setDestino] = useState('')
  const [vehiculo, setVehiculo] = useState('kangoo')
  const [piso, setPiso] = useState('1')

  const cotizarWhatsApp = (e) => {
    e.preventDefault();
    const numeroWhatsApp = "573000000000"; // PON AQUÍ TU NÚMERO
    const msj = `¡Hola, *Rapi Acarreos*! 👋%0A%0ASolicito cotización oficial:%0A👤 *Cliente:* ${nombre}%0A📅 *Fecha:* ${fecha}%0A🚐 *Vehículo:* ${vehiculo}%0A📍 *Origen:* ${origen}%0A🏁 *Destino:* ${destino}%0A📦 *Piso:* ${piso}`;
    window.open(`https://wa.me/${numeroWhatsApp}?text=${msj}`, '_blank');
  }

  // Función para que al elegir un carro en la vitrina, baje al formulario
  const seleccionarYCotizar = (idCarro) => {
    setVehiculo(idCarro);
    document.getElementById('cotizador-express').scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-[#121212] text-white font-['Plus_Jakarta_Sans']">
      
      {/* --- HERO --- */}
      <header className="pt-16 pb-12 px-6 text-center bg-gradient-to-b from-[#0e9604]/10 to-transparent">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Truck className="h-12 w-12 text-[#0e9604]" />
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase">Rapi Acarreos</h1>
        </div>
        <p className="text-[#f7ff16] text-sm font-bold tracking-[0.4em] uppercase mb-6">Logística de Carga Liviana • Medellín</p>
        <p className="max-w-xl mx-auto text-[#72796c] font-manrope text-lg mb-8">
          Transportamos sus sueños y mercancías con la agilidad que el Valle de Aburrá exige. 
        </p>
        <button onClick={() => seleccionarYCotizar('kangoo')} className="bg-[#0e9604] hover:bg-[#4d843f] text-white font-bold py-3 px-8 rounded-full transition-all shadow-lg shadow-[#0e9604]/20 uppercase text-xs tracking-widest flex items-center gap-2 mx-auto">
          Cotizar Ahora <ArrowDown className="h-4 w-4" />
        </button>
      </header>

      {/* --- NUEVA SECCIÓN: VITRINA DE LA FLOTA --- */}
      <section className="py-16 px-6 max-w-6xl mx-auto border-t border-[#72796c]/20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Conozca <span className="text-[#0e9604] italic">Nuestra Flota</span></h2>
          <p className="text-[#72796c] max-w-2xl mx-auto text-sm">Contamos con vehículos en perfecto estado para cada tamaño de carga.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Carro 1 */}
          <div className="bg-[#1e1e1e] rounded-3xl overflow-hidden border border-[#72796c]/30 group hover:border-[#0e9604] transition-all">
            <div className="h-56 bg-[#2a2a2a] overflow-hidden">
              <img src="/kangoo.jpg" alt="Kangoo" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => e.target.src = "https://images.unsplash.com/photo-1586191582151-f737730a162b?q=80&w=800"} />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-1">Renault Kangoo</h3>
              <p className="text-[#f7ff16] text-[10px] font-black tracking-widest uppercase mb-3">Carga Ligera (Express)</p>
              <p className="text-[#72796c] text-sm mb-6">Ideal para cajas, mercancía pequeña, insumos y compras de almacén. Máxima agilidad urbana.</p>
              <button onClick={() => seleccionarYCotizar('kangoo')} className="w-full border border-[#0e9604] text-[#0e9604] hover:bg-[#0e9604] hover:text-white font-bold py-2 rounded-xl transition-colors text-xs uppercase tracking-widest">Elegir Kangoo</button>
            </div>
          </div>

          {/* Carro 2 */}
          <div className="bg-[#1e1e1e] rounded-3xl overflow-hidden border border-[#72796c]/30 group hover:border-[#0e9604] transition-all relative">
            <div className="absolute top-4 right-4 bg-[#0e9604] text-white text-[10px] font-black px-3 py-1 rounded-full z-10 shadow-lg">MÁS PEDIDO</div>
            <div className="h-56 bg-[#2a2a2a] overflow-hidden">
              <img src="/foton.jpg" alt="Foton" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => e.target.src = "https://images.unsplash.com/photo-1519003722824-192d992a6058?q=80&w=800"} />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-1">Foton Minitruck</h3>
              <p className="text-[#f7ff16] text-[10px] font-black tracking-widest uppercase mb-3">Capacidad: Hasta 2 Ton</p>
              <p className="text-[#72796c] text-sm mb-6">Perfecta para mudanzas de apartamentos, electrodomésticos grandes y muebles.</p>
              <button onClick={() => seleccionarYCotizar('foton')} className="w-full bg-[#0e9604] text-white hover:bg-[#4d843f] font-bold py-2 rounded-xl transition-colors text-xs uppercase tracking-widest">Elegir Foton</button>
            </div>
          </div>

          {/* Carro 3 */}
          <div className="bg-[#1e1e1e] rounded-3xl overflow-hidden border border-[#72796c]/30 group hover:border-[#0e9604] transition-all">
            <div className="h-56 bg-[#2a2a2a] overflow-hidden">
              <img src="/changhe.jpg" alt="Changhe" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => e.target.src = "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800"} />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-1">Changhe Planchón</h3>
              <p className="text-[#f7ff16] text-[10px] font-black tracking-widest uppercase mb-3">Carga Especial / Volumen</p>
              <p className="text-[#72796c] text-sm mb-6">Vehículo tipo planchón para materiales de construcción o cargas de dimensiones irregulares.</p>
              <button onClick={() => seleccionarYCotizar('changhe')} className="w-full border border-[#0e9604] text-[#0e9604] hover:bg-[#0e9604] hover:text-white font-bold py-2 rounded-xl transition-colors text-xs uppercase tracking-widest">Elegir Changhe</button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN DEL FORMULARIO (Foto más grande) --- */}
      <section id="cotizador-express" className="py-16 px-4 bg-[#1a1a1a]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
              <Package className="text-[#0e9604] h-8 w-8" /> Cotizador Express
            </h2>
            <p className="text-[#72796c] text-sm">Llene los datos y le responderemos en menos de 5 minutos.</p>
          </div>

          <div className="bg-[#1e1e1e] border border-[#72796c]/30 rounded-[40px] overflow-hidden shadow-2xl">
            
            {/* AQUÍ AGRANDAMOS LA FOTO (h-72 o md:h-96) */}
            <div className="relative h-64 md:h-80 bg-[#2a2a2a]">
              <img 
                src={`/${vehiculo}.jpg`} 
                alt="Vehículo Seleccionado"
                className="w-full h-full object-cover opacity-80 transition-all duration-700"
                onError={(e) => e.target.src = "https://images.unsplash.com/photo-1586191582151-f737730a162b?q=80&w=800"} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e1e] via-[#1e1e1e]/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                 <span className="bg-[#f7ff16] text-black text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">
                   Vehículo Seleccionado
                 </span>
              </div>
            </div>

            <form onSubmit={cotizarWhatsApp} className="p-8 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute left-4 top-3.5 h-5 w-5 text-[#72796c]" />
                  <input type="text" required placeholder="Tu Nombre Completo" className="w-full bg-[#2a2a2a] text-white border border-[#72796c]/30 p-3.5 pl-12 rounded-2xl outline-none focus:border-[#0e9604] transition-all" value={nombre} onChange={e => setNombre(e.target.value)} />
                </div>
                <div className="relative">
                  <CalendarDays className="absolute left-4 top-3.5 h-5 w-5 text-[#72796c]" />
                  <input type="date" required className="w-full bg-[#2a2a2a] text-white border border-[#72796c]/30 p-3.5 pl-12 rounded-2xl outline-none focus:border-[#0e9604]" value={fecha} onChange={e => setFecha(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" required placeholder="Barrio de Origen" className="bg-[#2a2a2a] text-white border border-[#72796c]/30 p-3.5 rounded-2xl outline-none focus:border-[#0e9604]" value={origen} onChange={e => setOrigen(e.target.value)} />
                <input type="text" required placeholder="Barrio de Destino" className="bg-[#2a2a2a] text-white border border-[#72796c]/30 p-3.5 rounded-2xl outline-none focus:border-[#0e9604]" value={destino} onChange={e => setDestino(e.target.value)} />
              </div>

              <div className="pt-2">
                <label className="text-[10px] text-[#72796c] font-bold uppercase tracking-widest ml-2 mb-2 block">Confirma tu vehículo:</label>
                <select 
                  className="w-full bg-[#2a2a2a] text-white border border-[#0e9604]/50 p-4 rounded-2xl outline-none focus:border-[#0e9604] appearance-none cursor-pointer font-bold"
                  value={vehiculo}
                  onChange={(e) => setVehiculo(e.target.value)}
                >
                  <option value="kangoo">🚐 Renault Kangoo (Carga Ligera)</option>
                  <option value="foton">🚚 Foton Minitruck (Carga 2 Toneladas)</option>
                  <option value="changhe">🚜 Changhe Planchón (Carga Especial)</option>
                </select>
              </div>

              <button type="submit" className="w-full bg-[#0e9604] hover:bg-[#4d843f] text-white font-bold py-5 rounded-2xl mt-4 transition-all shadow-xl shadow-[#0e9604]/30 uppercase text-sm tracking-widest flex items-center justify-center gap-3">
                Solicitar por WhatsApp <Phone className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#0a0a0a] border-t border-[#72796c]/20 py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <Truck className="h-6 w-6 text-[#0e9604]" />
              <span className="font-black text-xl">Rapi Acarreos</span>
            </div>
            <p className="text-[#72796c] text-sm max-w-sm mx-auto md:mx-0">Líderes en transporte de carga liviana y logística urbana en el área metropolitana de Medellín.</p>
          </div>
          <div className="flex flex-col items-center md:items-end justify-center">
            <h4 className="font-bold mb-3 text-[#f7ff16] text-xs uppercase tracking-widest">Contacto Directo</h4>
            <span className="text-white font-bold text-lg mb-2">📲 +57 300 000 0000</span>
            <div className="flex gap-4 mt-2">
              <span className="text-[#72796c] hover:text-[#0e9604] cursor-pointer text-sm font-bold">IG: @rapiacarreos</span>
              <span className="text-[#72796c] hover:text-[#0e9604] cursor-pointer text-sm font-bold">FB: Rapi Acarreos</span>
            </div>
          </div>
        </div>
        <div className="text-center mt-12 pt-8 border-t border-[#72796c]/10">
          <p className="text-[10px] text-[#72796c] uppercase tracking-widest">© 2026 Rapi Acarreos Medellín • Desarrollado por JDY Studio Lab</p>
        </div>
      </footer>
    </div>
  )
}

// ==========================================
// RUTAS OCULTAS
// ==========================================
function PantallaAdmin() { return <div className="p-20 text-white text-center">Panel de Control Privado (Ruta /admin)</div> }
function PantallaConductor() { return <div className="p-20 text-white text-center">Panel de Operador Privado (Ruta /conductor)</div> }

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PantallaCliente />} />
        <Route path="/admin" element={<PantallaAdmin />} />
        <Route path="/conductor" element={<PantallaConductor />} />
      </Routes>
    </BrowserRouter>
  )
}