function ErrorMessage({ message }) {
  return (
    <div className="error" role="alert">
      <strong>Une erreur est survenue</strong>
      <p>{message}</p>
    </div>
  );
}

export default ErrorMessage;
