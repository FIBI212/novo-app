"use client"

import { useState } from "react"
import { Calculator } from "lucide-react"

export default function Home() {
  const [metrosQuadrados, setMetrosQuadrados] = useState("")
  const [tipo, setTipo] = useState<"tecto" | "parede">("tecto")
  const [resultado, setResultado] = useState<number | null>(null)

  const PRECO_TECTO = 8.0
  const PRECO_PAREDE = 7.5

  const calcularPreco = () => {
    const metros = parseFloat(metrosQuadrados)
    if (isNaN(metros) || metros <= 0) {
      alert("Por favor, insira um valor válido de metros quadrados")
      return
    }

    const preco = tipo === "tecto" ? metros * PRECO_TECTO : metros * PRECO_PAREDE
    setResultado(preco)
  }

  const limpar = () => {
    setMetrosQuadrados("")
    setResultado(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100">
              Calculadora de Obras
            </h1>
          </div>

          <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
            Calcule o custo de tecto falso ou parede falsa
          </p>

          {/* Seleção de Tipo */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
              Tipo de Trabalho
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setTipo("tecto")}
                className={`py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                  tipo === "tecto"
                    ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                Tecto Falso
              </button>
              <button
                onClick={() => setTipo("parede")}
                className={`py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                  tipo === "parede"
                    ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                Parede Falsa
              </button>
            </div>
          </div>

          {/* Input de Metros Quadrados */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
              Metros Quadrados (m²)
            </label>
            <input
              type="number"
              value={metrosQuadrados}
              onChange={(e) => setMetrosQuadrados(e.target.value)}
              placeholder="Ex: 25.5"
              step="0.1"
              min="0"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none transition-colors text-lg"
            />
          </div>

          {/* Preços de Referência */}
          <div className="bg-blue-50 dark:bg-gray-700 rounded-xl p-4 mb-6">
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
              <span className="font-semibold">Tecto Falso:</span> €8.00/m²
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              <span className="font-semibold">Parede Falsa:</span> €7.50/m²
            </p>
          </div>

          {/* Botões */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={calcularPreco}
              className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Calcular
            </button>
            <button
              onClick={limpar}
              className="px-6 py-3 rounded-xl font-semibold bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-200"
            >
              Limpar
            </button>
          </div>

          {/* Resultado */}
          {resultado !== null && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-2 border-green-200 dark:border-green-700 rounded-xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                Custo Total para {tipo === "tecto" ? "Tecto Falso" : "Parede Falsa"}:
              </p>
              <p className="text-4xl font-bold text-green-600 dark:text-green-400">
                €{resultado.toFixed(2)}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                {metrosQuadrados}m² × €{tipo === "tecto" ? PRECO_TECTO.toFixed(2) : PRECO_PAREDE.toFixed(2)}/m²
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
          Preços indicativos para orçamento inicial
        </p>
      </div>
    </div>
  )
}
