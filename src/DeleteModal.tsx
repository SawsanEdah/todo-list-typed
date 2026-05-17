type TModalProps = {
  isOpen: boolean;
  onClose: () => void;
  handleConfirmDelete: () => void;
};

const DeleteModal = ({ isOpen, onClose, handleConfirmDelete }: TModalProps) => {
  if (!isOpen) return null;
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="bg-white text-black p-6 rounded-lg shadow-2xl border-t-4 border-red-700 w-80 flex flex-col space-y-6">
          <h2>هل انت متأكد من حذف هذه المهمة؟</h2>
          <div className="flex justify-center gap-4">
            <button
              onClick={handleConfirmDelete}
              className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 rounded-md transition-colors"
            >
              نعم، احذف
            </button>
            <button
              onClick={onClose}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-md transition-colors"
            >
              إلغاء
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeleteModal;
