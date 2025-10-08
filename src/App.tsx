import React, { useState } from "react";
import AddStudentForm from "./componenetes/AddStudentForm";
import StudentList from "./componenetes/StudentList";
import Header from "./componenetes/Header";
import Footer from "./componenetes/footer";

interface Student {
  nombre: string;
  documento: string;
  carrera: string;
  presente: boolean;
}

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);

  const addStudent = (student: Omit<Student, "presente">) => {
    setStudents([...students, { ...student, presente: true }]);
  };

  const togglePresente = (documento: string) => {
    setStudents(
      students.map((s) =>
        s.documento === documento ? { ...s, presente: !s.presente } : s
      )
    );
  };

  const totalPresentes = React.useMemo(
    () => students.filter((s) => s.presente).length,
    [students]
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <StudentList students={students} togglePresente={togglePresente} />
        <div className="space-y-6">
          <AddStudentForm onAddStudent={addStudent} />
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-md text-green-800">
            <h2 className="text-lg font-semibold mb-3">Resumen</h2>
            <p>Total: {students.length}</p>
            <p>Presentes: {totalPresentes}</p>
            <p>Ausentes: {students.length - totalPresentes}</p>
          </div>
        </div>
      </main>

      {/* Botones flotantes */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        <button
          className="bg-green-600 hover:bg-green-700 text-white rounded-full w-14 h-14 shadow-lg flex items-center justify-center text-2xl transition-transform hover:scale-110"
          title="Guardar Asistencia"
        >
          💾
        </button>
        <button
          className="bg-yellow-400 hover:bg-yellow-500 text-white rounded-full w-14 h-14 shadow-lg flex items-center justify-center text-2xl transition-transform hover:scale-110"
          title="Limpiar Lista"
          onClick={() => setStudents([])}
        >
          🧹
        </button>
        <button
          className="bg-green-400 hover:bg-green-500 text-white rounded-full w-14 h-14 shadow-lg flex items-center justify-center text-2xl transition-transform hover:scale-110"
          title="Ver Resumen"
          onClick={() => alert(`Total: ${students.length}\nPresentes: ${totalPresentes}`)}
        >
          📊
        </button>
      </div>

      <Footer />
    </div>
  );
}
