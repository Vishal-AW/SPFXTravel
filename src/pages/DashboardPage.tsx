import React from 'react';
import TravelDashboard from '../components/TravelDashboard';
//import { WebPartContext } from '@microsoft/sp-webpart-base';

interface DashboardPageProps {
  onAddNewRequest: () => void;
  props:any;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ onAddNewRequest, props }) => {
  return (
    <div className="dashboard-page">
      <div className="page-container">
        <div className="page-content">
          <TravelDashboard onAddNewRequest={onAddNewRequest} props={props}/>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;