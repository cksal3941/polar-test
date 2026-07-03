import ProductList from './components/ProductList'
import SuccessPage from './pages/SuccessPage'

export default function App() {
  if (window.location.pathname === '/success') return <SuccessPage />
  return <ProductList />
}
