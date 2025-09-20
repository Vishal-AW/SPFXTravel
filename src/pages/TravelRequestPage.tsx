import React, {  } from 'react';
import TravelRequestForm from '../components/TravelRequestForm';
//import { WebPartContext } from '@microsoft/sp-webpart-base';

interface TravelRequestPageProps {
  onBack: () => void;
  onSave: (formData: any) => void;
  props:any;
}

const TravelRequestPage: React.FC<TravelRequestPageProps> = ({ onBack, onSave, props}) => {
  console.log("TravelRequestPage props:", props);
  return (
    <div className="travel-request-page">
      <div className="page-container">
        <div className="page-content">
          <TravelRequestForm onBack={onBack} onSave={onSave} props={props}/>
        </div>
      </div>
    </div>
  );
};

export default TravelRequestPage;