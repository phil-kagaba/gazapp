import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import CustomerSidebar from '../components/common/CustomerSidebar';
import '../styles/globals.css';
import '../styles/sidebar.css';

const CustomerLayout = ({ children }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ display: 'flex', flex: 1 }}>
        <CustomerSidebar />
        <main className="main-layout" style={{ width: '100%' }}>
          <div className="main-content">{children}</div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default CustomerLayout;
