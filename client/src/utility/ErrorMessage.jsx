const ErrorMessage = ({ error }) => {
  return error ? <span className="message-error"> {error.message}. </span> : null;
};

export default ErrorMessage