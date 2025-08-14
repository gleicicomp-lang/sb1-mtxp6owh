import React, { useState } from 'react';
import { Type, Settings, RefreshCw } from 'lucide-react';

function App() {
  const [customText, setCustomText] = useState('Conta Azul ERP - Sistema de Gestão Empresarial');
  const [fontSize, setFontSize] = useState(16);
  const [fontWeight, setFontWeight] = useState('400');

  const fonts = [
    { name: 'Inter', class: 'font-sans', description: 'Fonte moderna e legível, ideal para interfaces' },
    { name: 'System UI', class: 'font-system-ui', description: 'Fonte nativa do sistema operacional' },
    { name: 'Roboto', class: 'font-roboto', description: 'Fonte Google, muito usada em aplicações web' },
    { name: 'Open Sans', class: 'font-open-sans', description: 'Excelente legibilidade em telas' },
    { name: 'Lato', class: 'font-lato', description: 'Fonte elegante e profissional' },
    { name: 'Source Sans Pro', class: 'font-source-sans', description: 'Desenvolvida pela Adobe para UI' },
    { name: 'Nunito Sans', class: 'font-nunito-sans', description: 'Fonte amigável e moderna' },
    { name: 'Work Sans', class: 'font-work-sans', description: 'Otimizada para telas e documentos' }
  ];

  const sampleData = [
    { cliente: 'Empresa ABC Ltda', valor: 'R$ 15.240,50', status: 'Pago' },
    { cliente: 'Comércio XYZ S/A', valor: 'R$ 8.750,00', status: 'Pendente' },
    { cliente: 'Indústria 123 ME', valor: 'R$ 22.890,75', status: 'Vencido' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Type className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Testador de Fontes</h1>
              <p className="text-gray-600">Sistema ERP Conta Azul</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Settings className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Configurações de Teste</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="custom-text" className="block text-sm font-medium text-gray-700 mb-2">
                Texto Personalizado
              </label>
              <input
                id="custom-text"
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Digite seu texto aqui..."
              />
            </div>
            
            <div>
              <label htmlFor="font-size" className="block text-sm font-medium text-gray-700 mb-2">
                Tamanho da Fonte: {fontSize}px
              </label>
              <input
                id="font-size"
                type="range"
                min="12"
                max="24"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
            
            <div>
              <label htmlFor="font-weight" className="block text-sm font-medium text-gray-700 mb-2">
                Peso da Fonte
              </label>
              <select
                id="font-weight"
                value={fontWeight}
                onChange={(e) => setFontWeight(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="300">Light (300)</option>
                <option value="400">Regular (400)</option>
                <option value="500">Medium (500)</option>
                <option value="600">SemiBold (600)</option>
                <option value="700">Bold (700)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Font Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {fonts.map((font, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">{font.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{font.description}</p>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Custom Text */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Texto Personalizado</h4>
                  <p 
                    className={`${font.class} text-gray-900 leading-relaxed`}
                    style={{ 
                      fontSize: `${fontSize}px`,
                      fontWeight: fontWeight 
                    }}
                  >
                    {customText}
                  </p>
                </div>

                {/* Headers */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Títulos e Cabeçalhos</h4>
                  <div className="space-y-2">
                    <h1 className={`${font.class} text-2xl font-bold text-gray-900`}>Dashboard Financeiro</h1>
                    <h2 className={`${font.class} text-xl font-semibold text-gray-800`}>Relatório de Vendas</h2>
                    <h3 className={`${font.class} text-lg font-medium text-gray-700`}>Dados do Mês Atual</h3>
                  </div>
                </div>

                {/* Body Text */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Texto Corrido</h4>
                  <p className={`${font.class} text-gray-600 leading-relaxed`}>
                    O sistema de gestão empresarial permite controlar todas as operações da sua empresa de forma integrada. 
                    Gerencie vendas, estoque, financeiro e muito mais em uma única plataforma.
                  </p>
                </div>

                {/* Data Table */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Dados Tabulares</h4>
                  <div className="bg-gray-50 rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className={`${font.class} px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider`}>Cliente</th>
                          <th className={`${font.class} px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider`}>Valor</th>
                          <th className={`${font.class} px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider`}>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sampleData.map((row, idx) => (
                          <tr key={idx} className="border-t border-gray-200">
                            <td className={`${font.class} px-4 py-2 text-sm text-gray-900`}>{row.cliente}</td>
                            <td className={`${font.class} px-4 py-2 text-sm font-medium text-gray-900`}>{row.valor}</td>
                            <td className={`${font.class} px-4 py-2`}>
                              <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                                row.status === 'Pago' ? 'bg-green-100 text-green-800' :
                                row.status === 'Pendente' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Numbers and Currency */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Números e Valores</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <p className={`${font.class} text-2xl font-bold text-blue-600`}>1.247</p>
                      <p className={`${font.class} text-sm text-gray-500`}>Vendas</p>
                    </div>
                    <div className="text-center">
                      <p className={`${font.class} text-2xl font-bold text-green-600`}>R$ 89.450,75</p>
                      <p className={`${font.class} text-sm text-gray-500`}>Receita</p>
                    </div>
                    <div className="text-center">
                      <p className={`${font.class} text-2xl font-bold text-orange-600`}>342</p>
                      <p className={`${font.class} text-sm text-gray-500`}>Clientes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 text-gray-500">
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm">Teste diferentes configurações para encontrar a fonte ideal</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;