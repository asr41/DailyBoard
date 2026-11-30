interface Props {
  message: string;
  onClose: () => void;
}

export function NoticeDialog({ message, onClose }: Props) {
  return (
    <>
      <div className="confirm-backdrop" onClick={onClose} />
      <div className="confirm-popup">
        <p className="confirm-msg">{message}</p>
        <div className="confirm-actions">
          <button className="btn btn-g" autoFocus onClick={onClose}>OK</button>
        </div>
      </div>
    </>
  );
}
