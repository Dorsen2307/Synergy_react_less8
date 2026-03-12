import './DropdownButton.css';
import React, {useEffect, useState} from "react";
import {CurrencyButton} from "./CurrencyButton";

export const DropdownButton = ({otherCurrencies, selectedCurrency, handleCurrencySelect}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [dropdownSelected, setDropdownSelected] = useState(null);

  // Проверяем, если выбранная валюта из списка otherCurrencies
  useEffect(() => {
    if (selectedCurrency && otherCurrencies) {
      const isFromOther = otherCurrencies.some(
        curr => curr.code === selectedCurrency.code
      );
      if (isFromOther) {
        setDropdownSelected(selectedCurrency);
      } else {
        setDropdownSelected(null);
      }
    }
  }, [selectedCurrency, otherCurrencies]);

  const handleDropdownSelect = (currency) => {
    console.log("выбрали валюту");
    setDropdownSelected(currency);
    handleCurrencySelect(currency);
    setIsDropdownOpen(false);
  }

  // Определяем, активна ли кнопка
  const isActive = dropdownSelected !== null;

  return (
    <div className="other-currency__container">
      <CurrencyButton
        onClickBtn={() => setIsDropdownOpen(!isDropdownOpen)}
        classNameBtn={`
          button-currency__container 
          ${isActive ? 'active' : ''}
          last 
        `}
      >
        {dropdownSelected ? (
          <span className="code">{dropdownSelected.code}</span>
        ) : (
          'др.'
        )}
        <span className={`arrow ${isDropdownOpen ? 'arrow_180' : ''}`}>▼</span>
      </CurrencyButton>

      {isDropdownOpen && (
        <ul className="currency-list">
          {otherCurrencies.map((currency) => (
            <li
              key={currency.code}
              className={`currency-item ${dropdownSelected?.code === currency.code ? 'active' : ''}`}
              onClick={() => handleDropdownSelect(currency)}
            >
              <span className="code">{currency.code}</span>
              <span className="name">{currency.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};