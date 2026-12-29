(function () {
  const c = window.SITE_CONFIG;
  const mapsQuery = `Cartório de Registro Civil de Abreu e Lima, ${c.endereco}, ${c.referencia}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
  const current = location.pathname.split("/").pop() || "index.html";
  const homePrefix = current === "index.html" || current === "" ? "" : "index.html";
  const link = (hash, label) => `<a href="${homePrefix}${hash}">${label}</a>`;

  document.querySelector("[data-site-header]").innerHTML = `
    <a class="skip-link" href="#conteudo">Ir para o conteúdo principal</a>
    <div class="utility"><div class="container utility-inner"><span>Expediente em dias úteis: 8h–12h e 14h–16h</span><a href="tel:${c.telefoneHref}">${c.telefoneServentia}</a></div></div>
    <div class="nav-wrap"><div class="container navbar">
      <a class="brand" href="${homePrefix || "index.html"}" aria-label="${c.nomeCurto} — página inicial">
        <span class="logo-placeholder"><img src="img/logo.png" width="1254" height="1254" alt=""></span>
        <span><strong>${c.nomeCurto}</strong><small>${c.subtituloInstitucional}</small></span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-principal" aria-label="Abrir menu"><span></span><span></span><span></span></button>
      <nav id="menu-principal" class="main-nav" aria-label="Navegação principal">
        ${link("#sobre", "Sobre")}${link("#servicos", "Serviços")}${link("#servicos-digitais", "CRC Digital")}
        ${link("#plantao-obito", "Plantão de Óbito")}${link("#contato", "Contato")}${link("#duvidas", "Dúvidas")}
      </nav>
    </div></div>`;

  const instagram = c.instagram ? `<a href="${c.instagram}" target="_blank" rel="noopener noreferrer">Instagram <span class="sr-only">(abre em nova aba)</span></a>` : "";
  document.querySelector("[data-site-footer]").innerHTML = `
    <div class="container footer-grid">
      <div><div class="footer-brand"><span class="logo-placeholder small"><img src="img/logo.png" width="1254" height="1254" alt=""></span><strong>${c.nomeCurto}</strong></div><p>${c.nomeInstituicao}</p><p>CNPJ ${c.cnpj}</p><p>${c.responsavel} · ${c.cargoResponsavel}</p></div>
      <div><h2>Navegação</h2><a href="${homePrefix || "index.html"}">Início</a>${link("#sobre", "Sobre")}${link("#servicos", "Serviços")}<a href="${c.justicaAberta}" target="_blank" rel="noopener noreferrer">Justiça Aberta <span class="sr-only">(abre em nova aba)</span></a>${link("#contato", "Contato")}<a href="politica-privacidade.html">Política de Privacidade</a></div>
      <div><h2>Fale conosco</h2><a href="tel:${c.telefoneHref}">${c.telefoneServentia}</a><a href="mailto:${c.email}">${c.email}</a>${instagram}<p>${c.endereco}.<br>${c.referencia}</p><a href="${mapsUrl}">Como chegar</a><a href="${homePrefix}#plantao-obito">Plantão de Óbito</a><p>Ligue antes de comparecer ao plantão.</p></div>
    </div><div class="container footer-bottom"><span>© ${c.anoCopyright} ${c.nomeCurto}. Direitos reservados.</span><span>Desenvolvido por: ${c.desenvolvedor}</span></div>`;

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  function closeMenu() { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Abrir menu"); document.body.classList.remove("menu-open"); }
  toggle.addEventListener("click", () => { const open = !nav.classList.contains("open"); nav.classList.toggle("open", open); toggle.setAttribute("aria-expanded", String(open)); toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu"); document.body.classList.toggle("menu-open", open); });
  nav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { closeMenu(); toggle.focus(); } });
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
