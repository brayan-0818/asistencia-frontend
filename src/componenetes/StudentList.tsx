import React from "react";

interface Student {
  nombre: string;
  documento: string;
  carrera: string;
  presente: boolean;
}

interface Props {
  students: Student[];
  togglePresente: (documento: string) => void;
}

export default function StudentList({ students, togglePresente }: Props) {
  return (
    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
      <h2 className="text-xl font-semibold text-green-800 mb-4">Listado de Estudiantes</h2>
      {students.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">📚</div>
          <p>No hay estudiantes registrados</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {students.map((student) => (
            <li
              key={student.documento}
              className="flex justify-between items-center bg-white/50 p-3 rounded-lg border border-green-100 hover:shadow-md transition-all"
            >
            <div>
              <p className="font-medium">{student.nombre}</p>
              <p className="text-sm text-gray-500">{student.carrera}</p>
            </div>
            <button
              onClick={() => togglePresente(student.documento)}
              className={`px-3 py-1 rounded-full text-sm font-semibold transition-all ${
                student.presente
                  ? "bg-green-500 text-white hover:bg-green-600"
                  : "bg-gray-300 text-gray-700 hover:bg-gray-400"
              }`}
            >
              {student.presente ? "Presente" : "Ausente"}
            </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
