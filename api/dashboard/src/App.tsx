import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import GlobalStyle from "./GlobalStyles"
import Home from './pages/Home/Home';
import Login from './pages/Login/Login'
import Results from './pages/Results/Results';
import ItemStats from './pages/ItemStats/ItemStats';
import DatabaseInfo from './pages/DatabaseInfo/DatabaseInfo';
import Settings from './pages/Settings/Settings';
import Notifications from './pages/Notifications/Notifications';
import Footer from "./components/Footer/Footer"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";


const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <GlobalStyle />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/results" element={<Results />} />
          <Route path="/item-stats" element={<ItemStats />} />
          <Route path="/database-info" element={<DatabaseInfo />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/notifications" element={<Notifications />} />
        </Routes>
        <Footer />
      </Router>
    </QueryClientProvider>
  )
}

export default App
