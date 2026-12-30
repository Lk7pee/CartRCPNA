(function () {
  const services = window.SERVICES;
  const days = document.getElementById("duty-days").textContent;
  const time = document.getElementById("duty-time").textContent.toLowerCase();
  document.querySelector("[data-duty-hours]").textContent = `${days}, ${time}`;
  const bySlug = slug => services.find(service => service.slug === slug);

  const shortcutGrid = document.querySelector("[data-service-shortcuts]");
  if (shortcutGrid) {
    shortcutGrid.innerHTML = window.SERVICE_SHORTCUTS.map((slug, index) => {
      const service = bySlug(slug);
      if (!service) return "";
      return `
        <a class="shortcut-card" href="${service.slug}.html">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <strong>${service.tituloCurto}</strong>
          <small>${service.atalhoResumo}</small>
        </a>`;
    }).join("");
  }

  const serviceGrid = document.querySelector("[data-services]");
  serviceGrid.innerHTML = services.map((s, index) => `
    <article class="service-card">
      <span class="service-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
      <p class="eyebrow">${s.etiqueta}</p><h3>${s.titulo}</h3><p>${s.resumo}</p>
      <a href="${s.slug}.html" aria-label="Saiba mais sobre ${s.titulo}">Saiba mais →</a>
    </article>`).join("");

  const faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach(button => button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    document.getElementById(button.getAttribute("aria-controls")).hidden = expanded;
  }));

  function prepareEmail(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const status = form.querySelector(".form-status");
    status.hidden = true;
    form.querySelectorAll(".field-error").forEach(el => el.textContent = "");
    if (form.website.value) return;
    if (!form.checkValidity()) {
      [...form.elements].forEach(field => {
        if (!field.validity || field.validity.valid) return;
        const error = document.getElementById(`${field.id}-error`);
        if (error) error.textContent = field.validity.typeMismatch ? "Informe um e-mail válido." : "Preencha este campo corretamente.";
      });
      form.reportValidity();
      return;
    }
    const subject = `[Cartório de Registro Civil] ${form.assunto.value}`;
    const body = `Nome: ${form.nome.value}\nE-mail para resposta: ${form.email.value}\n\nMensagem:\n${form.mensagem.value}`;
    const device = window.openCartorioEmail({ subject, body });
    status.hidden = false;
    status.textContent = device === "mobile" ? "Abrindo o aplicativo de e-mail do dispositivo…" : "Abrindo o Gmail com a mensagem preenchida…";
  }
  document.querySelectorAll("form.form-card").forEach(form => {
    form.addEventListener("submit", prepareEmail);
  });
})();
