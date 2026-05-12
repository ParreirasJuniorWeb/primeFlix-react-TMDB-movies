import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import App from './App.jsx';

import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

// import pages 
import Home from "./pages/Home/Home";
import Movie from "./pages/Movie/Movie";
import ErrorRoute from "./pages/ErrorRoute/ErrorRoute";
import Favorites from "./pages/Favorites/Favorites";

// ErrorBoundary 
import { ErrorBoundary } from 'react-error-boundary';
import FallbackComponent from './components/ErrorBoundary/ErrorBoundary';
import Search from './pages/Search/Search.jsx';
import AllMovies from "./pages/AllMovies/AllMovies";

// Create Router
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    // errorElement: <ErrorRoute />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/movie/:id",
        element: <Movie />,
      },
      {
        path: "/favorites",
        element: <Favorites />,
      },
      {
        path: "/search",
        element: <Search />,
      },
      {
        path: "/movies",
        element: <AllMovies />,
      },
    {
      path: "*",
      element: <ErrorRoute />,
    }]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary FallbackComponent={<FallbackComponent />} onReset={() => {
      // Reset the state of your app so the error doesn't happen again

      // window.location.reload(); => se necessário,
      // o reset manual pode ser feito recarregando a página,
      // ou limpando o estado global, etc.

      // Mas, por padrão, o ErrorBoundary irá tentar renderizar
      // novamente o componente filho,
      // então, se o erro for corrigido,
      // ele pode ser resolvido sem recarregar a página.

      // Se o erro persistir, o FallbackComponent
      // continuará sendo exibido até que o erro seja corrigido ou a
      // página seja recarregada.

      // Se o erro for corrigido, 
      // o ErrorBoundary tentará renderizar novamente o componente filho,
      //  e se o erro persistir, o FallbackComponent continuará 
      // sendo exibido.
    }}>
      <RouterProvider router={router} />
    </ErrorBoundary>
  </StrictMode>,
)