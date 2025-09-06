import React from 'react';
import { chips } from '../assets/assets';

interface Chip {
    name: string;
    value: number;
}

interface ChipsProps {
    playerBank: number;
    handleBank: (e: React.MouseEvent<HTMLImageElement>, chip: Chip) => void;
}

const Chips: React.FC<ChipsProps> = ({ playerBank, handleBank }) => (
    <div className="chips">
        <h4>Bank: {`$${playerBank}`}</h4>
        <div className="chips-container">
            {chips.map((chip: Chip, index: number) => (
                <div key={index} className="chip">
                    <img
                        height="55px"
                        className={`chip-${chip.value}`}
                        src={`/chips/${chip.name}`}
                        alt={`chip.name-${chip.name}`}
                        onClick={e => handleBank(e, chip)}
                    />
                </div>
            ))}
        </div>
    </div>
);

export default Chips;