"use client"

import { useState } from "react"
import { Calculator, Hammer, Package } from "lucide-react"

type TipoTrabalho = "tecto" | "parede"
type TipoServico = "montagem" | "completo"
type Marca = "knauf" | "gyptec" | "pladur" | "standard"

export default function Home() {
  const [metrosQuadrados, setMetrosQuadrados] = useState("")
  const [tipoTrabalho, setTipoTrabalho] = useState<TipoTrabalho>("tecto")
  const [tipoServico, setTipoServico] = useState<TipoServico>("montagem")
  const [marca, setMarca] = useState<Marca>("standard")
  const [resultado, setResultado] = useState<{
    total: number
    montagem: number
    material?: number
  } | null>(null)

  const PRECO_MONTAGEM = {
    tecto: 8.0,
    parede: 7.5,
  }

  const PRECO_MATERIAL: Record<Marca, number> = {
    knauf: 7.0,
    gyptec: 6.0,
    pladur: 6.0,
    standard: 8.0,
  }

  const MARCAS_LABELS: Record<Marca, string> = {
    knauf: "Knauf",
    gyptec: "Gyptec",
    pladur: "Pladur",
    standard: "Standard",
  }

  const calcularPreco = () => {
    const metros = parseFloat(metrosQuadrados)
    if (isNaN(metros) || metros <= 0) {
      alert("Por favor, insira um valor válido de metros quadrados")
      return
    }

    const precoMontagem = PRECO_MONTAGEM[tipoTrabalho] * metros

    if (tipoServico === "montagem") {
      setResultado({
        total: precoMontagem,
        montagem: precoMontagem,
      })
    } else {
      const precoMaterial = PRECO_MATERIAL[marca] * metros
      setResultado({
        total: precoMontagem + precoMaterial,
        montagem: precoMontagem,
        material: precoMaterial,
      })
    }
  }

  const limpar = () => {
    setMetrosQuadrados("")
    setResultado(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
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
            Calcule o custo de tecto falso ou parede falsa com ou sem material
          </p>

          {/* Tipo de Trabalho */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
              Tipo de Trabalho
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setTipoTrabalho("tecto")}
                className={`py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                  tipoTrabalho === "tecto"
                    ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                Tecto Falso
              </button>
              <button
                onClick={() => setTipoTrabalho("parede")}
                className={`py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                  tipoTrabalho === "parede"
                    ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                Parede Falsa
              </button>
            </div>
          </div>

          {/* Tipo de Serviço */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
              Tipo de Serviço
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setTipoServico("montagem")}
                className={`py-3 px-4 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                  tipoServico === "montagem"
                    ? "bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                <Hammer className="w-4 h-4" />
                Só Montagem
              </button>
              <button
                onClick={() => setTipoServico("completo")}
                className={`py-3 px-4 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                  tipoServico === "completo"
                    ? "bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                <Package className="w-4 h-4" />
                Com Material
              </button>
            </div>
          </div>

          {/* Seleção de Marca (apenas se "Com Material") */}
          {tipoServico === "completo" && (
            <div className="mb-6 animate-in fade-in slide-in-from-top-4 duration-300">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Marca do Material
              </label>
              <select
                value={marca}
                onChange={(e) => setMarca(e.target.value as Marca)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:border-orange-500 dark:focus:border-orange-400 focus:outline-none transition-colors text-base font-medium"
              >
                {Object.entries(MARCAS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label} - €{PRECO_MATERIAL[value as Marca].toFixed(2)}/m²
                  </option>
                ))}
              </select>
            </div>
          )}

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

          {/* Tabela de Preços de Referência */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-700 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-3 text-sm">
              Preços de Montagem (sem material):
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-white dark:bg-gray-600 rounded-lg p-3">
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="font-semibold text-gray-800 dark:text-gray-100">Tecto Falso:</span>
                </p>
                <p className="text-lg font-bold text-blue-600 dark:text-blue-400">€8.00/m²</p>
              </div>
              <div className="bg-white dark:bg-gray-600 rounded-lg p-3">
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="font-semibold text-gray-800 dark:text-gray-100">Parede Falsa:</span>
                </p>
                <p className="text-lg font-bold text-blue-600 dark:text-blue-400">€7.50/m²</p>
              </div>
            </div>
          </div>

          {/* Botões */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={calcularPreco}
              className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Calcular Orçamento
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
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                Orçamento para {tipoTrabalho === "tecto" ? "Tecto Falso" : "Parede Falsa"}
                {tipoServico === "completo" && ` (${MARCAS_LABELS[marca]})`}:
              </h3>

              {/* Detalhamento */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 dark:text-gray-300">
                    Montagem ({metrosQuadrados}m² × €{PRECO_MONTAGEM[tipoTrabalho].toFixed(2)}/m²):
                  </span>
                  <span className="font-semibold text-gray-800 dark:text-gray-100">
                    €{resultado.montagem.toFixed(2)}
                  </span>
                </div>

                {resultado.material !== undefined && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 dark:text-gray-300">
                      Material {MARCAS_LABELS[marca]} ({metrosQuadrados}m² × €{PRECO_MATERIAL[marca].toFixed(2)}/m²):
                    </span>
                    <span className="font-semibold text-gray-800 dark:text-gray-100">
                      €{resultado.material.toFixed(2)}
                    </span>
                  </div>
                )}

                <div className="border-t-2 border-green-200 dark:border-green-700 pt-2 mt-2"></div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                  Custo Total:
                </span>
                <span className="text-4xl font-bold text-green-600 dark:text-green-400">
                  €{resultado.total.toFixed(2)}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
          Preços indicativos para orçamento inicial • IVA não incluído
        </p>
      </div>
    </div>
  )
}
