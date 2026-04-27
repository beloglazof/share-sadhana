import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { HomePage } from './pages/Home.page';
import { LoginPage } from './pages/Auth/Login.page';
import { RegisterPage } from './pages/Auth/Register.page';
import { AuthLayout } from './components/AuthLayout';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthLayout />, children: [
      { path: '/', element: <HomePage /> }
    ]
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
