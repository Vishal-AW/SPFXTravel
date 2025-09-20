import React, { useEffect, useState } from 'react';
import CRUDTable from '../components/CRUDTable';
import { DeleteCurrency, GetAllCurrency, SaveCurrency, UpdateCurrency } from '../Services/CurrencyMasterService';

interface Currency {
  id: number;
  CurrnecyName: string;
  Description: string;
  BascCurrency: string;
  status: string;
  Active: boolean | string;
}

const CurrencyPage: React.FC = (props:any) => {
  const [data, setData] = useState<Currency[]>([]);
  
  useEffect(() => {    
      fetchCurrencyData();
    }, []);

    const fetchCurrencyData = async () => {

    let FetchallArticlesData: any = await GetAllCurrency(props.SiteURL, props.spHttpClient);

    //let CurrencyData = FetchallArticlesData.value;
    let CurrencyData = FetchallArticlesData.value.map((item: any) => ({
    ...item,
    Active: item.Active ? "Active" : "Inactive"   // convert boolean → string
  }));

    setData(CurrencyData);
  };

  const columns = [
    { key: 'CurrnecyName', label: 'Currency Name', required: true, width: '120px' },
    { key: 'Description', label: 'Description', required: true, width: '120px' },
    {
      key: 'BascCurrency',
      label: 'Basc Currency',
      type: 'select' as const,
      required: true,
      width: '100px',
      options: [
        { value: "Yes", label: 'Yes' },
        { value: "No", label: 'No' }
      ],
      render: (value: string) => value === "Yes" ? "Yes" : "No"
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

  const handleAdd = async (item: Omit<Currency, 'id'>) => {
  try {
    
    const items = {
      CurrnecyName: item.CurrnecyName,
      Description: item.Description,
      BascCurrency: item.BascCurrency,
      Active: item.status === "true" ? true : false
    };

        const added = await SaveCurrency(props.SiteURL, props.spHttpClient, items);
        setData([...data, added]);

  } catch (err) {
    console.error("Error adding currency:", err);
  }
};

  const handleEdit = async (id: string | number, item: Omit<Currency, 'id'>) => {
  try {
    const items = {
      CurrnecyName: item.CurrnecyName,
      Description: item.Description,
      BascCurrency: item.BascCurrency,
      Active: item.Active === "true" ? true : false
    };

    const updated = await UpdateCurrency(props.SiteURL, props.spHttpClient, items, Number(id));
    console.log("Update response:", updated);
    fetchCurrencyData();
  } catch (err) {
    console.error("Error updating currency:", err);
  }
};


  const onDelete = (Id: string | number) => {
    if (window.confirm('Are you sure you want to delete this currency?')) {
    try {
      const Deleted = DeleteCurrency(props.SiteURL, props.spHttpClient, Number(Id));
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
            title="Currencies"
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

export default CurrencyPage;