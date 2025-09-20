import React, { useEffect, useState } from 'react';
//import CRUDTable from '../components/CRUDTable';
import { GetAllAMData, SaveData, UpdateData } from '../Services/GENApprovermaster';
import { GetAllALData } from '../Services/GENApproverlist';
import { GetAllEmp } from '../Services/EmpBasicinfo';
import CRUDTable, { CRUDColumn } from '../components/CRUDTable';

interface ApproverRoute {
  id: number;
  Module: string;
  ApproverRoleName: string;
  ApproverRoleInternalName: string;
}

const ApproverRoutePage: React.FC = (props:any) => {
  const [data, setData] = useState<ApproverRoute[]>([]);
  const [approverdata, setapproverdata] = useState<any[]>([]);
  const [userID, setUserID] = useState<number>(0);
  const [userName, setUserName] = useState<string>('');
  const [employeedata, setEmployeeData] = useState<any[]>([]);

  console.log(userID,userName,employeedata)

  useEffect(() => {    
          setUserID(props.context.pageContext.legacyPageContext["userId"]);
          setUserName(props.context.pageContext.legacyPageContext["userDisplayName"]);
          fetchApproverlistData();
          fetchEmpData();
          fetchApproverMasterData();
        }, []);
  
    const fetchApproverMasterData = async () => {
    
        let FetchallApprovermData: any = await GetAllAMData(props.SiteURL, props.spHttpClient);
    
        let ApproverMasterData = FetchallApprovermData.value;
    
        setData(ApproverMasterData);
      };
  
      const fetchApproverlistData = async () => {
    
        let FetchallALData: any = await GetAllALData(props.SiteURL, props.spHttpClient);
    
        let ALData = FetchallALData.value;
        
        setapproverdata(ALData);
      };
  
      const fetchEmpData = async () => {
    
        let FetchallEmpData: any = await GetAllEmp(props.SiteURL, props.spHttpClient);
    
        let EmpData = FetchallEmpData.value;
        
        setEmployeeData(EmpData);
      };
  

    const columns: CRUDColumn[] = [
    { key: 'Module', label: 'Module', required: true },
  { 
    key: "ApproverRoleName", 
    label: "Approver Role Name", 
    type: "multiselect", 
    required: true,
    options: approverdata.map(AL => ({
      value: AL.ApproverRoleInternalName,
      label: AL.ApproverRoleName
    }))
  }
  ];

  const handleAdd = async (item: Omit<ApproverRoute, 'id'>) => {
    try {
      
      const approverNames = Array.isArray(item.ApproverRoleName)
      ? item.ApproverRoleName.join(",")   // 👈 convert to comma-separated string
      : item.ApproverRoleName;

    const approverInternalNames = Array.isArray(item.ApproverRoleName)
      ? item.ApproverRoleName.join(",")   // 👈 same here (or use a different field if needed)
      : item.ApproverRoleName;

    const items = {
      Module: item.Module,
      ApproverRoleName: approverNames,
      ApproverRoleInternalName: approverInternalNames
      };
  
          const added = await SaveData(props.SiteURL, props.spHttpClient, items);
          //setData([...data, added]);
          console.log("Add response:", added);
          fetchApproverMasterData();
  
    } catch (err) {
      console.error("Error adding currency:", err);
    }
  };

  const handleEdit = async (id: string | number, item: Omit<ApproverRoute, 'id'>) => {
    try {
      const approverNames = Array.isArray(item.ApproverRoleName)
      ? item.ApproverRoleName.join(",")
      : item.ApproverRoleName;

    const approverInternalNames = Array.isArray(item.ApproverRoleName)
      ? item.ApproverRoleName.join(",")
      : item.ApproverRoleName;

    const items = {
      Module: item.Module,
      ApproverRoleName: approverNames,
      ApproverRoleInternalName: approverInternalNames
      };
  
      const updated = await UpdateData(props.SiteURL, props.spHttpClient, items, Number(id));
      console.log("Update response:", updated);
      fetchApproverMasterData();
    } catch (err) {
      console.error("Error updating currency:", err);
    }
  };

  const onDelete = (id: string | number) => {
    if (window.confirm('you Can not delete this record. Contact Admin')) {
      //setData(data.filter(d => d.id !== id));
    }
  };

  return (
    <div className="page-container">
      <div className="page-content">
        <div className="content-area">
          <CRUDTable
            title="Approver Routes"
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

export default ApproverRoutePage;