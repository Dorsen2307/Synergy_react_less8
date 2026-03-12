import './App.css';
import {ExchangeForm} from "./components/ExchangeForm";
import { ContactForm } from "./components/ContactForm";

function App() {
  // Часто используемые валюты
  const popularCurrencies = [
    { code: 'USD', symbol: '$', name: 'Доллар США' },
    { code: 'EUR', symbol: '€', name: 'Евро' },
    { code: 'RUB', symbol: '₽', name: 'Российский рубль' },
    { code: 'GBP', symbol: '£', name: 'Фунт стерлингов' },
  ];
  // Полный список валют
  const otherCurrencies = [
    { code: 'CHF', symbol: 'Fr', name: 'Швейцарский франк' },
    { code: 'NOK', symbol: 'kr', name: 'Норвежская крона' },
    { code: 'CAD', symbol: 'C$', name: 'Канадский доллар' },
    { code: 'MXN', symbol: '$', name: 'Мексиканское песо' },
    { code: 'CNY', symbol: '¥', name: 'Китайский юань' },
    { code: 'ISK', symbol: 'kr', name: 'Исландская крона' },
    { code: 'KRW', symbol: '₩', name: 'Южнокорейская вона' },
    { code: 'HKD', symbol: 'HK$', name: 'Гонконгский доллар' },
    { code: 'CZK', symbol: 'Kč', name: 'Чешская крона' },
    { code: 'BGN', symbol: 'лв', name: 'Болгарский лев' },
    { code: 'BRL', symbol: 'R$', name: 'Бразильский реал' },
    { code: 'IDR', symbol: 'Rp', name: 'Индонезийская рупия' },
    { code: 'SGD', symbol: 'S$', name: 'Сингапурский доллар' },
    { code: 'PHP', symbol: '₱', name: 'Филиппинское песо' },
    { code: 'RON', symbol: 'lei', name: 'Румынский лей' },
    { code: 'HUF', symbol: 'Ft', name: 'Венгерский форинт' },
    { code: 'ILS', symbol: '₪', name: 'Израильский шекель' },
    { code: 'THB', symbol: '฿', name: 'Тайский бат' },
    { code: 'SEK', symbol: 'kr', name: 'Шведская крона' },
    { code: 'NZD', symbol: 'NZ$', name: 'Новозеландский доллар' },
    { code: 'AUD', symbol: 'A$', name: 'Австралийский доллар' },
    { code: 'DKK', symbol: 'kr', name: 'Датская крона' },
    { code: 'HRK', symbol: 'kn', name: 'Хорватская куна' },
    { code: 'PLN', symbol: 'zł', name: 'Польский злотый' },
    { code: 'TRY', symbol: '₺', name: 'Турецкая лира' },
    { code: 'INR', symbol: '₹', name: 'Индийская рупия' },
    { code: 'MYR', symbol: 'RM', name: ' Малайзийский ринггит' },
    { code: 'ZAR', symbol: 'R', name: 'Южноафриканский рэнд' },
    { code: 'JPY', symbol: '¥', name: 'Японская иена' },
  ];

  return (
    <div className="app">
      <h1>Обмен валют</h1>
      <ExchangeForm
        popularCurrencies={popularCurrencies}
        otherCurrencies={otherCurrencies}
      />
      <ContactForm />
    </div>
  );
}

export default App;
