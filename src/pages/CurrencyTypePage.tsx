import React, { useEffect, useState } from 'react';
import CRUDTable from '../components/CRUDTable';
import { DeleteCurrencyType, GetAllCurrencyType, SaveCurrencyType, UpdateCurrencyType } from '../Services/CurrencyTypeService';

interface CurrencyType {
  id: number;
  CurrencyType: string;  
  //status: string;
  Active: boolean | string;
}

const CurrencyTypePage: React.FC = (props:any) => {
  const [data, setData] = useState<CurrencyType[]>([]);

  useEffect(() => {    
        fetchCurrencyData();
      }, []);
  
      const fetchCurrencyData = async () => {
  
      let FetchallArticlesData: any = await GetAllCurrencyType(props.SiteURL, props.spHttpClient);
  
      //let CurrencyData = FetchallArticlesData.value;
      let CurrencyData = FetchallArticlesData.value.map((item: any) => ({
      ...item,
      Active: item.Active ? "Active" : "Inactive"   // convert boolean → string
    }));
  
      setData(CurrencyData);
    };

  const columns = [
    //{ key: 'CurrencyType', label: 'Currency Type', required: true, width: '120px' },
    {
      key: 'CurrencyType',
      label: 'Currency Type',
      type: 'select' as const,
      required: true,
      width: '100px',
      options: [
        { value: "Single", label: 'Single' },
        { value: "Multiple", label: 'Multiple' }
      ],
      render: (value: string) => value === "Multiple" ? "Multiple" : "Single"
    },
    {
      key: 'Active',
      label: 'Status',
      type: 'select' as const,
      required: true,
      width: '100px',
      options: [
        { value: "true", label: 'Active' },
        { value: "false", label: 'Inactive' }
      ],
    },
  ];

  const handleAdd = async (item: Omit<CurrencyType, 'id'>) => {
    try {
      
      const items = {
        CurrencyType: item.CurrencyType,
        Active: item.Active === "true" ? true : false
      };
  
          const added = await SaveCurrencyType(props.SiteURL, props.spHttpClient, items);
          setData([...data, added]);
  
    } catch (err) {
      console.error("Error adding currency:", err);
    }
  };

  const handleEdit = async (id: string | number, item: Omit<CurrencyType, 'id'>) => {
    try {
      const items = {
        CurrencyType: item.CurrencyType,
        Active: item.Active === "true" ? true : false
      };
  
      const updated = await UpdateCurrencyType(props.SiteURL, props.spHttpClient, items, Number(id));
      console.log("Update response:", updated);
      fetchCurrencyData();
    } catch (err) {
      console.error("Error updating currency:", err);
    }
  };
  

  const onDelete = (Id: string | number) => {
      if (window.confirm('Are you sure you want to delete this currency?')) {
      try {
        const Deleted = DeleteCurrencyType(props.SiteURL, props.spHttpClient, Number(Id));
        console.log("Delete response:", Deleted);
        fetchCurrencyData(); // refresh the data after delete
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
            title="Currency Types"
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

export default CurrencyTypePage;