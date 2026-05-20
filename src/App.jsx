import React, { useState } from "react";
import {
  ArrowRight,
  Building2,
  ShoppingBag,
  ShieldCheck,
  Sparkles,
  Users,
  Globe2,
  Mail,
  Phone,
  Send,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_NUMBER = "5584996631083";
const EMAIL = "grupoj2br@gmail.com";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const companies = [
    {
      name: "J2 E-Commerce",
      status: "Comércio digital",
      description:
        "Varejo online com foco em tecnologia, eletrônicos, móveis, celulares, computadores e soluções para o dia a dia.",
      icon: ShoppingBag,
    },
    {
      name: "Tybas MKT",
      status: "Marketing & Comunicação",
      description:
        "Agência de marketing voltada para branding, conteúdo, tráfego pago, performance e posicionamento digital.",
      icon: Globe2,
    },
    {
      name: "Cajubi",
      status: "Agro & Alimentos",
      description:
        "Beneficiamento e comercialização de castanhas de caju e derivados, valorizando a força produtiva regional.",
      icon: Building2,
    },
    {
      name: "Sermeltec Informática",
      status: "Tecnologia & Suporte",
      description:
        "Suporte técnico, manutenção de computadores e venda de produtos e soluções de informática.",
      icon: ShieldCheck,
    },
    {
      name: "Consultoria Empresarial",
      status: "Em estruturação",
      description:
        "Assessoria e consultoria em administração de empresas, gestão estratégica e licitações.",
      icon: Sparkles,
    },
  ];

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Olá! Vim pelo site do Grupo J2."
  )}`;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject = encodeURIComponent(
      form.subject || "Contato pelo site do Grupo J2"
    );

    const body = encodeURIComponent(
      `Nome: ${form.name}\nE-mail: ${form.email}\nAssunto: ${form.subject}\n\nMensagem:\n${form.message}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="app">
      <header className="site-header">
        <a href="#" className="brand">
          <div className="logo-box">J2</div>
          <div>
            <strong>GRUPO J2</strong>
            <span>Legado & Futuro</span>
          </div>
        </a>

        <nav className="menu">
          <a href="#sobre">Sobre</a>
          <a href="#negocios">Negócios</a>
          <a href="#contato">Contato</a>
        </nav>

        <a href={whatsappLink} target="_blank" className="header-cta">
          Falar agora
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">Grupo empresarial familiar</span>

            <h1>Construindo marcas, conectando negócios e criando legado.</h1>

            <p>
              O Grupo J2 reúne iniciativas em comércio digital, marketing,
              tecnologia, agroindústria e consultoria, com visão empreendedora,
              responsabilidade e foco em crescimento sustentável.
            </p>

            <div className="hero-actions">
              <a href="#negocios" className="primary-button">
                Conhecer o grupo <ArrowRight size={18} />
              </a>

              <a href={whatsappLink} target="_blank" className="secondary-button">
                Falar no WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-panel">
  <div className="dashboard-header">
    <div>
      <span className="dashboard-label">J2 Executive Dashboard</span>
      <h3>Visão estratégica</h3>
    </div>

    <div className="status-dot"></div>
  </div>

  <div className="dashboard-grid">
    <div className="dashboard-card">
      <small>Operações</small>
      <strong>5</strong>
      <span>frentes ativas</span>
    </div>

    <div className="dashboard-card">
      <small>Base</small>
      <strong>RN</strong>
      <span>origem regional</span>
    </div>

    <div className="dashboard-card">
      <small>Modelo</small>
      <strong>Multi</strong>
      <span>setorial</span>
    </div>

    <div className="dashboard-card">
      <small>Estratégia</small>
      <strong>360º</strong>
      <span>visão empresarial</span>
    </div>
  </div>

  <div className="portfolio-box">
    <h4>Portfólio J2</h4>

    <div className="portfolio-item">
      <span>J2 E-Commerce</span>
      <div className="bar"><div style={{ width: "90%" }}></div></div>
    </div>

    <div className="portfolio-item">
      <span>Tybas MKT</span>
      <div className="bar"><div style={{ width: "82%" }}></div></div>
    </div>

    <div className="portfolio-item">
      <span>Cajubi</span>
      <div className="bar"><div style={{ width: "76%" }}></div></div>
    </div>

    <div className="portfolio-item">
      <span>Sermeltec</span>
      <div className="bar"><div style={{ width: "70%" }}></div></div>
    </div>

    <div className="portfolio-item">
      <span>Consultoria</span>
      <div className="bar"><div style={{ width: "58%" }}></div></div>
    </div>
  </div>
</div>
        </section>

        <section id="sobre" className="section about-section">
          <div className="section-heading centered">
            <span className="eyebrow">Sobre o Grupo</span>
            <h2>Uma marca criada para organizar visão, negócios e futuro.</h2>
            <p>
              Liderado por Jailton André de Oliveira, formado em Direito pela
              Universidade Potiguar, escritor, analista e empreendedor, o Grupo
              J2 nasce como uma estrutura para reunir projetos com propósito,
              gestão e identidade.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-card">
              <Users size={30} />
              <h3>Origem familiar</h3>
              <p>
                O nome J2 representa Jailton e Jimmy: duas gerações conectadas
                por uma ideia de construção, continuidade e legado.
              </p>
            </div>

            <div className="about-card">
              <ShieldCheck size={30} />
              <h3>Gestão e confiança</h3>
              <p>
                A proposta é desenvolver negócios com seriedade, organização,
                profissionalismo e visão de longo prazo.
              </p>
            </div>

            <div className="about-card">
              <Sparkles size={30} />
              <h3>Diversificação</h3>
              <p>
                O grupo atua e se estrutura em diferentes áreas, conectando
                tecnologia, comércio, comunicação, agro e consultoria.
              </p>
            </div>
          </div>
        </section>

        <section id="negocios" className="section">
          <div className="section-heading">
            <span className="eyebrow blue">Ecossistema J2</span>
            <h2>Nossos negócios</h2>
            <p>
              Um conjunto de iniciativas com atuações diferentes, mas orientadas
              pelo mesmo padrão de marca: confiança, inovação e crescimento.
            </p>
          </div>

          <div className="business-grid">
            {companies.map((company) => {
              const Icon = company.icon;

              return (
                <article className="business-card" key={company.name}>
                  <div className="icon-box">
                    <Icon size={28} />
                  </div>
                  <span>{company.status}</span>
                  <h3>{company.name}</h3>
                  <p>{company.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="contato" className="section contact-section">
          <div className="section-heading centered">
            <span className="eyebrow">Contato</span>
            <h2>Vamos conversar sobre o próximo passo?</h2>
            <p>
              Entre em contato para parcerias, oportunidades, consultoria,
              projetos comerciais ou conexões estratégicas.
            </p>
          </div>

          <div className="contact-wrapper">
            <div className="contact-info">
              <a className="info-card" href={whatsappLink} target="_blank">
                <Phone size={26} />
                <div>
                  <h3>WhatsApp</h3>
                  <p>(84) 99663-1083</p>
                </div>
              </a>

              <a className="info-card" href={`mailto:${EMAIL}`}>
                <Mail size={26} />
                <div>
                  <h3>E-mail</h3>
                  <p>{EMAIL}</p>
                </div>
              </a>

              <div className="info-card">
                <Sparkles size={26} />
                <div>
                  <h3>Redes sociais</h3>
                  <p>Canais oficiais em breve.</p>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Seu nome"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Seu e-mail"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Assunto"
                value={form.subject}
                onChange={handleChange}
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Escreva sua mensagem"
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>

              <button type="submit">
                Enviar por e-mail <Send size={18} />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>Grupo J2</strong>
          <p>Construindo marcas, conectando negócios e criando legado.</p>
        </div>

        <p>© 2026 Grupo J2. Todos os direitos reservados.</p>
      </footer>

      <a className="whatsapp-float" href={whatsappLink} target="_blank">
        <MessageCircle size={26} />
      </a>
    </div>
  );
}

export default App;