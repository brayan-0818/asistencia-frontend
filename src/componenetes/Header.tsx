import React from "react";

export default function Header() {
  return (
    <header className="flex justify-between items-center bg-green-100/70 backdrop-blur-md p-4 shadow-md">
      <div className="flex items-center space-x-3">
        <img 
          src="/areandina-logo.svg" 
          alt="AREANDINA" 
          className="w-32 h-20" 
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div>
          <h1 className="text-lg font-bold text-green-800">Asistencia de Estudiantes</h1>
          <p className="text-sm text-gray-500">Gestión rápida y precisa</p>
        </div>
      </div>
      <span className="text-green-700 font-semibold">Área Académica</span>
    </header>
  );
}
