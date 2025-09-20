import React, { useState } from 'react';
import { Edit, Trash2, Plus, Save, X, Search } from 'lucide-react';

// interface CRUDColumn {
//   key: string;
//   label: string;
//   type?: 'text' | 'email' | 'select' | 'textarea' | 'number' | 'multiselect';
//   required?: boolean;
//   options?: { value: string; label: string }[];
//   width?: string;
// }

export interface CRUDColumn {
  key: string;
  label: string;
  type?: 'text' | 'email' | 'select' | 'textarea' | 'number' | 'multiselect';
  required?: boolean;
  options?: { value: string; label: string }[];
  width?: string;
}


interface CRUDData {
  id: string | number;
  [key: string]: any;
}

interface CRUDTableProps {
  title: string;
  columns: CRUDColumn[];
  data: CRUDData[];
  onAdd: (item: Omit<CRUDData, 'id'>) => void;
  onEdit: (id: string | number, item: Omit<CRUDData, 'id'>) => void;
  onDelete: (id: string | number) => void;
}

const CRUDTable: React.FC<CRUDTableProps> = ({
  title,
  columns,
  data,
  onAdd,
  onEdit,
  onDelete
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CRUDData | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = data.filter((row) =>
    Object.values(row).some((value) =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredData.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = startIndex + entriesPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  const initializeForm = (item?: CRUDData) => {
    const initialData: any = {};
    columns.forEach(col => {
      if (col.key !== 'id') {
        initialData[col.key] = item ? item[col.key] || '' : '';
      }
    });
    setFormData(initialData);
  };

  const handleAdd = () => {
    initializeForm();
    setIsAddModalOpen(true);
  };

  const handleEdit = (item: CRUDData) => {
    setEditingItem(item);
    initializeForm(item);
    setIsEditModalOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      onEdit(editingItem.Id, formData);
      setIsEditModalOpen(false);
      setEditingItem(null);
    } else {
      onAdd(formData);
      setIsAddModalOpen(false);
    }
    setFormData({});
  };

  const handleCancel = () => {
    setIsAddModalOpen(false);
    setIsEditModalOpen(false);
    setEditingItem(null);
    setFormData({});
  };

  const handleInputChange = (key: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [key]: value
    }));
  };

  const renderFormField = (column: CRUDColumn) => {
    //const value = formData[column.key] || '';
    const value = formData[column.key] || (column.type === "multiselect" ? [] : "");

    switch (column.type) {
      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => handleInputChange(column.key, e.target.value)}
            required={column.required}
            className="crud-form-input"
          >
            <option value="">Select {column.label}</option>
            {column.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case "multiselect":
      return (
        <select
          multiple
          value={value}
          onChange={(e) => {
            const selectedValues = Array.from(e.target.selectedOptions, (opt) => opt.value);
            handleInputChange(column.key, selectedValues);
          }}
          required={column.required}
          className="crud-form-input"
        >
          {column.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );

      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => handleInputChange(column.key, e.target.value)}
            required={column.required}
            rows={4}
            className="crud-form-input"
          />
        );
      case 'number':
        return (
          <input
            type="number"
            value={value}
            onChange={(e) => handleInputChange(column.key, e.target.value)}
            required={column.required}
            className="crud-form-input"
          />
        );
      case 'email':
        return (
          <input
            type="email"
            value={value}
            onChange={(e) => handleInputChange(column.key, e.target.value)}
            required={column.required}
            className="crud-form-input"
          />
        );
      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleInputChange(column.key, e.target.value)}
            required={column.required}
            className="crud-form-input"
          />
        );
    }
  };

  return (
    <div className="crud-container">
      <div className="crud-header">
        <div className="crud-title-section">
          <h1 className="crud-title">{title}</h1>
          <p className="crud-description">Manage {title.toLowerCase()} data with full CRUD operations</p>
        </div>
        <button className="crud-add-btn" onClick={handleAdd}>
          <Plus size={20} />
          Add New {title.slice(0, -1)}
        </button>
      </div>

      <div className="crud-controls">
        <div className="crud-entries-control">
          <span>Show</span>
          <select 
            value={entriesPerPage} 
            onChange={(e) => setEntriesPerPage(Number(e.target.value))}
            className="crud-select"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
          <span>entries</span>
        </div>
        
        <div className="crud-search-control">
          <Search size={20} className="crud-search-icon" />
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="crud-search-input"
          />
        </div>
      </div>

      <div className="crud-table-container">
        {currentData.length > 0 ? (
          <table className="crud-table">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column.key} style={{ width: column.width }}>
                    {column.label}
                  </th>
                ))}
                <th style={{ width: '120px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((row) => (
                <tr key={row.id}>
                  {columns.map((column) => (
                    // <td key={column.key}>
                    //   {row[column.key]}
                    // </td>
                    <td key={column.key}>
                      {Array.isArray(row[column.key]) 
                        ? row[column.key].join(", ") 
                        : row[column.key]}
                    </td>

                  ))}
                  <td>
                    <div className="crud-actions">
                      <button
                        className="crud-action-btn edit-btn"
                        onClick={() => handleEdit(row)}
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        className="crud-action-btn delete-btn"
                        onClick={() => onDelete(row.Id)}
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="crud-no-data">
            <div className="crud-no-data-content">
              <h3>No data available</h3>
              <p>Click "Add New" to create your first {title.slice(0, -1).toLowerCase()}</p>
            </div>
          </div>
        )}
      </div>

      <div className="crud-footer">
        <div className="crud-info">
          Showing {filteredData.length > 0 ? startIndex + 1 : 0} to{' '}
          {Math.min(endIndex, filteredData.length)} of {filteredData.length} entries
        </div>
        <div className="crud-pagination">
          <button
            className="crud-pagination-btn"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span className="crud-page-info">
            Page {currentPage} of {totalPages || 1}
          </span>
          <button
            className="crud-pagination-btn"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages || totalPages === 0}
          >
            Next
          </button>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {(isAddModalOpen || isEditModalOpen) && (
        <div className="crud-modal-overlay" onClick={handleCancel}>
          <div className="crud-modal" onClick={(e) => e.stopPropagation()}>
            <div className="crud-modal-header">
              <h2 className="crud-modal-title">
                {editingItem ? `Edit ${title.slice(0, -1)}` : `Add New ${title.slice(0, -1)}`}
              </h2>
              <button className="crud-modal-close" onClick={handleCancel}>
                <X size={24} />
              </button>
            </div>
            
            <div className="crud-modal-body">
              <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
                <div className="crud-form-grid">
                  {columns
                    .filter(col => col.key !== 'id')
                    .map((column) => (
                      <div key={column.key} className="crud-form-group">
                        <label className="crud-form-label">
                          {column.label}
                          {column.required && <span className="crud-required">*</span>}
                        </label>
                        {renderFormField(column)}
                      </div>
                    ))}
                </div>
                
                <div className="crud-modal-actions">
                  <button type="button" className="crud-btn crud-btn-secondary" onClick={handleCancel}>
                    <X size={16} />
                    Cancel
                  </button>
                  <button type="submit" className="crud-btn crud-btn-primary">
                    <Save size={16} />
                    {editingItem ? 'Update' : 'Save'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CRUDTable;