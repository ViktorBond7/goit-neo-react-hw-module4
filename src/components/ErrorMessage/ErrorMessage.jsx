import css from "./ErrorMessage.module.css";
const ErrorMessage = () => {
  return (
    <>
      <p className={css.title}>
        Something went wrong 😕 Please refresh the page
      </p>
    </>
  );
};

export default ErrorMessage;
