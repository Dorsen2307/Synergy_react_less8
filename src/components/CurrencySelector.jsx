import './CurrencySelector.css';
import {CurrencyButton} from "./CurrencyButton";
import {DropdownButton} from "./DropdownButton";

export const CurrencySelector = ({
                                   title,
                                   popularCurrencies,
                                   otherCurrencies,
                                   selectedCurrency,
                                   onCurrencySelect
                                 }) => {
  // Проверка на наличие данных
  if (!popularCurrencies || popularCurrencies.length === 0) {
    return <div>Нет доступных валют</div>;
  }

  return (
    <div className="currency-selector__container">
      <p>{title}</p>
      <div className="currency-selector__button">
        {/* Популярные валюты */}
        <div className="popular-currency__container">
          {popularCurrencies.map((currency, index) => (
            <CurrencyButton
              key={currency.code}
              classNameBtn={`
                button-currency__container 
                ${selectedCurrency.code === currency.code ? 'active' : ''} 
                ${index === 0 ? 'first': ''}
              `}
              onClickBtn={() => {onCurrencySelect(currency)}}
            >
              {currency.code}
            </CurrencyButton>
          ))}
        </div>

        {/* Кнопка с остальными валютами */}
        <div>
          <DropdownButton
            otherCurrencies={otherCurrencies}
            selectedCurrency={selectedCurrency}
            handleCurrencySelect={onCurrencySelect}
          />
        </div>
      </div>
      <div></div>
    </div>
  );
};