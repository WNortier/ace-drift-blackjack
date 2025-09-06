import React from 'react';

interface InsuranceModalProps {
    open: boolean;
    onYes: () => void;
    onNo: () => void;
}

const InsuranceModal: React.FC<InsuranceModalProps> = ({ open, onYes, onNo }) => {
    return (
        <div className={`insurance ${open ? 'insurance-open' : 'insurance-closed'}`}>
            <div className="insurance-modal">
                Dealer offers insurance
                <div className="insurance-modal-buttons">
                    <button onClick={onYes}>Yes</button>
                    <button onClick={onNo}>No</button>
                </div>
            </div>
        </div>
    );
};

export default InsuranceModal;
