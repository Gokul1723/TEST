import { Outlet } from 'react-router-dom';
import Header from '../components/Headers/Header';
import Sidebar from '../components/Sidebars/Sidebar';
import Footer from '../components/Footers/Footer';

const DashboardLayout = () => {
  return (
    <section
      className="w-full grid h-screen"
      style={{
        gridTemplateAreas: `
            "leftSide header header"
            "leftSide body body"
            "leftSide footer footer"
          `,
        gridTemplateRows: 'auto 1fr auto',
        gridTemplateColumns: 'auto 1fr auto',
      }}
    >
      <div className="header sticky top-0" style={{ gridArea: 'header' }}>
        <Header />
      </div>
      <div className="leftSide h-[100vh] bg-[#12344D]" style={{ gridArea: 'leftSide' }}>
        <Sidebar />
      </div>
      <div className="body overflow-auto bg-gray-100" style={{ gridArea: 'body' }}>
        <Outlet />
      </div>
      {/* <div className="footer bg-blue" style={{ gridArea: 'footer' }}>
        <Footer />
      </div> */}
    </section>
  );
};

export default DashboardLayout;
