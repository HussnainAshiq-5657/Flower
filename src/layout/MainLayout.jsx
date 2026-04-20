import Header from '../components/header/header.jsx';
import { Outlet } from 'react-router';
import Footer from '../components/footer/Footer.jsx';
function MainLayout() {
  return (
    <>
      <div>
        <Header />
        <Outlet />
        <Footer />
      </div>
    </>
  );
}

export default MainLayout;
