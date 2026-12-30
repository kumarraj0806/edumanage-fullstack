import { useCallback, useEffect, useState } from "react";
import * as api from "../services/studentApi.js";

function failure(error) {
  return { success: false, errors: error.errors || {}, message: error.message };
}

function useStudents() {
  const [students, setStudents] = useState([]);
  const [storageError, setStorageError] = useState("");
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async (signal) => {
    if (!signal) {
      setLoading(true);
      setStorageError("");
    }
    try {
      const records = await api.listStudents({}, signal);
      if (!signal?.aborted) setStudents(records);
    } catch (error) {
      if (error.name !== "AbortError" && !signal?.aborted) setStorageError(error.message);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    // Schedule initial retrieval; state changes happen after React has committed.
    const timer = setTimeout(() => reload(controller.signal), 0);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [reload]);

  async function addStudent(studentData) {
    try {
      const student = await api.createStudent(studentData);
      setStudents(previous => [student, ...previous.filter(item => item.id !== student.id)]);
      return { success: true, persisted: true, student };
    } catch (error) { return failure(error); }
  }

  async function updateStudent(id, studentData) {
    try {
      const student = await api.updateStudent(id, studentData);
      setStudents(previous => previous.map(item => item.id === id ? student : item));
      return { success: true, persisted: true, student };
    } catch (error) { return failure(error); }
  }

  async function deleteStudent(id) {
    const student = students.find(item => item.id === id);
    try {
      await api.deleteStudent(id);
      setStudents(previous => previous.filter(item => item.id !== id));
      return { success: true, persisted: true, student };
    } catch (error) { return failure(error); }
  }

  return {
    students, addStudent, updateStudent, deleteStudent,
    storageError, loading, reload
  };
}

export default useStudents;
