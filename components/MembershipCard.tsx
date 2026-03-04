"use client";

import { FiUser, FiDownload, FiPrinter } from 'react-icons/fi';
import { useState } from 'react';

interface MembershipCardProps {
  userName: string;
  membershipNumber: string;
  membershipType: string;
  profilePicture?: string | null;
  userPhone?: string;
  className?: string;
  showActions?: boolean; // New prop to show/hide action buttons
}

export default function MembershipCard({ 
  userName, 
  membershipNumber, 
  membershipType, 
  profilePicture,
  userPhone,
  className = "",
  showActions = true 
}: MembershipCardProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownloadPDF = async () => {
    try {
      setIsGenerating(true);
      
      // For now, create a simple PDF download
      // In a real implementation, you would use a PDF library like jsPDF
      const cardData = {
        userName,
        membershipNumber,
        membershipType,
        profilePicture,
        userPhone
      };

      // Create a simple text-based card for now
      const cardContent = `
TANZANIA LIBRARY ASSOCIATION
MEMBERSHIP CARD

Name: ${userName}
Membership Number: ${membershipNumber}
Type: ${membershipType}
${userPhone ? `Phone: ${userPhone}` : ''}

This card certifies that the bearer is a registered member of
Tanzania Library Association.
      `;

      // Create blob and download
      const blob = new Blob([cardContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `TLA-Membership-${membershipNumber}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    try {
      setIsGenerating(true);
      
      // Create print-friendly version
      const printContent = `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 2px solid #059669; width: 336px; height: 212px; position: relative; background: linear-gradient(135deg, #059669 0%, #047857 100%);">
          <div style="color: white; text-align: center; height: 100%; display: flex; flex-direction: column; justify-content: space-between; padding: 15px;">
            <div>
              <h1 style="margin: 0; font-size: 12px; font-weight: bold;">TANZANIA LIBRARY ASSOCIATION</h1>
              <p style="margin: 2px 0; font-size: 8px;">MEMBERSHIP CARD</p>
            </div>
            
            <div style="text-align: center;">
              ${profilePicture ? 
                `<img src="${profilePicture}" style="width: 40px; height: 40px; border-radius: 50%; border: 2px solid white;" />` :
                `<div style="width: 40px; height: 40px; border-radius: 50%; border: 2px solid white; background: white; display: flex; align-items: center; justify-content: center;">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>`
              }
              <h2 style="margin: 8px 0 4px 0; font-size: 14px; font-weight: bold;">${userName}</h2>
              <p style="margin: 2px 0; font-size: 10px;">Membership: ${membershipNumber}</p>
              <p style="margin: 2px 0; font-size: 9px;">Type: ${membershipType}</p>
              ${userPhone ? `<p style="margin: 2px 0; font-size: 9px;">${userPhone}</p>` : ''}
            </div>
            
            <div style="text-align: center;">
              <p style="margin: 0; font-size: 7px; font-style: italic;">Valid Member</p>
              <p style="margin: 2px 0 0 0; font-size: 6px;">www.tla.or.tz</p>
            </div>
          </div>
        </div>
      `;

      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>TLA Membership Card</title>
              <style>
                body { margin: 0; padding: 20px; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
                @media print { body { padding: 0; } }
              </style>
            </head>
            <body>
              ${printContent}
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        
        setTimeout(() => {
          printWindow.print();
          printWindow.close();
        }, 250);
      }

    } catch (error) {
      console.error('Error printing card:', error);
      alert('Failed to print card. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className={`relative ${className}`} id="membership-card-element">
      {/* Card Design */}
      <div 
        className="relative w-full h-52 rounded-xl shadow-2xl overflow-hidden bg-gradient-to-br from-green-600 to-green-700"
        style={{
          background: 'linear-gradient(135deg, #059669 0%, #047857 100%)'
        }}
      >
        {/* Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M0 0h40v40H0z'/%3E%3Cpath d='M20 20h20v20H20z'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col justify-between p-6 text-white">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-sm font-bold tracking-wide">TANZANIA LIBRARY</h1>
              <p className="text-xs opacity-90">ASSOCIATION</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium opacity-90">MEMBER</p>
              <p className="text-xs font-medium opacity-90">CARD</p>
            </div>
          </div>

          {/* Profile Section */}
          <div className="flex items-center space-x-4">
            {/* Profile Picture */}
            <div className="w-16 h-16 rounded-full border-2 border-white/30 overflow-hidden bg-white/10 flex items-center justify-center">
              {profilePicture ? (
                <img 
                  src={profilePicture} 
                  alt={userName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <FiUser className="w-8 h-8 text-white/60" />
              )}
            </div>

            {/* Member Info */}
            <div className="flex-1">
              <h2 className="text-lg font-bold text-white">{userName}</h2>
              <p className="text-sm text-white/90 font-medium">{membershipNumber}</p>
              <p className="text-xs text-white/80">{membershipType}</p>
              {userPhone && (
                <p className="text-xs text-white/70 mt-1">{userPhone}</p>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-between items-end">
            <div>
              <p className="text-xs font-medium text-white/90">Valid Member</p>
              <p className="text-xs text-white/70">www.tla.or.tz</p>
            </div>
            
            {/* Security Features */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white/40 rounded-full"></div>
              </div>
              <div className="text-xs text-white/60 font-mono">TLA</div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      {showActions && (
        <div className="absolute -bottom-16 left-0 right-0 flex justify-center space-x-2 opacity-0 hover:opacity-100 transition-opacity">
          <button
            onClick={handleDownloadPDF}
            disabled={isGenerating}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
          >
            <FiDownload className="w-4 h-4" />
            <span className="text-sm">{isGenerating ? 'Generating...' : 'Download'}</span>
          </button>
          
          <button
            onClick={handlePrint}
            disabled={isGenerating}
            className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-green-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
          >
            <FiPrinter className="w-4 h-4" />
            <span className="text-sm">{isGenerating ? 'Printing...' : 'Print'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
