//import React, { useState } from 'react';
import * as React from "react";
import { useState } from "react";
import DataTable from './DataTable';
import TravelRequestForm from './TravelRequestForm';
//import { WebPartContext } from "@microsoft/sp-webpart-base";

interface TravelRequest {
  sr: number;
  requestId: string;
  name: string;
  fromCity: string;
  toCity: string;
  type: string;
  travelDate: string;
  status: string;
  action: string;
  
}

interface TravelDashboardProps {
  onAddNewRequest: () => void;
  props:any;
}

const TravelDashboard: React.FC<TravelDashboardProps> = ({ onAddNewRequest, props }) => {
  const [showForm, setShowForm] = useState<boolean>(false);

  // MY REQUEST data (all requests)
  const [myTravelRequests] = useState<TravelRequest[]>([
    {
      sr: 1,
      requestId: 'TR001',
      name: 'John Smith',
      fromCity: 'New York',
      toCity: 'Los Angeles',
      type: 'Business',
      travelDate: '2024-02-15',
      status: 'Approved',
      action: 'View'
    },
    {
      sr: 2,
      requestId: 'TR002',
      name: 'Sarah Johnson',
      fromCity: 'Chicago',
      toCity: 'Miami',
      type: 'Conference',
      travelDate: '2024-02-20',
      status: 'Pending',
      action: 'Edit'
    },
    {
      sr: 3,
      requestId: 'TR003',
      name: 'Michael Davis',
      fromCity: 'Seattle',
      toCity: 'Denver',
      type: 'Training',
      travelDate: '2024-02-25',
      status: 'Rejected',
      action: 'View'
    },
    {
      sr: 4,
      requestId: 'TR004',
      name: 'Emily Wilson',
      fromCity: 'Boston',
      toCity: 'San Francisco',
      type: 'Business',
      travelDate: '2024-03-01',
      status: 'Approved',
      action: 'View'
    },
    {
      sr: 5,
      requestId: 'TR005',
      name: 'David Brown',
      fromCity: 'Phoenix',
      toCity: 'Atlanta',
      type: 'Meeting',
      travelDate: '2024-03-05',
      status: 'Pending',
      action: 'Edit'
    }
  ]);

  // PENDING REQUEST data (only pending/draft requests)
  const [pendingRequests] = useState<TravelRequest[]>([
    {
      sr: 1,
      requestId: 'PR001',
      name: 'Jennifer Miller',
      fromCity: 'Dallas',
      toCity: 'Portland',
      type: 'Conference',
      travelDate: '2024-03-10',
      status: 'Pending',
      action: 'Edit'
    },
    {
      sr: 2,
      requestId: 'PR002',
      name: 'Robert Taylor',
      fromCity: 'Las Vegas',
      toCity: 'Orlando',
      type: 'Business',
      travelDate: '2024-03-15',
      status: 'Draft',
      action: 'Edit'
    },
    {
      sr: 3,
      requestId: 'PR003',
      name: 'Lisa Anderson',
      fromCity: 'Nashville',
      toCity: 'Salt Lake City',
      type: 'Training',
      travelDate: '2024-03-20',
      status: 'Pending',
      action: 'Edit'
    },
    {
      sr: 4,
      requestId: 'PR004',
      name: 'Kevin Martinez',
      fromCity: 'Detroit',
      toCity: 'San Diego',
      type: 'Business',
      travelDate: '2024-04-02',
      status: 'Draft',
      action: 'Edit'
    },
    {
      sr: 5,
      requestId: 'PR005',
      name: 'Michelle White',
      fromCity: 'Cleveland',
      toCity: 'Kansas City',
      type: 'Training',
      travelDate: '2024-04-08',
      status: 'Pending',
      action: 'Edit'
    },
    {
      sr: 6,
      requestId: 'PR006',
      name: 'James Wilson',
      fromCity: 'Tampa',
      toCity: 'Charlotte',
      type: 'Meeting',
      travelDate: '2024-04-12',
      status: 'Pending',
      action: 'Edit'
    }
  ]);

  // COMPLETED REQUEST data (approved/rejected/completed requests)
  const [completedRequests] = useState<TravelRequest[]>([
    {
      sr: 1,
      requestId: 'CR001',
      name: 'Christopher Lee',
      fromCity: 'Minneapolis',
      toCity: 'Austin',
      type: 'Meeting',
      travelDate: '2024-01-15',
      status: 'Completed',
      action: 'View'
    },
    {
      sr: 2,
      requestId: 'CR002',
      name: 'Amanda Garcia',
      fromCity: 'Philadelphia',
      toCity: 'Houston',
      type: 'Conference',
      travelDate: '2024-01-20',
      status: 'Completed',
      action: 'View'
    },
    {
      sr: 3,
      requestId: 'CR003',
      name: 'Daniel Martinez',
      fromCity: 'San Antonio',
      toCity: 'Portland',
      type: 'Business',
      travelDate: '2024-01-25',
      status: 'Approved',
      action: 'View'
    },
    {
      sr: 4,
      requestId: 'CR004',
      name: 'Rachel Thompson',
      fromCity: 'Indianapolis',
      toCity: 'Sacramento',
      type: 'Training',
      travelDate: '2024-01-30',
      status: 'Rejected',
      action: 'View'
    },
    {
      sr: 5,
      requestId: 'CR005',
      name: 'Mark Johnson',
      fromCity: 'Columbus',
      toCity: 'Richmond',
      type: 'Conference',
      travelDate: '2024-02-05',
      status: 'Completed',
      action: 'View'
    },
    {
      sr: 6,
      requestId: 'CR006',
      name: 'Nicole Brown',
      fromCity: 'Memphis',
      toCity: 'Raleigh',
      type: 'Business',
      travelDate: '2024-02-10',
      status: 'Approved',
      action: 'View'
    },
    {
      sr: 7,
      requestId: 'CR007',
      name: 'Steven Davis',
      fromCity: 'Oklahoma City',
      toCity: 'Buffalo',
      type: 'Meeting',
      travelDate: '2024-02-12',
      status: 'Rejected',
      action: 'View'
    }
  ]);

  const columns = [
    { key: 'sr', label: 'SR' },
    { key: 'requestId', label: 'REQUEST ID' },
    { key: 'name', label: 'NAME' },
    { key: 'fromCity', label: 'FROM CITY' },
    { key: 'toCity', label: 'TO CITY' },
    { key: 'type', label: 'TYPE' },
    { key: 'travelDate', label: 'TRAVEL DATE' },
    { key: 'status', label: 'STATUS' },
    { key: 'action', label: 'ACTION' }
  ];

  const handleAddNewRequest = () => {
    setShowForm(true);
  };

  const handleBackToDashboard = () => {
    setShowForm(false);
  };

  const handleSaveRequest = (formData: any) => {
    console.log('Saving travel request:', formData);
    // Here you would typically save the data to your backend
    // For now, we'll just go back to the dashboard
    setShowForm(false);
    // You could also show a success message or update the data tables
  };

  if (showForm) {
    return <TravelRequestForm onBack={handleBackToDashboard} onSave={handleSaveRequest} props={props}/>;
  }

  return (
    <div className="content-area">
      {/* MY REQUEST Section */}
      <div className="dashboard-section">
        <div className="page-header">
          <h1 className="page-title">MY REQUEST</h1>
          <button className="add-btn" onClick={handleAddNewRequest}>
            Add New Request
          </button>
        </div>
        
        <DataTable 
          columns={columns}
          data={myTravelRequests}
          onAddNew={handleAddNewRequest}
        />
      </div>

      {/* PENDING REQUEST Section */}
      <div className="dashboard-section">
        <div className="page-header">
          <h1 className="page-title">PENDING REQUEST</h1>
        </div>
        
        <DataTable 
          columns={columns}
          data={pendingRequests}
          onAddNew={handleAddNewRequest}
        />
      </div>

      {/* COMPLETED REQUEST Section */}
      <div className="dashboard-section">
        <div className="page-header">
          <h1 className="page-title">COMPLETED REQUEST</h1>
        </div>
        
        <DataTable 
          columns={columns}
          data={completedRequests}
          onAddNew={handleAddNewRequest}
        />
      </div>
    </div>
  );
};

export default TravelDashboard;