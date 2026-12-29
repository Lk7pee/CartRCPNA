# Site institucional — Cartório de Registro Civil de Abreu e Lima

Site estático, responsivo e sem dependências externas. Pode ser aberto diretamente pelo `index.html` ou servido por qualquer hospedagem de arquivos estáticos.

## Estrutura

- `index.html`: página inicial;
- `registro-civil.html`, `segunda-via-certidao.html`, `casamento-civil.html`, `livro-e.html`, `uniao-estavel.html`, `retificacoes.html`, `alteracao-nome.html` e `cpf.html`: páginas dos serviços do Cartório de Registro Civil;
- `registro-de-nascimento.html` e `habilitacao-de-casamento.html`: páginas antigas mantidas como compatibilidade;
- `registro-de-obito.html`: orientações para registro de óbito e acesso ao plantão;
- `politica-privacidade.html`: política de privacidade;
- `404.html`: página de erro;
- `assets/js/config.js`: dados institucionais e configurações;
- `assets/js/services.js`: conteúdo dos serviços;
- `assets/css/style.css`: identidade visual e responsividade.

## Personalização

1. **Imagens:** a logo e a imagem institucional ficam em `img/logo.png` e `img/institucional.png`. Ambas são exibidas inteiras, sem corte.
2. **Cores:** altere somente as variáveis no início de `assets/css/style.css`. A paleta atual usa azul-marinho, branco azulado e o gradiente bronze/dourado informado.
3. **Dados:** edite `assets/js/config.js`. O Instagram está vazio e, por isso, não aparece no site.
4. **Serviços:** edite `assets/js/services.js`. Os textos são orientativos para não criar exigências não confirmadas.
5. **CRC Digital:** o botão aponta para `https://home.registrocivil.org.br/`.
6. **E-mail e formulário:** em computadores, os links de e-mail e o formulário abrem uma nova mensagem no Gmail. Em celulares e tablets, usam `mailto:` para abrir o aplicativo de e-mail configurado no dispositivo. O site não armazena nem envia diretamente o conteúdo.
7. **Domínio e SEO:** substitua `www.seudominio.com.br` no `sitemap.xml`, descomente a linha correspondente no `robots.txt` e adicione URLs canônicas e Open Graph absolutas quando o domínio for definido.

## Plantão de registro de óbito

A seção `#plantao-obito` de `index.html` reúne o horário, os telefones e a documentação. O contato, as dúvidas frequentes, as páginas de serviço e o rodapé apontam para essa mesma orientação.

## Observações de privacidade

O telefone do oficial responsável está disponível como canal adicional para dificuldades no atendimento do plantão. A política de privacidade deve passar por revisão jurídica antes da publicação.

## Teste local

Use um servidor estático para validar a navegação:

```powershell
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`.
