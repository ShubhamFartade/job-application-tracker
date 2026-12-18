function Toast({ toast, onClose }) {
  if (!toast) return null;

  const color =
    toast.type === "error"
      ? "text-bg-danger"
      : toast.type === "warning"
        ? "text-bg-warning"
        : "text-bg-success";

  return (
    <div className="toast-container position-fixed top-0 end-0 p-3">
      <div
        className={`toast show align-items-center border-0 ${color}`}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        <div className="d-flex">
          <div className="toast-body">{toast.message}</div>
          <button
            type="button"
            className="btn-close btn-close-white me-2 m-auto"
            aria-label="Close"
            onClick={onClose}
          />
        </div>
      </div>
    </div>
  );
}

export default Toast;
