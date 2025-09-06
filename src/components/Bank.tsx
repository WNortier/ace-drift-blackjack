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

export const handleBank = (e: React.MouseEvent<HTMLImageElement>, chip: { ['name']: string, ['value']: number }, setPlayerBank: React.Dispatch<React.SetStateAction<number>>) => {
    console.log(chip.name)
    const chipValue = parseInt(chip.name.match(/\d+/)?.[0] || '0', 10);
    const clickedChip = document.querySelector(`.chip-${chipValue}`) as HTMLImageElement;

    setPlayerBank((prevBank) => prevBank - chipValue);
    // clickedChip.style.display = 'none';

    switch (chip.name) {
        case 'chip_1.png': {
            clickedChip.classList.add('move-chip-1')
            break;
        }
        case 'chip_5.png': {
            clickedChip.classList.add('move-chip-5')
            break
        }
        case 'chip_25.png': {
            clickedChip.classList.add('move-chip-25')
            break
        }
        case 'chip_100.png': {
            clickedChip.classList.add('move-chip-100')
            break
        }
        case 'chip_500.png': {
            clickedChip.classList.add('move-chip-500')
            break
        }
    }
};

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