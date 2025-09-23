import React, { useState } from 'react';
import { ArrowLeft, Download, FileText, Image, CheckCircle, XCircle, Clock, MessageSquare, User } from 'lucide-react';

interface TravelRequestViewPageProps {
  requestId: string;
  onBack: () => void;
}

const TravelRequestViewPage: React.FC<TravelRequestViewPageProps> = ({ requestId, onBack }) => {
  const [comment, setComment] = useState('');

  // Sample data - in real app this would come from API
  const requestData = {
    employeeDetails: {
      employeeId: 'AW0014',
      name: 'Amber Thatral',
      designation: 'Team Leader',
      email: 'amber@aceneworktech.onmicrosoft.com',
      mobile: '8778787567',
      manager: 'Chris',
      requestType: 'International',
      visa: 'Yes',
      advance: 'Yes',
      advanceRemark: 'I Need 25% Advance Amount',
      hotel: 'Yes',
      hotelRemark: 'I need 5 Star Hotel',
      car: 'Yes',
      carRemark: 'I Need White Wagon Car'
    },
    travelInfo: {
      type: 'Roundtrip',
      travelType: 'Flight',
      seatPreference: 'Window Seat',
      mealPreference: 'Veg, Thali',
      segments: [
        {
          sr: 1,
          fromCity: 'Mumbai',
          toCity: 'New York',
          departureDate: '07-09-2024',
          departureTime: '12PM-8PM',
          arrivalDate: '10-09-2024',
          arrivalTime: '8AM-12PM',
          flightPreference: 'Economy Class',
          remarks: 'Mumbai To New York Trip for TCS Client'
        }
      ]
    },
    attachments: [
      {
        sr: 1,
        fileName: 'Travel Document.pdf',
        fileType: 'pdf',
        uploadDate: '18-07-2024'
      },
      {
        sr: 2,
        fileName: 'Passport Copy.jpg',
        fileType: 'image',
        uploadDate: '18-07-2024'
      },
      {
        sr: 3,
        fileName: 'Visa Documents.pdf',
        fileType: 'pdf',
        uploadDate: '19-07-2024'
      }
    ],
    approverRoute: [
      {
        approver: 'Chris',
        role: 'Manager',
        email: 'chris@aceneworktech.onmicrosoft.com',
        status: 'Approve',
        statusType: 'approved'
      },
      {
        approver: 'Den',
        role: 'Admin',
        email: 'den@aceneworktech.onmicrosoft.com',
        status: 'Pending',
        statusType: 'pending'
      },
      {
        approver: 'Jisha',
        role: 'Finance',
        email: 'jisha@aceneworktech.onmicrosoft.com',
        status: 'Pending',
        statusType: 'pending'
      }
    ],
    communicationBox: [
      {
        sr: 1,
        created: 'Amber Thatral',
        date: '02-08-2024 at 11:58 AM',
        decision: 'Initiated',
        remarks: 'Send for Approval'
      }
    ]
  };

  const handleApprove = (approver: string) => {
    console.log('Approve:', approver);
  };

  const handleReject = (approver: string) => {
    console.log('Reject:', approver);
  };

  const handleNeedMoreInfo = (approver: string) => {
    console.log('Need More Info:', approver);
  };

  const getFileIcon = (fileType: string) => {
    return fileType === 'image' ? <Image size={16} /> : <FileText size={16} />;
  };

  const getStatusIcon = (statusType: string) => {
    switch (statusType) {
      case 'approved':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'rejected':
        return <XCircle size={16} className="text-red-500" />;
      case 'pending':
        return <Clock size={16} className="text-orange-500" />;
      default:
        return <Clock size={16} className="text-gray-500" />;
    }
  };

  return (
    <div className="travel-view-page">
      <div className="page-container">
        <div className="page-content">
          <div className="content-area">
            {/* Header */}
            <div className="view-header">
              <button className="back-btn" onClick={onBack}>
                <ArrowLeft size={20} />
                Back to Dashboard
              </button>
              <h1 className="view-title">Travel Request Details - {requestId}</h1>
            </div>

            <div className="view-content">
              {/* Employee Details Section */}
              <div className="view-section">
                <div className="section-header">
                  <User className="section-icon" />
                  <h2 className="section-title">EMPLOYEE DETAILS</h2>
                </div>
                
                <div className="details-grid">
                  <div className="detail-item">
                    <label>Employee ID</label>
                    <span>{requestData.employeeDetails.employeeId}</span>
                  </div>
                  <div className="detail-item">
                    <label>Name</label>
                    <span>{requestData.employeeDetails.name}</span>
                  </div>
                  <div className="detail-item">
                    <label>Designation</label>
                    <span>{requestData.employeeDetails.designation}</span>
                  </div>
                  <div className="detail-item">
                    <label>Email</label>
                    <span>{requestData.employeeDetails.email}</span>
                  </div>
                  <div className="detail-item">
                    <label>Mobile</label>
                    <span>{requestData.employeeDetails.mobile}</span>
                  </div>
                  <div className="detail-item">
                    <label>Manager</label>
                    <span>{requestData.employeeDetails.manager}</span>
                  </div>
                  <div className="detail-item">
                    <label>Request Type</label>
                    <span>{requestData.employeeDetails.requestType}</span>
                  </div>
                  <div className="detail-item">
                    <label>Visa</label>
                    <span>{requestData.employeeDetails.visa}</span>
                  </div>
                  <div className="detail-item">
                    <label>Advance</label>
                    <span>{requestData.employeeDetails.advance}</span>
                  </div>
                  <div className="detail-item">
                    <label>Advance Remark</label>
                    <span>{requestData.employeeDetails.advanceRemark}</span>
                  </div>
                  <div className="detail-item">
                    <label>Hotel</label>
                    <span>{requestData.employeeDetails.hotel}</span>
                  </div>
                  <div className="detail-item">
                    <label>Hotel Remark</label>
                    <span>{requestData.employeeDetails.hotelRemark}</span>
                  </div>
                  <div className="detail-item">
                    <label>Car</label>
                    <span>{requestData.employeeDetails.car}</span>
                  </div>
                  <div className="detail-item">
                    <label>Car Remark</label>
                    <span>{requestData.employeeDetails.carRemark}</span>
                  </div>
                </div>
              </div>

              {/* Travel Info Section */}
              <div className="view-section">
                <div className="section-header">
                  <svg className="section-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                  </svg>
                  <h2 className="section-title">TRAVEL INFO</h2>
                </div>
                
                <div className="travel-info-grid">
                  <div className="info-row">
                    <div className="info-item">
                      <label>Type</label>
                      <span>{requestData.travelInfo.type}</span>
                    </div>
                    <div className="info-item">
                      <label>Travel Type</label>
                      <span>{requestData.travelInfo.travelType}</span>
                    </div>
                  </div>
                  <div className="info-row">
                    <div className="info-item">
                      <label>Seat Preference</label>
                      <span>{requestData.travelInfo.seatPreference}</span>
                    </div>
                    <div className="info-item">
                      <label>Meal Preference</label>
                      <span>{requestData.travelInfo.mealPreference}</span>
                    </div>
                  </div>
                </div>

                {/* Travel Segments Table */}
                <div className="travel-table-container">
                  <table className="travel-table">
                    <thead>
                      <tr>
                        <th>SR</th>
                        <th>FROM CITY</th>
                        <th>TO CITY</th>
                        <th>DEPARTURE DATE</th>
                        <th>DEPARTURE TIME</th>
                        <th>ARRIVAL DATE</th>
                        <th>ARRIVAL TIME</th>
                        <th>FLIGHT PREFERENCE</th>
                        <th>REMARKS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {requestData.travelInfo.segments.map((segment, index) => (
                        <tr key={index}>
                          <td>{segment.sr}</td>
                          <td>{segment.fromCity}</td>
                          <td>{segment.toCity}</td>
                          <td>{segment.departureDate}</td>
                          <td>{segment.departureTime}</td>
                          <td>{segment.arrivalDate}</td>
                          <td>{segment.arrivalTime}</td>
                          <td>{segment.flightPreference}</td>
                          <td>{segment.remarks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Attachments Section */}
              <div className="view-section">
                <div className="section-header">
                  <FileText className="section-icon" />
                  <h2 className="section-title">ATTACHMENTS</h2>
                </div>
                
                <div className="attachments-table-container">
                  <table className="attachments-table">
                    <thead>
                      <tr>
                        <th>SR</th>
                        <th>FILE</th>
                        <th>UPLOAD DATE</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {requestData.attachments.map((attachment, index) => (
                        <tr key={index}>
                          <td>{attachment.sr}</td>
                          <td>
                            <div className="file-info">
                              {getFileIcon(attachment.fileType)}
                              <span className="file-name">{attachment.fileName}</span>
                            </div>
                          </td>
                          <td>{attachment.uploadDate}</td>
                          <td>
                            <button className="download-btn" title="Download">
                              <Download size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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
                      {requestData.approverRoute.map((approver, index) => (
                        <div key={index} className="approver-item">
                          <div className="approver-info">
                            <div className="approver-name">{approver.approver}</div>
                            <div className="approver-role">{approver.role}</div>
                            <div className="approver-email">{approver.email}</div>
                          </div>
                          <div className="approver-status">
                            {getStatusIcon(approver.statusType)}
                            <span className={`status-text ${approver.statusType}`}>
                              {approver.status}
                            </span>
                          </div>
                          {approver.statusType === 'pending' && (
                            <div className="approver-actions">
                              <button 
                                className="approve-btn"
                                onClick={() => handleApprove(approver.approver)}
                              >
                                Approve
                              </button>
                              <button 
                                className="reject-btn"
                                onClick={() => handleReject(approver.approver)}
                              >
                                Reject
                              </button>
                              <button 
                                className="info-btn"
                                onClick={() => handleNeedMoreInfo(approver.approver)}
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
                      {requestData.communicationBox.map((comm, index) => (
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
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="view-actions">
                <button className="btn btn-secondary" onClick={onBack}>
                  Cancel
                </button>
                <button className="btn btn-primary">
                  Update Status
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelRequestViewPage;