import React from "react";

function Menu() {
return (
    <>
    <div className='bg-gray-900 text-white h-screen w-100 flex flex-col'>
      <div className="p-10"> 
        <p className="text-blue-300 text-lg mt-10">📘 LibManager</p>
      </div>

    <nav className="p-10 ">
      <p className="hover:text-blue-500">🏠 Início</p>
      <br />
      <p className="text-red-500 hover:text-blue-500">🔎 Listar Livros</p>
      <br />
      <p className="hover:text-blue-500">➕ Novo Livro</p>
      <br />
      <p className="hover:text-blue-500">⚙️ Ajustes</p>
    </nav>

    </div>
    </>
  )
}
export default Menu