import { useState } from "react";
type Ttask = {
  id: string | undefined;
  title: string;
  description: string;
  completed: boolean;
};
type TModalProps = {
  isOpen: boolean;
  onClose: () => void;
  handleConfirmUpdate: (t: Ttask) => void;
  selectedTodo: Ttask | undefined;
};

const EditModal = ({
  isOpen,
  onClose,
  handleConfirmUpdate,
  selectedTodo,
}: TModalProps) => {
  const [updatedTitle, setUpdatedTitle] = useState<string>(
    selectedTodo?.title || "",
  );
  const [updatedDescription, setUpdatedDescription] = useState<string>(
    selectedTodo?.description || "",
  );
  // console.log("selectedTodo", selectedTodo);

  if (!isOpen) return null;

  const onSave = () => {
    if (selectedTodo)
      handleConfirmUpdate({
        ...selectedTodo,
        title: updatedTitle,
        description: updatedDescription,
      });
  };
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="bg-white text-black p-6 rounded-lg shadow-2xl border-t-4 border-blue-600 w-80 flex flex-col space-y-6">
          <h2 className="text-2xl font-bold text-center">تعديل المهمة</h2>
          <input
            type="text"
            placeholder="عنوان المهمة"
            value={updatedTitle ?? ""}
            onChange={(e) => setUpdatedTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="تفاصيل المهمة"
            value={updatedDescription ?? ""}
            onChange={(e) => setUpdatedDescription(e.target.value)}
          />
          <div className="flex justify-center gap-4">
            <button
              onClick={onSave}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
            >
              تعديل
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

export default EditModal;
