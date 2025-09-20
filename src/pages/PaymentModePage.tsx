import React, { useEffect, useState } from 'react';
import CRUDTable from '../components/CRUDTable';
import { DeleteExpensesPaymentMode, GetAllExpensesPaymentMode, SaveExpensesPaymentMode, UpdateExpensesPaymentMode } from '../Services/ExpensesPaymentModeService';

interface PaymentMode {
  id: number;
  PaymentMode: string;
  Code: string;
  Active: boolean | string;
}

const PaymentModePage: React.FC = (props:any) => {
  const [data, setData] = useState<PaymentMode[]>([]);

  useEffect(() => {    
          fetchPaymentData();
        }, []);
    
        const fetchPaymentData = async () => {
    
        let FetchallPaymentData: any = await GetAllExpensesPaymentMode(props.SiteURL, props.spHttpClient);
    
        //let CurrencyData = FetchallArticlesData.value;
        let PaymentData = FetchallPaymentData.value.map((item: any) => ({
      ...item,
      Active: item.Active ? "Active" : "Inactive"   // convert boolean → string
    }));
    
        setData(PaymentData);
      };

  const columns = [
    { key: 'Code', label: 'Code', width: '80px', required: true},
    { key: 'PaymentMode', label: 'Payment Mode', required: true },
    { 
      key: 'Active', 
      label: 'Active', 
      type: 'select' as const,
      required: true,
      width: '100px',
      options: [
        { value: 'true', label: 'Active' },
        { value: 'false', label: 'Inactive' }
      ]
    }
  ];

  const handleAdd = async (item: Omit<PaymentMode, 'id'>) => {
      try {
        const items = {
          Code: item.Code,
          PaymentMode: item.PaymentMode,
          Active: item.Active === 'true' ? true : false
        };
    
            const added = await SaveExpensesPaymentMode(props.SiteURL, props.spHttpClient, items);
            console.log("Added payment mode:", added);
            fetchPaymentData();
    
      } catch (err) {
        console.error("Error adding currency:", err);
      }
    };

  const handleEdit = async (id: string | number, item: Omit<PaymentMode, 'id'>) => {
      try {
        const items = {
          Code: item.Code,
          PaymentMode: item.PaymentMode,
          Active: item.Active === "true" ? true : false
        };
    
        const updated = await UpdateExpensesPaymentMode(props.SiteURL, props.spHttpClient, items, Number(id));
        console.log("Update response:", updated);
        fetchPaymentData();
      } catch (err) {
        console.error("Error updating currency:", err);
      }
    };

  const onDelete = (Id: string | number) => {
        if (window.confirm('Are you sure you want to delete this currency?')) {
        try {
          const Deleted = DeleteExpensesPaymentMode(props.SiteURL, props.spHttpClient, Number(Id));
          console.log("Delete response:", Deleted);
          fetchPaymentData(); // refresh the data after delete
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
            title="Payment Modes"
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

export default PaymentModePage;