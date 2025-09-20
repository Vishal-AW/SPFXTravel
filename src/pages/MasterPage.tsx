import React from 'react';

interface MasterPageProps {
  pageType: 'travel-type' | 'city-master';
}

const MasterPage: React.FC<MasterPageProps> = ({ pageType }) => {
  const getPageTitle = () => {
    switch (pageType) {
      case 'travel-type':
        return 'TRAVEL TYPE MASTER';
      case 'city-master':
        return 'CITY MASTER';
      default:
        return 'MASTER';
    }
  };

  const getPageDescription = () => {
    switch (pageType) {
      case 'travel-type':
        return 'Manage and configure different types of travel requests including Business, Conference, Training, and Meeting types.';
      case 'city-master':
        return 'Manage the master list of cities available for travel booking and route planning.';
      default:
        return 'Master data management';
    }
  };

  return (
    <div className="master-page">
      <div className="page-container">
        <div className="page-content">
          <div className="content-area">
            <div className="page-header">
              <div className="page-header-content">
                <h1 className="page-title">{getPageTitle()}</h1>
                <p className="page-description">{getPageDescription()}</p>
              </div>
              <div className="page-actions">
                <button className="btn btn-primary">
                  Add New {pageType === 'travel-type' ? 'Travel Type' : 'City'}
                </button>
              </div>
            </div>
            
            <div className="placeholder-content">
              <div className="placeholder-card">
                <div className="placeholder-icon">
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3 className="placeholder-title">Coming Soon</h3>
                <p className="placeholder-text">
                  {pageType === 'travel-type' 
                    ? 'Travel Type management functionality will be implemented here.' 
                    : 'City Master management functionality will be implemented here.'}
                </p>
                <p className="placeholder-subtext">
                  This feature will include full CRUD operations, data validation, and bulk import/export capabilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MasterPage;