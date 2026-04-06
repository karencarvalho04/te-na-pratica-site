import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// ── LOGO ──────────────────────────────────────────────────────────────────────
function Logo() {
  return (
    <div className="logo">
      <img
        src="./logote.png"
        alt="Logo TE na Prática"
      />
    </div>
  );
}

// ── NAVBAR ────────────────────────────────────────────────────────────────────
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
   
    

  ];

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <Logo />
        <button
          className="hamburger"
          aria-label="Menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>
        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          {navItems.map((item) => (
            <li
              key={item.label}
              className={item.children ? 'has-dropdown' : ''}
              onMouseEnter={() => item.children && setOpenDropdown(item.label)}
              onMouseLeave={() => item.children && setOpenDropdown(null)}
            >
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                {item.children && <span className="arrow">▾</span>}
              </a>
              {item.children && openDropdown === item.label && (
                <ul className="dropdown">
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <a
                        href={child.href}
                        target={child.external ? '_blank' : undefined}
                        rel={child.external ? 'noopener noreferrer' : undefined}
                        onClick={() => setMenuOpen(false)}
                      >
                        {child.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

// ── HERO ──────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero">
      <img
        src="https://static.wixstatic.com/media/45aca0_a8ebb0fd67ae4bfeb04c1f40a389755c~mv2.png"
        alt="Hero background"
        className="hero-bg"
      />
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 className="hero-title">
          <span>INSPIRAR &</span>
          <span>ENSINAR &</span>
          <span>APRENDER &</span>
          <span>COLABORAR</span>
        </h1>
        <p className="hero-sub">PROMOVENDO A TRANSFORMAÇÃO DIGITAL NO AMBIENTE ESCOLAR</p>
        <a href="#contato" className="btn-primary">Fale conosco</a>
      </div>
    </section>
  );
}

// ── QUEM SOMOS ────────────────────────────────────────────────────────────────
function QuemSomos() {
  return (
    <section id="quem-somos" className="section quem-somos">
      <div className="container two-col">
        <div className="text-col fade-in">
          <h2 className="section-title">QUEM SOMOS</h2>
          <p className="accent-line">APAIXONADOS POR TECNOLOGIA TRANSFORMANDO A EDUCAÇÃO!</p>
          <p>
            Somos parceiros de Educação da Microsoft e estamos transformando a educação por meio
            das tecnologias digitais aliadas às habilidades do século 21. Compreendemos que é
            possível potencializar a aprendizagem dos estudantes por meio da aprendizagem
            significativa, e para isso, auxiliamos professores no desenvolvimento de suas
            competências digitais.
          </p>
          <h3 className="sub-title">FRENTES DE ATUAÇÃO</h3>
          <p>
            Estamos presentes em todas as camadas da Educação Básica, implantando os recursos do
            Office 365 em escolas e redes de ensino, aliado à formação dos professores para o uso
            significativo das tecnologias. Também ajudamos professores a desenvolver suas
            competências digitais com cursos on-line e workshops presenciais.
          </p>
        </div>
        <div className="img-col fade-in delay-1">
          <img
            src="https://static.wixstatic.com/media/45aca0_674b0997dafa4f76a7568f4ee526fcf9~mv2.jpg"
            alt="Equipe TE na Prática"
            className="about-img"
          />
        </div>
      </div>
    </section>
  );
}

// ── SERVIÇOS ──────────────────────────────────────────────────────────────────
const services = [
  { label: 'CURSOS LIVRES PARA PROFESSORES',  href: '#contato', icon: '🎓' },
  { label: 'FORMAÇÕES PERSONALIZADAS PARA ESCOLAS', href: '#contato', icon: '🏫' },
  { label: 'IMPLANTAÇÃO DO OFFICE 365 PARA ESCOLAS', href: '#contato', icon: '💼' },
];

const tags = [
  { label: 'OFFICE 365', href: '#contato' },
  { label: 'CURSOS ON-LINE', href: 'https://www.tenapratica.com.br/loja' },
  { label: 'FORMAÇÕES', href: '#contato' },
  { label: 'MINECRAFT', href: '#contato' },
  { label: 'WORKSHOPS', href: '#contato' },
  { label: 'REVENDA', href: '#contato' },
];

function Servicos() {
  return (
    <section id="servicos" className="section servicos">
      <div className="container">
        <h2 className="section-title centered">NOSSOS SERVIÇOS</h2>
        <div className="services-grid">
          {services.map((s) => (
            <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="service-card">
              <span className="service-icon">{s.icon}</span>
              <span>{s.label}</span>
            </a>
          ))}
        </div>
        <div className="tags-grid">
          {tags.map((t) => (
            <a key={t.label} href={t.href} className="tag-pill">{t.label}</a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── NÚMEROS ───────────────────────────────────────────────────────────────────
function CountUp({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count}</span>;
}

function EmNumeros() {
  const stats = [
    { value: 200, label: 'PROFESSORES CERTIFICADOS', prefix: '+' },
    { value: 150, label: 'ALUNOS ON-LINE', prefix: '+' },
    { value: 2000, label: 'PROFESSORES FORMADOS', prefix: '+' },
  ];

  return (
    <section className="section em-numeros">
      <div className="container">
        <h2 className="section-title centered white">EM NÚMEROS</h2>
        <p className="numeros-sub">
          Atuamos na formação de professores em todo o Brasil auxiliando nos processos de
          certificação MIE, MIE Expert, MIE Trainer e Minecraft Global Mentor.
        </p>
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-value">
                {s.prefix}<CountUp end={s.value} />
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── EVENTOS ───────────────────────────────────────────────────────────────────
function Eventos() {
  return (
    <section className="section eventos">
      <div className="container">
        <h2 className="section-title centered">PRÓXIMOS EVENTOS</h2>
        <div className="no-events">
          <span className="no-events-icon">📅</span>
          <p>Não há eventos no momento</p>
        </div>
      </div>
    </section>
  );
}

// ── CONTATO ───────────────────────────────────────────────────────────────────
function Contato() {
  const [form, setForm] = useState({ nome: '', email: '', mensagem: '' });
  const [sent, setSent] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ nome: '', email: '', mensagem: '' });
  };

  return (
    <section id="contato" className="section contato">
      <div className="container two-col">
        <div className="contato-info fade-in">
          <h2 className="section-title">Como podemos te ajudar?</h2>
          <p>Entre em contato conosco e saiba como a TE na Prática pode transformar sua escola ou carreira.</p>
          <ul className="contact-list">
            <li>
              <span className="contact-icon">✉️</span>
              <a href="mailto:contato@tenapratica.com.br">contato@tenapratica.com.br</a>
            </li>
            <li>
              <span className="contact-icon">📞</span>
              <span>Tel. (047) 99917-5666</span>
            </li>
            <li>
              <span className="contact-icon">📍</span>
              <span>Jaraguá do Sul / SC</span>
            </li>
            <li>
              <span className="contact-icon">🏢</span>
              <span>CNPJ: 35.498.066/0001-38</span>
            </li>
          </ul>
          <div className="social-links">
            <a href="http://www.facebook.com/tenapratica" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://twitter.com/tenapratica" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
            </a>
            <a href="https://www.youtube.com/tenapratica" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg>
            </a>
            <a href="https://instagram.com/tenapratica" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="http://linkedin.com/company/tenapratica" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>

        <div className="contato-form fade-in delay-1">
          {sent ? (
            <div className="form-success">
              <span>✅</span>
              <p>Obrigada pelo envio! Logo entrarei em contato.</p>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="form-group">
                <label htmlFor="nome">Nome</label>
                <input id="nome" name="nome" type="text" value={form.nome} onChange={handle} required placeholder="Seu nome" />
              </div>
              <div className="form-group">
                <label htmlFor="email">E-mail</label>
                <input id="email" name="email" type="email" value={form.email} onChange={handle} required placeholder="seu@email.com" />
              </div>
              <div className="form-group">
                <label htmlFor="mensagem">Mensagem</label>
                <textarea id="mensagem" name="mensagem" rows="5" value={form.mensagem} onChange={handle} required placeholder="Como podemos ajudar?" />
              </div>
              <button type="submit" className="btn-primary">Enviar mensagem</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ── FOOTER ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img
            src="./logote.png"
            alt="Logo TE na Prática"
          />
         
        </div>
        <div className="footer-badges">
          <img
            src="./gtp badge.png"
            alt="Microsoft Global Trainer Partner"
          />
        
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} TE na Prática. Todos os direitos reservados. &nbsp;|&nbsp;
          <a href="#contato">Políticas de entrega, cancelamento e reembolso.</a>
        </p>
      </div>
    </footer>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <QuemSomos />
      <Servicos />
      <EmNumeros />
      <Eventos />
      <Contato />
      <Footer />
    </>
  );
}

export default App;
