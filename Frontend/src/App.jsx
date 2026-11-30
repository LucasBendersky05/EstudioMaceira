import './App.css'
import { TarjetaProfesional } from './components/TarjetaProfesional'

/* ------------------------------------------------------------------
   DATOS DEL ESTUDIO
   Completá los campos vacíos de CONTACTO: los botones y datos
   aparecen automáticamente cuando hay un valor cargado.
------------------------------------------------------------------ */
const CONTACTO = {
  domicilio: '', // ej: 'Av. Mitre 123, Azul'
  telefono: '', // ej: '+54 2281 123456'
  whatsapp: '', // solo números con código de país, ej: '5492281123456'
  email: '', // ej: 'contacto@estudiomaceira.com.ar'
  horario: '', // ej: 'Lunes a viernes de 9 a 13 y de 16 a 19 hs'
  mapa: '', // link de Google Maps
}

const PROFESIONALES = [
  { nombre: 'Dr. Jorge Alberto Maceira', rol: 'Fundador del Estudio' },
  { nombre: 'María Diana Maceira', rol: 'Integrante del Estudio' },
  { nombre: 'Martín José Maceira', rol: 'Integrante del Estudio' },
  { nombre: 'Delfina [apellido a confirmar]', rol: 'Integrante del Estudio' },
]

const AREAS = [
  {
    titulo: 'Derecho Civil',
    texto:
      'Conflictos derivados de relaciones civiles, responsabilidad por daños, contratos, derechos reales y sucesiones.',
  },
  {
    titulo: 'Derecho Comercial',
    texto:
      'Relaciones comerciales, contratos, conflictos entre particulares y empresas, y controversias de la actividad empresarial.',
  },
  {
    titulo: 'Derecho Laboral',
    texto:
      'Relaciones individuales del trabajo, despidos, reclamos indemnizatorios y demás controversias laborales.',
  },
  {
    titulo: 'Derecho Agrario',
    texto:
      'Actividad agropecuaria, contratos rurales, arrendamientos, aparcerías y conflictos propios del sector.',
  },
  {
    titulo: 'Defensa del Consumidor',
    texto:
      'Relaciones de consumo, incumplimientos contractuales y reclamos frente a proveedores de bienes y servicios.',
  },
  {
    titulo: 'Seguros',
    texto:
      'Contratos de seguros, cobertura de siniestros, responsabilidad civil y reclamos indemnizatorios.',
  },
  {
    titulo: 'Derecho Bancario',
    texto:
      'Relaciones bancarias y financieras, contratos de crédito, obligaciones bancarias y servicios financieros.',
  },
]

function App() {
  const { domicilio, telefono, whatsapp, email, horario, mapa } = CONTACTO

  return (
    <>
      <header className="hero text-center text-white">
        <div className="container">
          <p className="hero-eyebrow">Estudio jurídico · Azul, Buenos Aires</p>
          <h1 className="display-3 fw-bold titulo-estudio">Estudio Maceira</h1>
          <p className="hero-sub">50 años de trayectoria jurídica</p>
          <a href="#contacto" className="btn btn-outline-light btn-lg mt-3">
            Consultanos
          </a>
        </div>
      </header>

      <main>
        {/* SOBRE EL ESTUDIO */}
        <section className="container seccion" aria-labelledby="sobre-estudio">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-9 text-center">
              <h2 id="sobre-estudio" className="subtitulo">
                Sobre el estudio
              </h2>
              <p className="lead texto-estudio">
                Estudio jurídico con sede en Azul, provincia de Buenos Aires,
                dedicado al asesoramiento jurídico y al ejercicio de la
                abogacía en distintas áreas del derecho. Con más de cinco
                décadas de trayectoria, desarrollamos nuestra actividad en el
                Departamento Judicial de Azul, en el resto de la provincia de
                Buenos Aires y ante la Justicia Federal.
              </p>
            </div>
          </div>
        </section>

        {/* QUIÉNES SOMOS */}
        <section className="seccion seccion-alt" aria-labelledby="quienes-somos">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 col-lg-9">
                <h2 id="quienes-somos" className="subtitulo text-center">
                  Quiénes somos
                </h2>
                <p>
                  El <strong>Estudio Maceira</strong> es un estudio jurídico con
                  más de cincuenta años de historia en el Departamento Judicial
                  de Azul.
                </p>
                <p>
                  Fue fundado por el <strong>Dr. Jorge Alberto Maceira</strong>,
                  quien continúa en el ejercicio activo de la profesión, y cuya
                  trayectoria constituye el origen de una tradición familiar
                  dedicada a la abogacía.
                </p>
                <p>
                  Actualmente, el Estudio está integrado por su fundador y sus
                  hijos, <strong>María Diana Maceira</strong>,{' '}
                  <strong>Martín José Maceira</strong> y{' '}
                  <strong>Delfina [apellido a confirmar]</strong>, quienes dan
                  continuidad a su actividad profesional.
                </p>
                <p>
                  A lo largo de su historia, el Estudio ha desarrollado su labor
                  en diferentes ramas del derecho, combinando la experiencia
                  adquirida durante décadas con una atención personalizada y un
                  compromiso permanente con los intereses de sus clientes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ÁREAS DE PRÁCTICA */}
        <section className="container seccion" aria-labelledby="areas">
          <h2 id="areas" className="subtitulo text-center">
            Áreas de práctica
          </h2>
          <p className="text-center texto-estudio mb-5">
            Asesoramiento y representación jurídica en distintas áreas del
            derecho privado, con asistencia en negociaciones y representación
            en procedimientos judiciales y extrajudiciales.
          </p>
          <div className="row g-4">
            {AREAS.map((area) => (
              <div className="col-12 col-md-6 col-lg-4" key={area.titulo}>
                <article className="area-card h-100">
                  <h3>{area.titulo}</h3>
                  <p>{area.texto}</p>
                </article>
              </div>
            ))}
          </div>
        </section>

        {/* PROFESIONALES */}
        <section className="seccion seccion-alt" aria-labelledby="profesionales">
          <div className="container">
            <h2 id="profesionales" className="subtitulo text-center mb-5">
              Profesionales
            </h2>
            <div className="row justify-content-center g-4">
              {PROFESIONALES.map((p) => (
                <div className="col-12 col-md-6 col-lg-3" key={p.nombre}>
                  <TarjetaProfesional nombre={p.nombre} rol={p.rol} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ÁMBITO DE ACTUACIÓN */}
        <section className="container seccion" aria-labelledby="ambito">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-9 text-center">
              <h2 id="ambito" className="subtitulo">
                Ámbito de actuación
              </h2>
              <p className="ambito-tags">
                <span>Azul</span>
                <span>Provincia de Buenos Aires</span>
                <span>Justicia Federal</span>
              </p>
              <p className="texto-estudio">
                El Estudio desarrolla su actividad principalmente en el{' '}
                <strong>Departamento Judicial de Azul</strong>, extendiendo su
                actuación profesional a otros departamentos judiciales de la
                provincia de Buenos Aires y al ámbito de la{' '}
                <strong>Justicia Federal</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACTO (debajo de las tarjetas) */}
        <section
          id="contacto"
          className="seccion contacto"
          aria-labelledby="titulo-contacto"
        >
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 col-lg-8 text-center">
                <h2 id="titulo-contacto" className="subtitulo text-white">
                  Contacto
                </h2>
                <p className="mb-4">
                  Estamos a su disposición. Para realizar una consulta o
                  concertar una entrevista, puede comunicarse con nuestro
                  Estudio a través de los siguientes medios.
                </p>

                <address className="contacto-datos">
                  <strong>Estudio Maceira</strong>
                  <span>Azul, provincia de Buenos Aires, Argentina</span>
                  {domicilio && <span>Domicilio: {domicilio}</span>}
                  {telefono && (
                    <span>
                      Teléfono: <a href={`tel:${telefono.replace(/\s/g, '')}`}>{telefono}</a>
                    </span>
                  )}
                  {email && (
                    <span>
                      Correo electrónico: <a href={`mailto:${email}`}>{email}</a>
                    </span>
                  )}
                  {horario && <span>Horario de atención: {horario}</span>}
                </address>

                <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
                  {email && (
                    <a className="btn btn-light" href={`mailto:${email}`}>
                      Enviar un correo
                    </a>
                  )}
                  {whatsapp && (
                    <a
                      className="btn btn-success"
                      href={`https://wa.me/${whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Contactar por WhatsApp
                    </a>
                  )}
                  {mapa && (
                    <a
                      className="btn btn-outline-light"
                      href={mapa}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Cómo llegar
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer text-center">
        <p className="mb-0">
          © {new Date().getFullYear()} Estudio Maceira · Azul, Buenos Aires,
          Argentina
        </p>
      </footer>
    </>
  )
}

export default App
