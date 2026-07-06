type Props = { message?: string; onDismiss?: () => void };
export const ErrorMessage = ({ message, onDismiss }: Props) => {
  if (!message) return null;
  return <div className="error-message" role="alert"><span>{message}</span>{onDismiss && <button onClick={onDismiss}>閉じる</button>}</div>;
};
