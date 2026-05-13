# GourmetPro Landing Page

Landing page premium para o GourmetPro, criada em `React + Vite + Tailwind CSS + Framer Motion`, com suporte a `Português (BR)` e `Español`, visual sofisticado e elementos gastronômicos 3D leves.

## Como rodar localmente

```bash
npm install
npm run dev
```

Para gerar build de produção:

```bash
npm run build
npm run preview
```

## Estrutura principal

- `src/App.jsx`: composição geral da landing page
- `src/components/Header.jsx`: header fixo, menu mobile e switch de idioma
- `src/components/Sections.jsx`: seções da landing page
- `src/components/FloatingFoods.jsx`: elementos gastronômicos flutuantes no scroll
- `src/components/ui.jsx`: componentes utilitários de layout/animação
- `src/data/translations.js`: textos PT/ES, labels, CTAs e SEO
- `src/index.css`: tema visual premium, utilitários globais e efeitos
- `public/3d-food/*`: assets locais com aparência 3D para pizza, burger, sushi, drink, prato e talheres

## Onde personalizar

### Textos e idiomas

Edite:

- `src/data/translations.js`

Ali estão:

- textos das seções
- CTAs
- FAQ
- formulário
- SEO
- labels auxiliares

### WhatsApp e links de contato

Edite:

- `src/data/translations.js`

Procure por:

- `whatsappLink`

### Nome da marca

Edite:

- `src/components/Header.jsx`
- `src/components/Sections.jsx`
- `src/components/App.jsx` se quiser refletir mudanças estruturais
- `src/data/translations.js` para descrição institucional e SEO

### Planos e futuros valores

Edite:

- `src/data/translations.js`

Procure por:

- `plans.items`

Ali você pode mudar:

- nomes dos planos
- recursos
- ordem
- destaque comercial
- textos de proposta

Se quiser adicionar preços futuramente, o ponto correto é cada objeto dentro de `plans.items`.

### Imagens e elementos 3D

Substitua ou adicione assets em:

- `public/3d-food/`

Arquivos atuais:

- `pizza-3d.svg`
- `burger-3d.svg`
- `sushi-3d.svg`
- `drink-3d.svg`
- `gourmet-plate-3d.svg`
- `cutlery-3d.svg`

Posicionamento e comportamento no scroll:

- `src/components/FloatingFoods.jsx`

### Formulário e integração futura

O formulário está preparado visualmente em:

- `src/components/Sections.jsx`

Para integrar com backend, CRM, automação ou API:

1. Adicione estado controlado no formulário.
2. Implemente `onSubmit`.
3. Envie para sua API, webhook, WhatsApp automation ou backend.

## Observações

- Os depoimentos atuais são placeholders editáveis.
- Os CTAs usam link placeholder para WhatsApp.
- O projeto foi organizado para facilitar personalização comercial sem espalhar textos hardcoded.
