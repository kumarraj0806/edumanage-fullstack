import { UserRoundPen } from "lucide-react";

import Modal from "./Modal";
import StudentForm from "./StudentForm";

function EditStudentModal({
  student,
  isOpen,
  onClose,
  onUpdateStudent,
}) {
  if (!student || !isOpen) {
    return null;
  }

  async function handleUpdate(studentData) {
    const result = await onUpdateStudent(
      student.id,
      studentData
    );

    if (result.success) {
      onClose();
    }

    return result;
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Student"
      description={`Update student information for ${student.fullName}.`}
      icon={UserRoundPen}
      size="large"
    >
      <StudentForm
        key={student.id}
        initialData={student}
        mode="edit"
        onSubmit={handleUpdate}
        onCancel={onClose}
      />
    </Modal>
  );
}

export default EditStudentModal;