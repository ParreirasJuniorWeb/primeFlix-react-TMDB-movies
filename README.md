# 🎬 PremiFlix

> Um clone moderno da Netflix desenvolvido com **React + Vite**, consumindo a **TMDB API** e estruturado com princípios de **Clean Architecture**.

<p align="center">
  <img src="https://img.shields.io/badge/React-18-blue?logo=react" />
  <img src="https://img.shields.io/badge/Vite-5-purple?logo=vite" />
  <img src="https://img.shields.io/badge/TMDB-API-orange" />
  <img src="https://img.shields.io/badge/License-MIT-green" />
</p>

---

# 📖 Sobre o Projeto

O **PremiFlix** é uma aplicação inspirada na experiência da Netflix, focada em:

- 🎥 Descoberta de filmes
- 🔍 Busca em tempo real
- ⭐ Sistema de favoritos
- 🎬 Exibição de trailers e detalhes completos
- 📱 Interface responsiva
- 🧱 Arquitetura escalável e organizada

O projeto foi criado com foco em **boas práticas de arquitetura frontend**, separando responsabilidades entre serviços, hooks, componentes e páginas.

---

# ✨ Preview

<p align="center">
  <img src="./public/preview.png" alt="PremiFlix Preview" width="100%" />
</p>

<p align="center">
  <a href="https://SEU_DEPLOY.vercel.app">
    <img src="https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel" />
  </a>
</p>

---

# 🚀 Funcionalidades

| Feature | Status | Descrição |
|---|---|---|
| 🎥 Filmes em cartaz | ✅ | Lista dinâmica consumindo TMDB API |
| 🔍 Busca inteligente | ✅ | Busca instantânea de filmes |
| 🎬 Página de detalhes | ✅ | Trailer, sinopse e gêneros |
| ⭐ Favoritos | ✅ | Persistência com LocalStorage |
| 🌀 Loading states | ✅ | Skeletons e loaders |
| 🛡️ Tratamento de erros | ✅ | Error Boundaries + fallback |
| 📱 Responsividade | ✅ | Mobile-first |
| 🌙 Dark Theme | ✅ | Inspirado na Netflix |

---

# 🛠️ Stack Tecnológica

## Frontend

- React 18
- Vite 5
- React Router DOM
- Axios

## Estilização

- Styled Components
- CSS Modules

## Arquitetura

- Clean Architecture
- Custom Hooks
- Services Layer
- Component-based Architecture

## Estado

- React Hooks
- LocalStorage

---

# 🧱 Arquitetura do Projeto

O projeto segue uma estrutura inspirada em **Clean Architecture**, separando responsabilidades para manter o código escalável e de fácil manutenção.

```bash
premiflix/
│
├── src/
│   ├── services/          # Comunicação com APIs
│   │   └── movies.js
│   │
│   ├── hooks/             # Regras de negócio e lógica
│   │   ├── useMovies.js
│   │   └── useFavorites.js
│   │
│   ├── components/        # Componentes reutilizáveis
│   │   ├── MovieCard.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── ErrorBoundary.jsx
│   │
│   ├── pages/             # Páginas da aplicação
│   │   ├── Home.jsx
│   │   └── MovieDetails.jsx
│   │
│   ├── utils/             # Helpers e funções utilitárias
│   │
│   └── App.jsx
│
├── .env.example
├── vite.config.js
└── README.md
```

---

# 🔄 Fluxo da Aplicação

```mermaid
graph TD

A[TMDB API] --> B[services/movies.js]
B --> C[hooks/useMovies.js]
C --> D[components/MovieCard.jsx]
D --> E[pages/Home.jsx]
```

---

# 🎯 Conceitos Aplicados

## 1️⃣ Services Layer

Responsável apenas pela comunicação com APIs.

```js
// services/movies.js

export const fetchNowPlaying = async () => {
  const { data } = await api.get('/movie/now_playing');
  return data.results;
};
```

---

## 2️⃣ Hooks Layer

Responsável pela lógica de negócio e gerenciamento de estado.

```js
// hooks/useMovies.js

export const useMovies = () => {
  const [movies, setMovies] = useState([]);

  const fetchMovies = useCallback(async () => {
    const data = await fetchNowPlaying();
    setMovies(data);
  }, []);

  return {
    movies,
    fetchMovies
  };
};
```

---

## 3️⃣ Components Layer

Componentes visuais e reutilizáveis.

```jsx
// components/MovieCard.jsx

const MovieCard = ({ movie, onFavorite }) => (
  <div className="movie-card">
    <img src={movie.poster_path} alt={movie.title} />

    <button onClick={() => onFavorite(movie)}>
      ⭐
    </button>
  </div>
);
```

---

# ⚙️ Instalação

## Pré-requisitos

- Node.js 18+
- npm ou yarn
- Chave da TMDB API

---

## Clone o projeto

```bash
git clone https://github.com/SEU_USUARIO/PremiFlix.git
```

```bash
cd PremiFlix
```

---

## Configure as variáveis de ambiente

```bash
cp .env.example .env
```

Adicione sua chave da TMDB:

```env
VITE_TMDB_API_KEY=SUA_CHAVE
```

---

## Instale as dependências

```bash
npm install
```

---

## Rode o projeto

```bash
npm run dev
```

Acesse:

```bash
http://localhost:5173
```

---

# 🔍 Endpoints Utilizados

| Endpoint | Descrição |
|---|---|
| `/movie/now_playing` | Filmes em cartaz |
| `/search/movie` | Busca de filmes |
| `/movie/{id}` | Detalhes do filme |
| `/genre/movie/list` | Lista de gêneros |

---

# 📱 Responsividade

O projeto foi desenvolvido utilizando abordagem **Mobile First**, garantindo ótima experiência em:

- 📱 Smartphones
- 💻 Desktop
- 📺 Tablets

---

# ⚡ Performance

- ✅ Code Splitting
- ✅ Lazy Loading
- ✅ Component Memoization
- ✅ Image Optimization
- ✅ Excelente pontuação Lighthouse

```txt
⚡ Lighthouse Score: 95+
⚡ Bundle Size: < 200kb
⚡ TTFB: < 300ms
```

---

# 🧪 Testes

## Rodar testes unitários

```bash
npm test
```

## Rodar testes E2E

```bash
npm run cypress
```

---

# 🤝 Contribuindo

Contribuições são sempre bem-vindas!

```bash
# Fork → Clone → Nova Branch → Commit → Push → PR
```

### Passos

1. Fork o projeto

2. Crie uma branch:

```bash
git checkout -b feature/minha-feature
```

3. Commit:

```bash
git commit -m "feat: minha nova feature"
```

4. Push:

```bash
git push origin feature/minha-feature
```

5. Abra um Pull Request 🚀

---

# 👨‍💻 Autor

### Seu Nome

- LinkedIn: https://linkedin.com/in/seu-link
- Portfólio: https://seusite.com

---

# 📄 Licença

Este projeto está sob a licença MIT.

---

# 🙌 Agradecimentos

- TMDB API
- React Team
- Vite
- Comunidade Open Source

---

<p align="center">
  Feito com ❤️ usando React + Clean Architecture
</p>

<p align="center">
  ⭐ Se gostou do projeto, deixe uma estrela no repositório!
</p>