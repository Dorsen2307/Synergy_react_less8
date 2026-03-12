import './ExchangeForm.css';
import {CurrencySelector} from "./CurrencySelector";
import {useEffect, useState} from "react";

export const ExchangeForm = ({popularCurrencies, otherCurrencies}) => {
  const [fromCurrency, setFromCurrency] = useState(popularCurrencies[0]); // RUB
  const [toCurrency, setToCurrency] = useState(popularCurrencies[1]); // USD
  const [fromAmount, setFromAmount] = useState(5000);
  const [toAmount, setToAmount] = useState(67.6685);
  const [exchangeRate, setExchangeRate] = useState(0.0135);
  const [reverseRate, setReverseRate] = useState(73.8896);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Функция для получения конвертированной суммы
  const fetchExchangeRate = async (base, symbols, amount) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.exchangerate.host/convert?access_key=0c4462effbaf83e6f450d6327dbbda2a&from=${base}&to=${symbols}&amount=${amount}`
      );

      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }

      const data = await response.json();

      if (data.success === false) {
        throw new Error(data.error?.info || 'Ошибка API');
      }

      if (data.result) {
        // data.result — это уже сконвертированная сумма!
        const convertedAmount = data.result;

        // Рассчитываем курс для отображения (на 1 единицу fromCurrency)
        const rate = convertedAmount / amount;

        setExchangeRate(rate);
        setReverseRate(1 / rate);
        setToAmount(convertedAmount.toFixed(4));
      } else {
        throw new Error('Некорректный ответ API');
      }
    } catch (err) {
      setError(err.message);
      console.error('Ошибка:', err);
    } finally {
      setLoading(false);
    }
  };

  // Загружаем курс при изменении валют
  useEffect(() => {
    if (fromCurrency && toCurrency) {
      fetchExchangeRate(fromCurrency.code, toCurrency.code, fromAmount);
    }
  }, [fromCurrency, toCurrency, fromAmount]);

  // Обработчик изменения суммы в блоке "У меня есть"
  const handleFromAmountChange = (value) => {
    setFromAmount(value);
    if (exchangeRate) {
      setToAmount((value * exchangeRate).toFixed(4));
    }
  };

  // Функция для форматирования числа с пробелами (пример: 5 000)
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  return (
    <div className="exchange-form">
      {/* Блок "У меня есть" */}
      <div className="exchange-block">
        <CurrencySelector
          title="У меня есть"
          popularCurrencies={popularCurrencies}
          otherCurrencies={otherCurrencies}
          selectedCurrency={fromCurrency}
          onCurrencySelect={setFromCurrency}
        />

        <div className="amount-container">
          <input
            type="number"
            className="amount-input"
            value={fromAmount}
            onChange={(e) => handleFromAmountChange(Number(e.target.value))}
            min="0"
            step="any"
          />

          {!loading && !error && exchangeRate && (
            <p className="exchange-rate">
              1 {fromCurrency.code} = {exchangeRate.toFixed(4)} {toCurrency.code}
            </p>
          )}
        </div>
      </div>

      {/* Блок "Хочу приобрести" */}
      <div className="exchange-block">
        <CurrencySelector
          title="Хочу приобрести"
          popularCurrencies={popularCurrencies}
          otherCurrencies={otherCurrencies}
          selectedCurrency={toCurrency}
          onCurrencySelect={setToCurrency}
        />

        <div className="amount-container result-container">
          <div className="result-amount">
            {toAmount} {toCurrency.code}
          </div>

          {!loading && !error && reverseRate && (
            <p className="exchange-rate">
              1 {toCurrency.code} = {reverseRate.toFixed(4)} {fromCurrency.code}
            </p>
          )}
        </div>
      </div>

      {loading && <p className="loading">Загрузка курса...</p>}
      {error && <p className="error">Ошибка: {error}</p>}
    </div>
  );
};