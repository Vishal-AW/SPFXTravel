//import React, { useState } from 'react';
import * as React from "react";
import Header from './components/Header';
import Sidebar from './components/Sidebar';
//import TravelDashboard from './components/TravelDashboard';
import { useState } from "react";
import DashboardPage from "./pages/DashboardPage";
import PaymentModePage from "./pages/PaymentModePage";
import TravelPolicyPage from "./pages/TravelPolicyPage";
import CurrencyTypePage from "./pages/CurrencyTypePage";
import CurrencyPage from "./pages/CurrencyPage";
import ApproverRoutePage from "./pages/ApproverRoutePage";
import TravelRequestPage from "./pages/TravelRequestPage";
//import { ITRxProps } from "./webparts/tRx/components/ITRxProps";

//const App: React.FC = (props: ITRxProps) => {
//const App: React.FC<ITRxProps> = ({props}) => {
//export default function App({ props }: any): JSX.Element {
export default function App(props: any): JSX.Element {
 
  const [activeNav, setActiveNav] = useState('home');
  const [currentPage, setCurrentPage] = useState('dashboard');
  
  const getBreadcrumb = () => {
    switch (currentPage) {
      case 'new-request':
        return ['Travexio', 'Dashboard', 'New Travel Request'];
      case 'approver-route':
        return ['Travexio', 'Master', 'Approver Route'];
      case 'currency':
        return ['Travexio', 'Master', 'Currency'];
      case 'currency-type':
        return ['Travexio', 'Master', 'Currency Type'];
      case 'travel-policy':
        return ['Travexio', 'Master', 'Travel Policy'];
      case 'payment-mode':
        return ['Travexio', 'Master', 'Payment Mode'];
      default:
        return ['Travexio', 'Dashboard'];
    }
  };

  const navigationItems = [
    {
      id: 'home',
      label: 'Home',
      icon: 'home',
      active: activeNav === 'home'
    },
    {
      id: 'master',
      label: 'Master',
      icon: 'folder',
      hasSubmenu: true,
      active: activeNav === 'master' || 
              activeNav === 'approver-route' || 
              activeNav === 'currency' || 
              activeNav === 'currency-type' || 
              activeNav === 'travel-policy' || 
              activeNav === 'payment-mode',
      submenuItems: [
        { id: 'approver-route', label: 'Approver Route' },
        { id: 'currency', label: 'Currency' },
        { id: 'currency-type', label: 'Currency Type' },
        { id: 'travel-policy', label: 'Travel Policy' },
        { id: 'payment-mode', label: 'Payment Mode' }
      ]
    },
  ];

  const handleAddNewRequest = () => {
    setCurrentPage('new-request');
  };

  const handleBackToDashboard = () => {
    setCurrentPage('dashboard');
  };

  const handleSaveRequest = (formData: any) => {
    console.log('Saving travel request:', formData);
    setCurrentPage('dashboard');
  };

  const handleNavigationClick = (itemId: string) => {
    setActiveNav(itemId);
    
    // Handle page navigation
    switch (itemId) {
      case 'home':
        setCurrentPage('dashboard');
        break;
      case 'approver-route':
        setCurrentPage('approver-route');
        break;
      case 'currency':
        setCurrentPage('currency');
        break;
      case 'currency-type':
        setCurrentPage('currency-type');
        break;
      case 'travel-policy':
        setCurrentPage('travel-policy');
        break;
      case 'payment-mode':
        setCurrentPage('payment-mode');
        break;
      default:
        setCurrentPage('dashboard');
    }
    
    console.log('Navigation clicked:', itemId);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'new-request':
        return (
          <TravelRequestPage props={props}
            onBack={handleBackToDashboard} 
            onSave={handleSaveRequest} 
          />
        );
      case 'approver-route':
        return <ApproverRoutePage {...props}/>;
      case 'currency':
        return <CurrencyPage {...props} />;
//         return <CurrencyPage props={props}
//  />;
      case 'currency-type':
        return <CurrencyTypePage {...props}/>;
      case 'travel-policy':
        return <TravelPolicyPage {...props}/>;
      case 'payment-mode':
        return <PaymentModePage {...props}/>;
      case 'dashboard':
      default:
        return <DashboardPage onAddNewRequest={handleAddNewRequest} props={props} />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar 
        navigationItems={navigationItems}
        onNavigationClick={handleNavigationClick}
      />
      <div className="main-content">
        <Header breadcrumb={getBreadcrumb()} />
        {renderContent()}
      </div>
    </div>
  );
};

//export default App;