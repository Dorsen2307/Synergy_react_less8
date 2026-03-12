import './InputContainer.css';

export const InputContainer = ({
                                 amount,
                                 onAmountChange,
                                 exchangeRate,
                                 fromCurrency,
                                 toCurrency,
                                 convertedAmount,
                                 loading,
                                 error
  }) => {
  return (
    <div className="input-container">
      <input
        className="input-amount"
        type="number"
        min="0"
        value={amount}
        onChange={(e) => onAmountChange(+e.target.value)}
        placeholder="0"
      />

      <div className="exchange-rate-info">
        {loading && <p className="loading">Загрузка курса...</p>}

        {error && <p className="error">Ошибка: {error}</p>}

        {!loading && !error && exchangeRate && (
          <>
            <p className="exchange-rate">
              1 {fromCurrency?.code} = {exchangeRate.toFixed(4)} {toCurrency?.code}
            </p>
            {convertedAmount && (
              <p className="converted-amount">
                {amount} {fromCurrency?.code} = {convertedAmount} {toCurrency?.code}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};