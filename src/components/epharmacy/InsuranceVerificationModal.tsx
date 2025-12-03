import React, { useState, useEffect } from 'react';
import { checkInsuranceCoverage } from '../../services/insurance';

interface InsuranceVerificationModalProps {
  open: boolean;
  onClose: () => void;
  drugId: string;
  drugName: string;
  drugPrice: string;
}

const InsuranceVerificationModal: React.FC<InsuranceVerificationModalProps> = ({ open, onClose, drugId, drugName, drugPrice }) => {
  const [insuranceInfo, setInsuranceInfo] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open && drugId) {
      setLoading(true);
      checkInsuranceCoverage(drugId).then(setInsuranceInfo).finally(() => setLoading(false));
    }
  }, [open, drugId]);

  if (!open) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', maxWidth: '500px', width: '90%', maxHeight: '80%', overflowY: 'auto' }}>
        <h2 style={{ marginBottom: '16px', textAlign: 'center' }}>Insurance Verification for {drugName}</h2>
        <div style={{ marginBottom: '16px' }}>
          <p><strong>Drug:</strong> {drugName}</p>
          <p><strong>Price:</strong> {drugPrice}</p>
        </div>
        {loading ? (
          <p>Loading insurance information...</p>
        ) : insuranceInfo ? (
          <>
            <div style={{ marginBottom: '16px' }}>
              <p><strong>Insurance Status:</strong> {insuranceInfo.covered ? 'Covered' : 'Not Covered'}</p>
              {insuranceInfo.covered && (
                <div style={{ marginTop: '12px' }}>
                  <hr style={{ margin: '12px 0', border: 'none', borderTop: '1px solid #ddd' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px' }}>
                    <span>You Pay:</span>
                    <span style={{ color: '#10b981' }}>₵{insuranceInfo.finalPrice.toFixed(2)}</span>
                  </div>
                  {insuranceInfo.savings > 0 && (
                    <div style={{ textAlign: 'center', marginTop: '8px', color: '#10b981', fontSize: '14px' }}>
                      You save ₵{insuranceInfo.savings.toFixed(2)} with insurance!
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        ) : (
          <p>No insurance information available.</p>
        )}

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button
            onClick={onClose}
            style={{
              padding: '12px 24px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Close
          </button>
          {insuranceInfo?.covered && (
            <button
              onClick={onClose}
              style={{
                padding: '12px 24px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Proceed to Checkout
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InsuranceVerificationModal;
