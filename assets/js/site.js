(function () {
  const c = window.SITE_CONFIG;
  const current = location.pathname.split("/").pop() || "index.html";
  const homePrefix = current === "index.html" || current === "" ? "" : "index.html";
  const link = (hash, label) => `<a href="${homePrefix}${hash}">${label}</a>`;

  document.querySelector("[data-site-header]").innerHTML = `
    <a class="skip-link" href="#conteudo">Ir para o conteúdo principal</a>
    <div class="utility"><div class="container utility-inner"><span>Atendimento: seg. a sex., 8h–12h e 14h–16h</span><a href="tel:+5581985093030">${c.telefoneServentia}</a></div></div>
    <div class="nav-wrap"><div class="container navbar">
      <a class="brand" href="${homePrefix || "index.html"}" aria-label="${c.nomeCurto} — página inicial">
        <span class="logo-placeholder" aria-hidden="true">LOGO</span>
        <span><strong>${c.nomeCurto}</strong><small>CNS ${c.cns} · ${c.subtituloInstitucional}</small></span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-principal" aria-label="Abrir menu"><span></span><span></span><span></span></button>
      <nav id="menu-principal" class="main-nav" aria-label="Navegação principal">
        ${link("#sobre", "Sobre")}${link("#servicos", "Serviços")}${link("#servicos-digitais", "CRC Digital")}
        <a href="${c.justicaAberta}" target="_blank" rel="noopener noreferrer">Justiça Aberta <span class="sr-only">(abre em nova aba)</span></a>
        ${link("#contato", "Contato")}${link("#duvidas", "Dúvidas")}
      </nav>
    </div></div>`;

  const instagram = c.instagram ? `<a href="${c.instagram}" target="_blank" rel="noopener noreferrer">Instagram <span class="sr-only">(abre em nova aba)</span></a>` : "";
  document.querySelector("[data-site-footer]").innerHTML = `
    <div class="container footer-grid">
      <div><div class="footer-brand"><span class="logo-placeholder small" aria-hidden="true">LOGO</span><strong>${c.nomeCurto}</strong></div><p>${c.nomeInstituicao}</p><p>CNS ${c.cns} · CNPJ ${c.cnpj}</p><p>${c.responsavel} · ${c.cargoResponsavel}</p></div>
      <div><h2>Navegação</h2><a href="${homePrefix || "index.html"}">Início</a>${link("#sobre", "Sobre")}${link("#servicos", "Serviços")}${link("#contato", "Contato")}<a href="politica-privacidade.html">Política de Privacidade</a></div>
      <div><h2>Fale conosco</h2><a href="tel:+5581985093030">${c.telefoneServentia}</a><a href="mailto:${c.email}">${c.email}</a><a href="https://wa.me/${c.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp <span class="sr-only">(abre em nova aba)</span></a>${instagram}<p>${c.endereco}, CEP ${c.cep}</p></div>
    </div><div class="container footer-bottom"><span>© ${c.anoCopyright} ${c.nomeCurto}. Direitos reservados.</span><span>Desenvolvido por: ${c.desenvolvedor}</span></div>`;

  const whatsappMessage = "Olá, gostaria de informações sobre um serviço do Cartório de Registro Civil das Pessoas Naturais de Abreu e Lima.";
  const whatsappUrl = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
  document.body.insertAdjacentHTML("beforeend", `
    <a class="whatsapp-float" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" aria-label="Conversar com o cartório pelo WhatsApp — abre em nova aba">
      <span class="whatsapp-tooltip" aria-hidden="true">Fale conosco</span>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M21 11.5a8.38 8.38 0 0 1-9 8.5 9.5 9.5 0 0 1-3.8-.8L3 21l1.8-5.2A8.7 8.7 0 1 1 21 11.5Z"/>
        <path d="M8.2 7.6c.2-.4.5-.4.8-.4h.4c.2 0 .4.1.5.5l.8 1.8c.1.3 0 .5-.2.7l-.6.7c-.2.2-.1.4 0 .6.7 1.2 1.6 2.1 2.8 2.7.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.7-.2l1.8.8c.3.2.5.3.5.5 0 .3-.2 1.5-1.1 2.1-.6.4-1.3.6-2.1.4-1-.2-2.3-.7-4-2.2-2.2-1.9-3.5-4.4-3.6-5.2 0-.7.2-1.3.5-1.7Z"/>
      </svg>
    </a>`);

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  function closeMenu() { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Abrir menu"); document.body.classList.remove("menu-open"); }
  toggle.addEventListener("click", () => { const open = !nav.classList.contains("open"); nav.classList.toggle("open", open); toggle.setAttribute("aria-expanded", String(open)); toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu"); document.body.classList.toggle("menu-open", open); });
  nav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeMenu(); toggle.focus(); } });
  document.addEventListener("click", e => { if (nav.classList.contains("open") && !e.target.closest(".navbar")) closeMenu(); });

  const isMobileEmailDevice = () => /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent);
  window.openCartorioEmail = ({ subject = "", body = "" } = {}) => {
    const mailto = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (isMobileEmailDevice()) {
      window.location.href = mailto;
      return "mobile";
    }
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(c.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmail, "_blank", "noopener,noreferrer");
    return "desktop";
  };
  if (!isMobileEmailDevice()) {
    const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(c.email)}`;
    document.querySelectorAll(`a[href^="mailto:${c.email}"]`).forEach(emailLink => {
      emailLink.href = gmailCompose;
      emailLink.target = "_blank";
      emailLink.rel = "noopener noreferrer";
      emailLink.setAttribute("aria-label", `${c.email} — abrir no Gmail em nova aba`);
    });
  }
})();
