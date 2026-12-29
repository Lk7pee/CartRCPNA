(function () {
  const c = window.SITE_CONFIG;
  const slug = document.body.dataset.service;
  const service = window.SERVICES.find(item => item.slug === slug || (item.aliases || []).includes(slug));
  if (!service) { location.href = "404.html"; return; }
  const setMeta = (selector, attribute, value) => {
    const meta = document.querySelector(selector);
    if (meta) meta.setAttribute(attribute, value);
  };
  if (service.seoTitle) document.title = service.seoTitle;
  if (service.seoDescription) {
    setMeta('meta[name="description"]', "content", service.seoDescription);
    setMeta('meta[property="og:description"]', "content", service.seoDescription);
  }
  setMeta('meta[property="og:title"]', "content", service.seoTitle || `${service.titulo} | ${c.nomeCurto}`);
  document.querySelector("[data-service-content]").innerHTML = `
    <section class="page-hero"><div class="container"><nav class="breadcrumb" aria-label="Trilha de navegação"><a href="index.html">Início</a> / <a href="index.html#servicos">Serviços</a> / <span aria-current="page">${service.titulo}</span></nav><span class="eyebrow">${service.etiqueta}</span><h1>${service.titulo}</h1><p class="lead">${service.introducao}</p><div class="page-actions"><a class="btn btn-primary" href="index.html">Voltar ao início</a><a class="btn btn-secondary" href="index.html#servicos">Voltar para serviços</a></div></div></section>
    <section class="section"><div class="narrow">
      <article class="content-block notice"><span class="eyebrow">Atendimento</span><h2>Como começar</h2><p>${service.atendimento}</p>${slug === "registro-civil" ? '<a href="registro-de-obito.html">Registro de óbito e orientações para o plantão</a>' : ""}</article>
      <article class="content-block"><h2>Como funciona</h2>${service.comoFunciona.map(p => `<p>${p}</p>`).join("")}</article>
      <article class="content-block"><h2>Documentos comuns</h2><p>Esta lista é apenas orientativa e deve ser confirmada com a serventia:</p><ul class="document-list">${service.documentos.map(d => `<li>${d}</li>`).join("")}</ul><p><strong>Documentos adicionais podem ser solicitados conforme o caso.</strong></p></article>
      <aside class="content-block notice"><span class="eyebrow">Orientação importante</span><h2>Antes de comparecer</h2><p>${service.orientacaoImportante}</p><a class="btn btn-dark" href="index.html#contato">Falar com a serventia</a></aside>
    </div></section>`;
})();
