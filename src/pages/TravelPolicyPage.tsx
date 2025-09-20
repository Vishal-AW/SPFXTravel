import React, { useEffect, useState } from 'react';
import CRUDTable from '../components/CRUDTable';
import { DeleteTravelPolicy, GetAllTravelPolicy, SaveTravelPolicy, UpdateTravelPolicy } from '../Services/TravelPolicy';
import { GetAllCity } from '../Services/CityMasterService';
import { GetAllEmp } from '../Services/EmpBasicinfo';

interface TravelPolicy {
  id: number;
  City: string;
  EmployeeName: string;
  EmployeeCode: string;
  Grade: string;
  TransportMode: string;
  TravelSubType: string;
  PolicyType: string;
  Active: string;
}

const TravelPolicyPage: React.FC = (props:any) => {
  const [data, setData] = useState<TravelPolicy[]>([]);
  const [citydata, setCityData] = useState<any[]>([]);
  const [employeedata, setEmployeeData] = useState<any[]>([]);
  const [userID, setUserID] = useState<number>(0);
  const [userName, setUserName] = useState<string>('');
  console.log(userID);
  useEffect(() => {    
        setUserID(props.context.pageContext.legacyPageContext["userId"]);
        setUserName(props.context.pageContext.legacyPageContext["userDisplayName"]);
        fetchCityData();
        fetchEmpData();
        fetchTravelPolicyData();
      }, []);

  const fetchTravelPolicyData = async () => {
  
      let FetchallArticlesData: any = await GetAllTravelPolicy(props.SiteURL, props.spHttpClient);
  
      //let CurrencyData = FetchallArticlesData.value;
      let TravelPolicyData = FetchallArticlesData.value.map((item: any) => ({
      ...item,
      Active: item.Active ? "Active" : "Inactive"   // convert boolean → string
    }));
  
      setData(TravelPolicyData);
    };

    const fetchCityData = async () => {
  
      let FetchallCityData: any = await GetAllCity(props.SiteURL, props.spHttpClient);
  
      let CityData = FetchallCityData.value;
      
      setCityData(CityData);
    };

    const fetchEmpData = async () => {
  
      let FetchallEmpData: any = await GetAllEmp(props.SiteURL, props.spHttpClient);
  
      let EmpData = FetchallEmpData.value;
      
      setEmployeeData(EmpData);
    };

  const columns = [
    { 
      key: 'City', 
      label: 'City', 
      type: 'select' as const,
      required: true,
      options: [
        ...citydata.map(city => ({ value: city.CityName, label: city.CityName }))
      ]
    },
    // { 
    //   key: 'EmployeeName', 
    //   label: 'Employee Name', 
    //   type: 'select' as const,
    //   required: true,
    //   options: [
    //     ...employeedata.map(employeedata => ({ value: employeedata.FullName, label: employeedata.EmpCode }))
    //   ]
    // },
    {
      key: 'Grade',
      label: 'Grade',
      type: 'select' as const,
      required: true,
      width: '100px',
      options: [
        { value: "Bandwidth 1", label: 'Bandwidth 1' },
        { value: "Bandwidth 2", label: 'Bandwidth 2' },
        { value: "Bandwidth 3", label: 'Bandwidth 3' }
      ],
    },
    {
      key: 'TransportMode',
      label: 'Transport Mode',
      type: 'select' as const,
      required: true,
      width: '100px',
      options: [
        { value: "Train", label: 'Train' },
        { value: "Flight", label: 'Flight' }
      ],
    },
    {
      key: 'TravelSubType',
      label: 'Travel SubType',
      type: 'select' as const,
      required: true,
      width: '100px',
      options: [
        { value: "First Class", label: 'First Class' },
        { value: "Economy Class", label: 'Economy Class' },
        { value: "Business Class", label: 'Business Class' }
      ],
    },
    {
      key: 'PolicyType',
      label: 'Policy Type',
      type: 'select' as const,
      required: true,
      width: '100px',
      options: [
        { value: "At Actual", label: 'At Actual' },
        { value: "Whichever is lower", label: 'Whichever is lower' },
        { value: "Fixed", label: 'Fixed' }
      ],
    },
    { 
      key: 'Active', 
      label: 'Status', 
      type: 'select' as const,
      required: true,
      width: '100px',
      options: [
        { value: 'true', label: 'Active' },
        { value: 'false', label: 'Inactive' }
      ]
    }
  ];

  const handleAdd = async (item: Omit<TravelPolicy, 'id'>) => {
    const selectedEmp = employeedata.find(emp => emp.FullName === userName);
      try {
        
        const items = {
          City: item.City,
          //EmployeeName: item.EmployeeName,
          //EmployeeCode: item.EmployeeCode,
          EmployeeName: selectedEmp?.FullName || '',
          EmployeeCode: selectedEmp?.EmpCode || '',
          Grade: item.Grade,
          TransportMode: item.TransportMode,
          TravelSubType: item.TravelSubType,
          PolicyType: item.PolicyType,
          Active: item.Active === "true" ? true : false
        };
    
        const added = await  SaveTravelPolicy(props.SiteURL, props.spHttpClient, items);
        //setData([...data, added]);
        console.log("Add response:", added);
        fetchTravelPolicyData();
    
      } catch (err) {
        console.error("Error adding currency:", err);
      }
    };

  const handleEdit = async (id: string | number, item: Omit<TravelPolicy, 'id'>) => {
    const selectedEmp = employeedata.find(emp => emp.FullName === userName);
      try {
        const items = {
          City: item.City,
          //EmployeeName: item.EmployeeName,
          //EmployeeCode: item.EmployeeCode,
          EmployeeName: selectedEmp?.FullName || '',
          EmployeeCode: selectedEmp?.EmpCode || '',
          Grade: item.Grade,
          TransportMode: item.TransportMode,
          TravelSubType: item.TravelSubType,
          PolicyType: item.PolicyType,
          Active: item.Active === "true" ? true : false
        };
    
        const updated = await UpdateTravelPolicy(props.SiteURL, props.spHttpClient, items, Number(id));
        console.log("Update response:", updated);
        fetchTravelPolicyData();
      } catch (err) {
        console.error("Error updating currency:", err);
      }
    };

  const onDelete = (Id: string | number) => {
        if (window.confirm('Are you sure you want to delete this currency?')) {
        try {
          const Deleted = DeleteTravelPolicy(props.SiteURL, props.spHttpClient, Number(Id));
          console.log("Delete response:", Deleted);
          fetchTravelPolicyData(); // refresh the data after delete
        } catch (err) {
          console.error("Error deleting currency:", err);
        }
      }
      };

  return (
    <div className="page-container">
      <div className="page-content">
        <div className="content-area">
          <CRUDTable
            title="Travel Policies"
            columns={columns}
            data={data}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={onDelete}
          />
        </div>
      </div>
    </div>
  );
};

export default TravelPolicyPage;