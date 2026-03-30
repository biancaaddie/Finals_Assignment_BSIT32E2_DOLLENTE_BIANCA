type ModalProps = {
  isOpen: boolean;
  sender: string;
  message: string;
  onClose: () => void;
};

export default function Modal({
  isOpen,
  sender,
  message,
  onClose,
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Message Submitted</h2>
        <p>
          <strong>Sender Name:</strong> {sender}
        </p>
        <p>
          <strong>Message:</strong> {message}
        </p>
        <button className="modal-button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}