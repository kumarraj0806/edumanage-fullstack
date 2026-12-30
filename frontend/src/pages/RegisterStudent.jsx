
import StudentForm from "../components/StudentForm";

import "../styles/forms.css";

function RegisterStudent({ onAddStudent }) {
  return (
    <section className="page">
      <div className="section-heading">
        <h2>Register Student</h2>

        <p>
          Add a new student to the management system.
        </p>
      </div>

      <StudentForm onSubmit={onAddStudent} />
    </section>
  );
}

export default RegisterStudent;
