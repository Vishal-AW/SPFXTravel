//import React, { useState } from 'react';
import * as React from "react";
import { useState } from "react";
import { GetEmpID } from "../Services/EmpBasicinfo";
import { GetAllTravelData, SaveTravelRquest } from "../Services/TravelRequestServices";
import { GetAllCommonConfiguration } from "../Services/CommonConfigurationService";
import { GetModuleData } from "../Services/GENApprovermaster";
import { GetAllCity } from "../Services/CityMasterService";
import { CheckCircle, MessageSquare } from "lucide-react";

interface TravelRequestFormProps {
  onBack: () => void;
  onSave: (formData: TravelFormData) => void;
  props:any;
}

interface MultiCitySegment {
  id: number;
  departFrom: string;
  arriveAt: string;
  departureDate: string;
  departureTime: string;
  classPreference: string;
}

interface TravelFormData {
  EmpCode: string;
  employeeName: string;
  designation: string;
  email: string;
  mobile: string;
  manager: string;
  requestType: 'Business' | 'Conference' | 'Training' | 'Meeting' | 'Other';
  advance: boolean;
  advanceRemark: string;
  hotel: boolean;
  hotelRemark: string;
  car: boolean;
  carRemark: string;
  travelMode: 'Flight' | 'Train' | 'Bus' | 'Other';
  travelType: 'oneWay' | 'roundTrip' | 'multiCity';
  status: 'Draft' | 'Pending' | 'Approved' | 'Rejected';
  departFrom: string;
  arriveAt: string;
  departureDate: string;
  departureTime: string;
  arrivalDate: string;
  arrivalTime: string;
  returnDate: string;
  classPreference: string;
  seatPreference?: string;
  mealPreference?: string;
  multiCitySegments: MultiCitySegment[];
  notes: string;
  remarks?: string;
  attachments: File[];
  accommodationRequired: boolean;
  estimatedCost: string;
  urgency: 'Normal' | 'Urgent';
}


const TravelRequestForm: React.FC<TravelRequestFormProps> = ({ onBack, onSave, props}) => {
  //const [formData, setFormData] = useState({onBack, onSave
  const [formData, setFormData] = useState<TravelFormData>({
  EmpCode: '',
  employeeName: '',
  designation: '',
  email: '',
  mobile: '',
  manager: '',
  requestType: 'Business',
  advance: false,
  advanceRemark: '',
  hotel: false,
  hotelRemark: '',
  car: false,
  carRemark: '',
  travelMode: 'Flight',
  travelType: 'oneWay',
  status: 'Draft',
  departFrom: '',
  arriveAt: '',
  departureDate: '',
  departureTime: '',
  arrivalDate: '',
  arrivalTime: '',
  returnDate: '',
  classPreference: '',
  seatPreference: '',
  mealPreference: '',
  multiCitySegments: [
    {
      id: 1,
      departFrom: '',
      arriveAt: '',
      departureDate: '',
      departureTime: '',
      classPreference: ''
    }
  ],
  notes: '',
  remarks: '',
  attachments: [],
  accommodationRequired: false,
  estimatedCost: '',
  urgency: 'Normal'
});



  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
  const [nextSegmentId, setNextSegmentId] = useState(2);
  const [userID, setUserID] = useState<number>(0);
  const [userName, setUserName] = useState<string>('');
  const [empdata, setEmpData] = useState<any[]>([]);
  const [commonConfigData, setCommonConfigData] = useState<any[]>([]);
  const [approverRoleData, setApproverRoleData] = useState<any[]>([]);
  const [cityData, setCityData] = useState<any[]>([]);
  const [comment, setComment] = useState<string>('');

  console.log(userName,empdata,approverRoleData,commonConfigData,setUserID,setUserName)

  React.useEffect(() => {    
            const id = props.context.pageContext.legacyPageContext["userId"];
            const name = props.context.pageContext.legacyPageContext["userDisplayName"];
            setUserID(id);
            setUserName(name);
            fetchEmpData(id);
            fetchCommonConfigration();
            getApproverRoles();
            fetchAllCity();
          }, []);
    
      const fetchEmpData = async (id:number) => {
        console.log(userID);
      
          let FetchallEmpData: any = await GetEmpID(props.SiteURL, props.spHttpClient, id);
      
          let EmpMasterData = FetchallEmpData.value;
      
          setEmpData(EmpMasterData);
        };

     const fetchCommonConfigration = async () => {
      
          let FetchallCommonConfig: any = await GetAllCommonConfiguration(props.SiteURL, props.spHttpClient);
      
          let CommonConfigrationData = FetchallCommonConfig.value;
      
          setCommonConfigData(CommonConfigrationData);

          const AdminFlow = CommonConfigrationData.find((item: any) => item.Title === "Travel Admin Flow");
          const FinanceFlow = CommonConfigrationData.find((item: any) => item.Title === "Travel Advance Flow");

          console.log("AdminFlow:", AdminFlow);
          console.log("FinanceFlow:", FinanceFlow);
        };   

        const getApproverRoles = async () => {
	
          const Module = "Travel";
          let GENApproverMaster: any = await GetModuleData(props.SiteURL, props.spHttpClient, Module);

          let ApproverRoleData = GENApproverMaster.value;
          
          setApproverRoleData(ApproverRoleData);
        }

        const fetchAllCity = async () => {
	
          let GetCity: any = await GetAllCity(props.SiteURL, props.spHttpClient);

          let CityData = GetCity.value;
          
          setCityData(CityData);
        }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSegmentChange = (segmentId: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      multiCitySegments: prev.multiCitySegments.map(segment =>
        segment.id === segmentId
          ? { ...segment, [field]: value }
          : segment
      )
    }));
  };

  const handleAddSegment = () => {
    const newSegment = {
      id: nextSegmentId,
      departFrom: '',
      arriveAt: '',
      departureDate: '',
      departureTime: '',
      classPreference: ''
    };
    
    setFormData(prev => ({
      ...prev,
      multiCitySegments: [...prev.multiCitySegments, newSegment]
    }));
    
    setNextSegmentId(prev => prev + 1);
  };

  const handleRemoveSegment = (segmentId: number) => {
    if (formData.multiCitySegments.length > 1) {
      setFormData(prev => ({
        ...prev,
        multiCitySegments: prev.multiCitySegments.filter(segment => segment.id !== segmentId)
      }));
    }
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    setSelectedFiles(files);
    
    if (files) {
      const fileArray = Array.from(files);
      setFormData(prev => ({
        ...prev,
        attachments: fileArray
      }));
    }
  };

  const removeFile = (indexToRemove: number) => {
    if (selectedFiles) {
      const filesArray = Array.from(selectedFiles);
      filesArray.splice(indexToRemove, 1);
      
      // Create new FileList-like object
      const dt = new DataTransfer();
      filesArray.forEach(file => dt.items.add(file));
      
      setSelectedFiles(dt.files);
      setFormData(prev => ({
        ...prev,
        attachments: filesArray
      }));
    }
  };

  const generateRequestID = async (props:any) => {
  const siteUrl = props.context.pageContext.site.absoluteUrl;
  const spHttp = props.context.spHttpClient;
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0"); // MM
  const yearShort = String(today.getFullYear()).slice(-2);     // YY
  const searchPattern = `-${month}${yearShort}-`;
 
  const allItems: any = await GetAllTravelData(siteUrl, spHttp);
 
  const existingItems = Array.isArray(allItems) ? allItems : (allItems?.value || []);
 
  const filteredItems = existingItems.filter((item: any) =>
    item.RequestID && item.RequestID.includes(searchPattern)
  );
 
  filteredItems.sort((a: any, b: any) => b.ID - a.ID);
 
  let newNumber = 1;
  if (filteredItems.length > 0) {
    const lastID = filteredItems[0].RequestID;
    const lastNumberStr = lastID.split("-")[2];
    const lastNumber = parseInt(lastNumberStr, 10);
    if (!isNaN(lastNumber)) {
      newNumber = lastNumber + 1;
    }
  }
 
  const formattedNumber = String(newNumber).padStart(5, "0");
 
  return `AW-${month}-${yearShort}-${formattedNumber}`;
};

  const handleSubmitForApproval = async () => {
    try {

      const RequestID = await generateRequestID(props);
      console.log("Generated Request ID:", RequestID);
          
          const items = {
              RequestID: RequestID,
              CurrentApproval: "Manager",
              CreatorId: userID,            
              PreviousApprover: "Manager",              
              StatusNameId: 2,                
              InternalStatus: "Pending",
              VendorCode: "",
              EmployeeName: formData.employeeName,
              EmployeeID: formData.EmpCode,
              Department: empdata.filter(emp => emp.User_Name.Id === userID).map(emp => emp.Department.Department).join(','),
              Designation: formData.designation,
              Grade: empdata.filter(emp => emp.User_Name.Id === userID).map(emp => emp.Grade.Grade).join(','),
              TourType: formData.requestType,
              Comment: formData.remarks,
              SendToVendor: "Yes",            
              FlowType: "Standard",              
              NeedMoreInfoToCreator: false,
              RequestType: formData.requestType,
              Visa: false,
              Advance: formData.advance,
              AdvanceRemark: formData.advance ? formData.advanceRemark : "",
              Hotel: formData.hotel,
              HotelRemark: formData.hotel ? formData.hotelRemark : "",
              Car: formData.car,
              CarRemark: formData.car ? formData.carRemark : "",
              TravelTypeId: formData.travelType === 'oneWay' ? 1 : formData.travelType === 'roundTrip' ? 2 : 3,
              SeatPreferenceId: formData.seatPreference === 'Window' ? 1 : formData.seatPreference === 'Aisle' ? 2 : formData.seatPreference === 'Middle' ? 3 : formData.seatPreference === 'No Preference' ? 4 : null,
              MealPreferenceId: formData.mealPreference === 'Vegetarian' ? 1 : formData.mealPreference === 'Non-Vegetarian' ? 2 : formData.mealPreference === 'Vegan' ? 3 : formData.mealPreference === 'Kosher' ? 4 : formData.mealPreference === 'No Preference' ? 5 : null,
              TravelAdminallow: true,     
              TravelAdmin: "true",        
              TravelFinanceallow: true,   
              TravelFinance: "true",      
              ExpenseAdminallow: true,    
              ExpenseAdmin: "true",       
              ExpenseFinanceallow: true,  
              ExpenseFinance: "true",     
              NeedMoreInfoFlow: "false",  
            };

      
              const added = SaveTravelRquest(props.SiteURL, props.spHttpClient, items);
              console.log("Added item:", added);
      
        } catch (err) {
          console.error("Error adding currency:", err);
        }
  };

    const handleSaveAsDraft = () => {
    onSave({ ...formData, status: 'Draft' });
  };

  return (
    <div className="travel-request-form">
      <div className="form-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Dashboard
        </button>
        <h1 className="form-title">New Travel Request</h1>
      </div>

      <form className="request-form">
        <div className="form-grid">
          {/* Requisition Details */}
          <div className="form-section">
            <h3 className="section-title">REQUISITION DETAILS</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="employeeId">Employee ID</label>
                <input
                  type="text"
                  id="employeeId"
                  name="employeeId"
                  value={empdata.filter(emp => emp.User_Name.Id === userID).map(emp => emp.EmpCode).join('')}
                  //onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="employeeName">Name</label>
                <input
                  type="text"
                  id="employeeName"
                  name="employeeName"
                  value={empdata.filter(emp => emp.User_Name.Id === userID).map(emp => emp.FullName).join('')}
                  //onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="designation">Designation</label>
                <input
                  type="text"
                  id="designation"
                  name="designation"
                  value={empdata.filter(emp => emp.User_Name.Id === userID).map(emp => emp.Designation.Designation).join('')}
                  //onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={empdata.filter(emp => emp.User_Name.Id === userID).map(emp => emp.OfficeEmail).join('')}
                  //onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="mobile">Mobile</label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  value={empdata.filter(emp => emp.User_Name.Id === userID).map(emp => emp.MobileNo).join('')}
                  //onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="manager">Manager</label>
                <input
                  type="text"
                  id="manager"
                  name="manager"
                  value={empdata.filter(emp => emp.User_Name.Id === userID).map(emp => emp.Manager.FullName).join('')}
                  //onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="requestType">Request Type *</label>
                <select
                  id="requestType"
                  name="requestType"
                  value={formData.requestType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="Business">Business</option>
                  <option value="Conference">Conference</option>
                  <option value="Training">Training</option>
                  <option value="Meeting">Meeting</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="advance"
                    checked={formData.advance}
                    onChange={handleInputChange}
                  />
                  Advance
                </label>
              </div>
              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="hotel"
                    checked={formData.hotel}
                    onChange={handleInputChange}
                  />
                  Hotel
                </label>
              </div>
              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="car"
                    checked={formData.car}
                    onChange={handleInputChange}
                  />
                  Car
                </label>
              </div>
            </div>
            
            {formData.advance && (
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="advanceRemark">Advance Remark *</label>
                  <textarea
                    id="advanceRemark"
                    name="advanceRemark"
                    value={formData.advanceRemark}
                    onChange={handleInputChange}
                    rows={3}
                    required
                  />
                </div>
              </div>
            )}
            
            {formData.hotel && (
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="hotelRemark">Hotel Remark *</label>
                  <textarea
                    id="hotelRemark"
                    name="hotelRemark"
                    value={formData.hotelRemark}
                    onChange={handleInputChange}
                    rows={3}
                    required
                  />
                </div>
              </div>
            )}
            
            {formData.car && (
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="carRemark">Car Remark *</label>
                  <textarea
                    id="carRemark"
                    name="carRemark"
                    value={formData.carRemark}
                    onChange={handleInputChange}
                    rows={3}
                    required
                  />
                </div>
              </div>
            )}
          </div>

          {/* Travel Details */}
          <div className="form-section">
            <h3 className="section-title">TRAVEL DETAILS</h3>
            
            {/* Travel Type Radio Buttons */}
            <div className="form-row">
              <div className="form-group">
                <label>Travel Type *</label>
                <div className="radio-group">
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="travelType"
                      value="oneWay"
                      checked={formData.travelType === 'oneWay'}
                      onChange={handleInputChange}
                    />
                    One Way
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="travelType"
                      value="roundTrip"
                      checked={formData.travelType === 'roundTrip'}
                      onChange={handleInputChange}
                    />
                    Round Trip
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="travelType"
                      value="multiCity"
                      checked={formData.travelType === 'multiCity'}
                      onChange={handleInputChange}
                    />
                    Multi-city
                  </label>
                </div>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="departFrom">Depart From *</label>
                <select
                  id="departFrom"
                  name="departFrom"
                  value={formData.departFrom}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select City</option>
                  {cityData.map(city => (
                    <option key={city.ID} value={city.CityName}>{city.CityName}</option>
                  ))}
                  {/* <option value="">Select City</option>
                  <option value="New York">New York</option>
                  <option value="Los Angeles">Los Angeles</option>
                  <option value="Chicago">Chicago</option>
                  <option value="Houston">Houston</option>
                  <option value="Phoenix">Phoenix</option>
                  <option value="Philadelphia">Philadelphia</option>
                  <option value="San Antonio">San Antonio</option>
                  <option value="San Diego">San Diego</option>
                  <option value="Dallas">Dallas</option>
                  <option value="San Jose">San Jose</option> */}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="arriveAt">Arrive At *</label>
                <select
                  id="arriveAt"
                  name="arriveAt"
                  value={formData.arriveAt}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select City</option>
                  {cityData.map(city => (
                    <option key={city.ID} value={city.CityName}>{city.CityName}</option>
                  ))}
                  {/* <option value="">Select City</option>
                  <option value="New York">New York</option>
                  <option value="Los Angeles">Los Angeles</option>
                  <option value="Chicago">Chicago</option>
                  <option value="Houston">Houston</option>
                  <option value="Phoenix">Phoenix</option>
                  <option value="Philadelphia">Philadelphia</option>
                  <option value="San Antonio">San Antonio</option>
                  <option value="San Diego">San Diego</option>
                  <option value="Dallas">Dallas</option>
                  <option value="San Jose">San Jose</option> */}
                </select>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="departureDate">Departure Date *</label>
                <input
                  type="date"
                  id="departureDate"
                  name="departureDate"
                  value={formData.departureDate}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="departureTime">Departure Time *</label>
                <select
                  id="departureTime"
                  name="departureTime"
                  value={formData.departureTime}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Time</option>
                  <option value="06:00">06:00 AM</option>
                  <option value="07:00">07:00 AM</option>
                  <option value="08:00">08:00 AM</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">01:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                  <option value="17:00">05:00 PM</option>
                  <option value="18:00">06:00 PM</option>
                  <option value="19:00">07:00 PM</option>
                  <option value="20:00">08:00 PM</option>
                  <option value="21:00">09:00 PM</option>
                </select>
              </div>
            </div>

            {formData.travelType === 'roundTrip' && (
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="returnDate">Return Date *</label>
                  <input
                    type="date"
                    id="returnDate"
                    name="returnDate"
                    value={formData.returnDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="seatPreference">Seat Preference</label>
                <select
                  id="seatPreference"
                  name="seatPreference"
                  value={formData.seatPreference}
                  onChange={handleInputChange}
                >
                  <option value="">Select Preference</option>
                  <option value="Window">Window</option>
                  <option value="Aisle">Aisle</option>
                  <option value="Middle">Middle</option>
                  <option value="No Preference">No Preference</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="mealPreference">Meal Preference</label>
                <select
                  id="mealPreference"
                  name="mealPreference"
                  value={formData.mealPreference}
                  onChange={handleInputChange}
                >
                  <option value="">Select Preference</option>
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Non-Vegetarian">Non-Vegetarian</option>
                  <option value="Vegan">Vegan</option>
                  <option value="Kosher">Kosher</option>              
                  <option value="No Preference">No Preference</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="classPreference">Class Preference</label>
                <select
                  id="classPreference"
                  name="classPreference"
                  value={formData.classPreference}
                  onChange={handleInputChange}
                >
                  <option value="">Select Class</option>
                  <option value="Economy">Economy</option>
                  <option value="Business">Business</option>
                  <option value="First">First Class</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="remarks">Remarks</label>
                <textarea
                  id="remarks"
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleInputChange}
                  rows={3}
                />
              </div>
            </div>

            {formData.travelType === 'multiCity' && (
              <div className="multi-city-section">
                <h4>Multi-City Segments</h4>
                {formData.multiCitySegments.map((segment, index) => (
                  <div key={segment.id} className="multi-city-segment">
                    <div className="segment-header">
                      <h4>Segment {index + 1}</h4>
                      {formData.multiCitySegments.length > 1 && (
                        <button
                          type="button"
                          className="remove-segment-btn"
                          onClick={() => handleRemoveSegment(segment.id)}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label>Depart From *</label>
                        <select
                          value={segment.departFrom}
                          onChange={(e) => handleSegmentChange(segment.id, 'departFrom', e.target.value)}
                          required
                        >
                          <option value="">Select City</option>
                          {cityData.map(city => (
                            <option key={city.ID} value={city.CityName}>{city.CityName}</option>
                          ))}
                          {/* <option value="">Select City</option>
                          <option value="New York">New York</option>
                          <option value="Los Angeles">Los Angeles</option>
                          <option value="Chicago">Chicago</option>
                          <option value="Houston">Houston</option>
                          <option value="Phoenix">Phoenix</option>
                          <option value="Philadelphia">Philadelphia</option>
                          <option value="San Antonio">San Antonio</option>
                          <option value="San Diego">San Diego</option>
                          <option value="Dallas">Dallas</option>
                          <option value="San Jose">San Jose</option> */}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Arrive At *</label>
                        <select
                          value={segment.arriveAt}
                          onChange={(e) => handleSegmentChange(segment.id, 'arriveAt', e.target.value)}
                          required
                        >
                          <option value="">Select City</option>
                          {cityData.map(city => (
                            <option key={city.ID} value={city.CityName}>{city.CityName}</option>
                          ))}
                          {/* <option value="">Select City</option>
                          <option value="New York">New York</option>
                          <option value="Los Angeles">Los Angeles</option>
                          <option value="Chicago">Chicago</option>
                          <option value="Houston">Houston</option>
                          <option value="Phoenix">Phoenix</option>
                          <option value="Philadelphia">Philadelphia</option>
                          <option value="San Antonio">San Antonio</option>
                          <option value="San Diego">San Diego</option>
                          <option value="Dallas">Dallas</option>
                          <option value="San Jose">San Jose</option> */}
                        </select>
                      </div>
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label>Departure Date *</label>
                        <input
                          type="date"
                          value={segment.departureDate}
                          onChange={(e) => handleSegmentChange(segment.id, 'departureDate', e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Departure Time *</label>
                        <select
                          value={segment.departureTime}
                          onChange={(e) => handleSegmentChange(segment.id, 'departureTime', e.target.value)}
                          required
                        >
                          <option value="">Select Time</option>
                          <option value="06:00">06:00 AM</option>
                          <option value="07:00">07:00 AM</option>
                          <option value="08:00">08:00 AM</option>
                          <option value="09:00">09:00 AM</option>
                          <option value="10:00">10:00 AM</option>
                          <option value="11:00">11:00 AM</option>
                          <option value="12:00">12:00 PM</option>
                          <option value="13:00">01:00 PM</option>
                          <option value="14:00">02:00 PM</option>
                          <option value="15:00">03:00 PM</option>
                          <option value="16:00">04:00 PM</option>
                          <option value="17:00">05:00 PM</option>
                          <option value="18:00">06:00 PM</option>
                          <option value="19:00">07:00 PM</option>
                          <option value="20:00">08:00 PM</option>
                          <option value="21:00">09:00 PM</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label>Class Preference</label>
                        <select
                          value={segment.classPreference}
                          onChange={(e) => handleSegmentChange(segment.id, 'classPreference', e.target.value)}
                        >
                          <option value="">Select Class</option>
                          <option value="Economy">Economy</option>
                          <option value="Business">Business</option>
                          <option value="First">First Class</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  type="button"
                  className="add-segment-btn"
                  onClick={handleAddSegment}
                >
                  Add Another Segment
                </button>
              </div>
            )}

            {/* File Upload Section */}
            <div className="form-section">
              <h4>Attachments</h4>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="attachments">Upload Files</label>
                  <input
                    type="file"
                    id="attachments"
                    name="attachments"
                    multiple
                    onChange={handleFileChange}
                    accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx,.xls,.xlsx"
                  />
                  {selectedFiles && selectedFiles.length > 0 && (
                    <div className="file-list">
                      {Array.from(selectedFiles).map((file, index) => (
                        <div key={index} className="file-item">
                          <span className="file-name">{file.name}</span>
                          <button
                            type="button"
                            className="remove-file-btn"
                            onClick={() => removeFile(index)}
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="file-help-text">
                    Supported formats: Images (JPG, PNG, GIF), PDF, Word documents, Excel files. Max size: 10MB per file.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comment Section */}
              <div className="view-section">
                <div className="section-header">
                  <MessageSquare className="section-icon" />
                  <h2 className="section-title">COMMENT</h2>
                </div>
                
                <div className="comment-section">
                  <textarea
                    className="comment-textarea"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Approve and send to Admin"
                    rows={3}
                  />
                </div>
              </div>

              {/* Audit Log Details */}
              <div className="view-section">
                <div className="section-header">
                  <CheckCircle className="section-icon" />
                  <h2 className="section-title">AUDIT LOG DETAILS</h2>
                </div>
                
                <div className="audit-log-grid">
                  {/* Approver Route */}
                  <div className="audit-column">
                    <h3>APPROVER ROUTE</h3>
                    <div className="approver-list">
                      {empdata.map((approver, index) => (
                        <div key={index} className="approver-item">
                          <div className="approver-info">
                            <div className="approver-name">{approver.approver}</div>
                            <div className="approver-role">{approver.role}</div>
                            <div className="approver-email">{approver.email}</div>
                          </div>
                          <div className="approver-status">
                            {/* {getStatusIcon(approver.statusType)} */}
                            <span className={`status-text ${approver.statusType}`}>
                              {approver.status}
                            </span>
                          </div>
                          {approver.statusType === 'pending' && (
                            <div className="approver-actions">
                              <button 
                                className="approve-btn"
                                //onClick={() => handleApprove(approver.approver)}
                              >
                                Approve
                              </button>
                              <button 
                                className="reject-btn"
                                //onClick={() => handleReject(approver.approver)}
                              >
                                Reject
                              </button>
                              <button 
                                className="info-btn"
                                //onClick={() => handleNeedMoreInfo(approver.approver)}
                              >
                                Need More Info
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Communication Box */}
                  <div className="audit-column">
                    <h3>COMMUNICATION BOX</h3>
                    <div className="communication-list">
                      {/* {requestData.communicationBox.map((comm, index) => (
                        <div key={index} className="communication-item">
                          <div className="comm-header">
                            <span className="comm-sr">{comm.sr}</span>
                            <span className="comm-created">{comm.created}</span>
                          </div>
                          <div className="comm-date">{comm.date}</div>
                          <div className="comm-decision">
                            <span className="decision-badge">{comm.decision}</span>
                            <span className="comm-remarks">{comm.remarks}</span>
                          </div>
                        </div>
                      ))} */}
                    </div>
                  </div>
                </div>
              </div>


        {/* Form Actions */}
        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            Cancel
          </button>
          <button type="button" className="btn btn-draft" onClick={handleSaveAsDraft}>
            Save as Draft
          </button>
          <button type="button" className="btn btn-primary" onClick={handleSubmitForApproval}>
            Submit for Approval
          </button>
        </div>
      </form>
    </div>
  );
};

export default TravelRequestForm;