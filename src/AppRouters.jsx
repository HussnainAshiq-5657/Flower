import { Routes, Route } from 'react-router';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Catalog from './pages/Catalog.jsx';
import Contacts from './pages/Contacts.jsx';
import NotFound from './pages/NotFound.jsx';
import MainLayout from './layout/MainLayout.jsx';

function AppRouters() {
  return (
    <>
      <div>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/contact" element={<Contacts />} />
            <Route path="/*" element={<NotFound />} />
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default AppRouters;
