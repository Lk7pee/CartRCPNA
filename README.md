# Site institucional — RCPN Abreu e Lima

Site estático, responsivo e sem dependências externas. Pode ser aberto diretamente pelo `index.html` ou servido por qualquer hospedagem de arquivos estáticos.

## Estrutura

- `index.html`: página inicial;
- `registro-civil.html`, `segunda-via-certidao.html`, `casamento-civil.html`, `livro-e.html`, `uniao-estavel.html`, `retificacoes.html`, `alteracao-nome.html` e `cpf.html`: páginas dos serviços de RCPN;
- `registro-de-nascimento.html`, `habilitacao-de-casamento.html` e `registro-de-obito.html`: páginas antigas mantidas como compatibilidade;
- `politica-privacidade.html`: política de privacidade;
- `404.html`: página de erro;
- `assets/js/config.js`: dados institucionais e configurações;
- `assets/js/services.js`: conteúdo dos serviços;
- `assets/css/style.css`: identidade visual e responsividade.

## Personalização

1. **Logo:** os espaços reservados estão no cabeçalho e rodapé. Quando os arquivos forem fornecidos, crie uma pasta de imagens e substitua os blocos `.logo-placeholder` por elementos `img` com texto alternativo, largura e altura definidos.
2. **Cores:** altere somente as variáveis no início de `assets/css/style.css`. A paleta atual usa azul-marinho, branco azulado e o gradiente bronze/dourado informado.
3. **Dados:** edite `assets/js/config.js`. O Instagram está vazio e, por isso, não aparece no site.
4. **Serviços:** edite `assets/js/services.js`. Os textos são orientativos para não criar exigências não confirmadas.
5. **CRC Digital:** o botão aponta para `https://home.registrocivil.org.br/`.
6. **E-mail e formulário:** em computadores, os links de e-mail e o formulário abrem uma nova mensagem no Gmail. Em celulares e tablets, usam `mailto:` para abrir o aplicativo de e-mail configurado no dispositivo. O site não armazena nem envia diretamente o conteúdo.
7. **Domínio e SEO:** substitua `www.seudominio.com.br` no `sitemap.xml`, descomente a linha correspondente no `robots.txt` e adicione URLs canônicas e Open Graph absolutas quando o domínio for definido.

## Observações de privacidade

O CPF e o telefone pessoal do titular não foram publicados no frontend, evitando exposição desnecessária de dados pessoais. O site apresenta apenas o telefone institucional. A política de privacidade deve passar por revisão jurídica antes da publicação.

## Teste local

Use um servidor estático para validar a navegação:

```powershell
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`.
# CartRCPNA
