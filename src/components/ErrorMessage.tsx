import "./ErrorMessage.css";

type ErrorMessageProps = {
  children?: string;
};

function ErrorMessage(props: ErrorMessageProps) {
  return (
    <div className="error-message">
      <p>{props.children || "Something went wrong. Please try again."}</p>
    </div>
  );
}

export default ErrorMessage;
