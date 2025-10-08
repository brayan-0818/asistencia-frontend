import React, { useState } from "react";

interface Student {
  nombre: string;
  documento: string;
  carrera: string;
}

interface Props {
  onAddStudent: (student: Student) => void;
}

export default function AddStudentForm({ onAddStudent }: Props) {
  const [nombre, setNombre] = useState("");
  const [documento, setDocumento] = useState("");
  const [carrera, setCarrera] = useState("Ingeniería de Sistemas");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !documento.trim()) return alert("Por favor completa todos los campos.");
    onAddStudent({ nombre, documento, carrera });
    setNombre("");
    setDocumento("");
    setCarrera("Ingeniería de Sistemas");
  };

  return (
    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
      <h2 className="text-xl font-semibold text-green-800 mb-4">Agregar Estudiante</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Nombre del estudiante"
          className="w-full border border-green-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          type="text"
          placeholder="Documento"
          className="w-full border border-green-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          value={documento}
          onChange={(e) => setDocumento(e.target.value)}
        />
        <select
          className="w-full border border-green-200 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          value={carrera}
          onChange={(e) => setCarrera(e.target.value)}
        >
          <option>Ingeniería de Sistemas</option>
          <option>Administración de Empresas</option>
          <option>Contaduría Pública</option>
          
        </select>
        <button
          type="submit"
          className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 transition-all"
        >
          Agregar
        </button>
      </form>
    </div>
  );
}
