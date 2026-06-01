import { useState } from 'react'
import Menu from './assets/components/Menu'

function App() {
 
return (
  <>
    <div className="flex bg-gray-950 min-h-screen">
      <Menu />

      <div className="w-full flex flex-col p-20 gap-8">
        <h1 className="font-bold text-blue-300 text-4xl leading-tight">
          DASHBOARD DO BIBLIOTECÁRIO
        </h1>

          <div className="bg-gray-800 border-t-4 border-blue-300 p-6 rounded-lg shadow-lg ">
            <div className="flex justify-between mb-4">
              <p className="text-white font-bold text-lg">
                Acervo de livros
              </p>
            </div>

            <table className="w-full text-left">
              <thead>
                <tr className="text-blue-300 border-b border-blue-500 bg-gray-700">
                  <th className="py-2 px-5">Título</th>
                  <th className="py-2 px-5">Autor</th>
                  <th className="py-2 px-5">Ano</th>
                  <th className="py-2 px-5">Status</th>
                  <th className="py-2 px-5">Ação</th>
                </tr>
              </thead>

              <tbody className='text-gray-200'>
                <tr className=''>
                  <td className="py-2 px-5">Clean Code</td>
                  <td className="py-2 px-5">Robert Martin</td>
                  <td className="py-2 px-5">2008</td>
                  <td className="py-2 text-green-500 px-5">Disponível</td>
                  <td className="py-2 px-5">
                    <button className='bg-green-200 text-green-900 p-2 font-bold border p-2 rounded-lg w-32 hover:bg-green-300'>
                      Emprestar
                      </button>
                      </td>
                </tr>

                <tr>
                  <td className="py-2 px-5">Refactoring</td>
                  <td className="py-2 px-5">Martin Fowler</td>
                  <td className="py-2 px-5">1999</td>
                  <td className="py-2 text-red-500 px-5">Emprestado</td>
                  <td className="py-2 px-5">
                    <button className=' bg-red-200 text-red-900 p-2 font-bold border p-2 rounded-lg w-32 hover:bg-red-300'>
                      Indisponível
                      </button>
                      </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
  </>
)
}

export default App
