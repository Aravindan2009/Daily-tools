import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/Home';
import InvoiceGenerator from './tools/invoice/InvoiceGenerator';
import QRGenerator from './tools/qr/QRGenerator';
import MockupTool from './tools/mockup/MockupTool';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="invoice" element={<InvoiceGenerator />} />
          <Route path="qr" element={<QRGenerator />} />
          <Route path="mockup" element={<MockupTool />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
