const QRModal = ({ isOpen, onClose, qrImage }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      ></div>
      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6 transform transition-all">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Telegram Bot QR Code</h3>
          <p className="text-sm text-gray-600 mt-1">Scan this QR code to access the Telegram bot</p>
        </div>

        {/* QR Code Content */}
        <div className="flex flex-col items-center justify-center space-y-4">
          {qrImage ? (
            <>
              <div className="bg-white p-4 rounded-lg border-2 border-gray-200 shadow-sm">
                <Image
                  src={qrImage.qr}
                  alt="Telegram Bot QR Code"
                  className="w-72 h-72 object-contain"
                  width="150"
                />
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              {/* Loading spinner */}
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600 text-lg">Loading QR...</p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default QRModal;
