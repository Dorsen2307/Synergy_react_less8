import './CurrencyButton.css';

export const CurrencyButton = (props) => {
  const {classNameBtn, onClickBtn} = props;

  return (
    <button
      className={classNameBtn}
      onClick={onClickBtn}
    >
      {props.children}
    </button>
  );
};