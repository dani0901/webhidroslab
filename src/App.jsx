import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import './App.css'

function App() {
  const [projetos, setProjetos] = useState([])
  const [projetoAtual, setProjetoAtual] = useState(null)
  const [dadosProjeto, setDadosProjeto] = useState({
    nome: '',
    tipo_edificacao: '',
    numero_pavimentos: 1,
    numero_unidades: 1,
    consumo_previsto_agua: 0,
    area_cobertura_chuva: 0,
    taxa_ocupacao: 0,
    populacao_servida: 0,
    tipo_tratamento_esgoto: ''
  })
  const [resultadosCalculos, setResultadosCalculos] = useState({})
  const [loading, setLoading] = useState(false)

  const API_BASE = '/api'

  useEffect(() => {
    carregarProjetos()
  }, [])

  const carregarProjetos = async () => {
    try {
      const response = await fetch(`${API_BASE}/projetos`)
      if (response.ok) {
        const data = await response.json()
        setProjetos(data)
      }
    } catch (error) {
      console.error('Erro ao carregar projetos:', error)
    }
  }

  const criarProjeto = async () => {
    if (!dadosProjeto.nome || !dadosProjeto.tipo_edificacao) {
      alert('Preencha os campos obrigatórios')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/projetos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dadosProjeto),
      })

      if (response.ok) {
        const novoProjeto = await response.json()
        setProjetos([...projetos, novoProjeto])
        setProjetoAtual(novoProjeto)
        alert('Projeto criado com sucesso!')
      } else {
        alert('Erro ao criar projeto')
      }
    } catch (error) {
      console.error('Erro ao criar projeto:', error)
      alert('Erro ao criar projeto')
    } finally {
      setLoading(false)
    }
  }

  const executarCalculo = async (tipoCalculo) => {
    if (!projetoAtual) {
      alert('Selecione um projeto primeiro')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/projetos/${projetoAtual.id}/calcular/${tipoCalculo}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      })

      if (response.ok) {
        const resultado = await response.json()
        setResultadosCalculos(prev => ({
          ...prev,
          [tipoCalculo]: resultado
        }))
        alert(`Cálculo de ${tipoCalculo} concluído!`)
      } else {
        alert(`Erro no cálculo de ${tipoCalculo}`)
      }
    } catch (error) {
      console.error(`Erro no cálculo de ${tipoCalculo}:`, error)
      alert(`Erro no cálculo de ${tipoCalculo}`)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field, value) => {
    setDadosProjeto(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-900 mb-2">
            Sistema de Dimensionamento Hidráulico Predial
          </h1>
          <p className="text-lg text-blue-700">
            Conforme normas ABNT - NBR 5626, 7229, 8160, 10844, 12209, 13969, 15527
          </p>
        </header>

        <Tabs defaultValue="projeto" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="projeto">Dados do Projeto</TabsTrigger>
            <TabsTrigger value="calculos">Cálculos</TabsTrigger>
            <TabsTrigger value="resultados">Resultados</TabsTrigger>
          </TabsList>

          <TabsContent value="projeto" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configuração do Projeto</CardTitle>
                <CardDescription>
                  Insira os dados básicos da edificação para dimensionamento dos sistemas hidráulicos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome do Projeto *</Label>
                    <Input
                      id="nome"
                      value={dadosProjeto.nome}
                      onChange={(e) => handleInputChange('nome', e.target.value)}
                      placeholder="Ex: Edifício Residencial ABC"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tipo_edificacao">Tipo de Edificação *</Label>
                    <Select onValueChange={(value) => handleInputChange('tipo_edificacao', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="residencial">Residencial</SelectItem>
                        <SelectItem value="comercial">Comercial</SelectItem>
                        <SelectItem value="industrial">Industrial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pavimentos">Número de Pavimentos</Label>
                    <Input
                      id="pavimentos"
                      type="number"
                      value={dadosProjeto.numero_pavimentos}
                      onChange={(e) => handleInputChange('numero_pavimentos', parseInt(e.target.value) || 1)}
                      min="1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="unidades">Número de Unidades</Label>
                    <Input
                      id="unidades"
                      type="number"
                      value={dadosProjeto.numero_unidades}
                      onChange={(e) => handleInputChange('numero_unidades', parseInt(e.target.value) || 1)}
                      min="1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="consumo">Consumo Previsto de Água (L/dia)</Label>
                    <Input
                      id="consumo"
                      type="number"
                      value={dadosProjeto.consumo_previsto_agua}
                      onChange={(e) => handleInputChange('consumo_previsto_agua', parseFloat(e.target.value) || 0)}
                      min="0"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="area_cobertura">Área de Cobertura (m²)</Label>
                    <Input
                      id="area_cobertura"
                      type="number"
                      value={dadosProjeto.area_cobertura_chuva}
                      onChange={(e) => handleInputChange('area_cobertura_chuva', parseFloat(e.target.value) || 0)}
                      min="0"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="taxa_ocupacao">Taxa de Ocupação</Label>
                    <Input
                      id="taxa_ocupacao"
                      type="number"
                      step="0.1"
                      value={dadosProjeto.taxa_ocupacao}
                      onChange={(e) => handleInputChange('taxa_ocupacao', parseFloat(e.target.value) || 0)}
                      min="0"
                      max="1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="populacao">População Servida</Label>
                    <Input
                      id="populacao"
                      type="number"
                      value={dadosProjeto.populacao_servida}
                      onChange={(e) => handleInputChange('populacao_servida', parseInt(e.target.value) || 0)}
                      min="0"
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="tratamento_esgoto">Tipo de Tratamento de Esgoto</Label>
                    <Select onValueChange={(value) => handleInputChange('tipo_tratamento_esgoto', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o tipo de tratamento" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rede_publica">Rede Pública</SelectItem>
                        <SelectItem value="tanque_septico">Tanque Séptico</SelectItem>
                        <SelectItem value="ete_compacta">ETE Compacta</SelectItem>
                        <SelectItem value="fossa_sumidouro">Fossa + Sumidouro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button onClick={criarProjeto} disabled={loading} className="flex-1">
                    {loading ? 'Criando...' : 'Criar Projeto'}
                  </Button>
                  
                  {projetos.length > 0 && (
                    <Select onValueChange={(value) => {
                      const projeto = projetos.find(p => p.id === parseInt(value))
                      setProjetoAtual(projeto)
                      setDadosProjeto(projeto)
                    }}>
                      <SelectTrigger className="flex-1">
                        <SelectValue placeholder="Carregar projeto existente" />
                      </SelectTrigger>
                      <SelectContent>
                        {projetos.map(projeto => (
                          <SelectItem key={projeto.id} value={projeto.id.toString()}>
                            {projeto.nome}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>

                {projetoAtual && (
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-green-800 font-medium">
                      Projeto ativo: {projetoAtual.nome}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calculos" className="space-y-6">
            {!projetoAtual ? (
              <Card>
                <CardContent className="flex items-center justify-center p-8">
                  <div className="text-center">
                    <p className="text-lg text-gray-600">
                      Selecione ou crie um projeto para realizar os cálculos
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>Água Fria</CardTitle>
                    <CardDescription>NBR 5626:2020</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      onClick={() => executarCalculo('agua-fria')} 
                      disabled={loading}
                      className="w-full"
                    >
                      Calcular
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>Água Quente</CardTitle>
                    <CardDescription>NBR 5626:2020</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      onClick={() => executarCalculo('agua-quente')} 
                      disabled={loading}
                      className="w-full"
                    >
                      Calcular
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>Esgoto Sanitário</CardTitle>
                    <CardDescription>NBR 8160:1999</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      onClick={() => executarCalculo('esgoto')} 
                      disabled={loading}
                      className="w-full"
                    >
                      Calcular
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>Águas Pluviais</CardTitle>
                    <CardDescription>NBR 10844:1989</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      onClick={() => executarCalculo('pluviais')} 
                      disabled={loading}
                      className="w-full"
                    >
                      Calcular
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>Tanques Sépticos</CardTitle>
                    <CardDescription>NBR 7229:1993</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      onClick={() => executarCalculo('septicos')} 
                      disabled={loading}
                      className="w-full"
                    >
                      Calcular
                    </Button>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>Aproveitamento de Chuva</CardTitle>
                    <CardDescription>NBR 15527:2019</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      onClick={() => executarCalculo('chuva')} 
                      disabled={loading}
                      className="w-full"
                    >
                      Calcular
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="resultados" className="space-y-6">
            {Object.keys(resultadosCalculos).length === 0 ? (
              <Card>
                <CardContent className="flex items-center justify-center p-8">
                  <div className="text-center">
                    <p className="text-lg text-gray-600">
                      Nenhum cálculo realizado ainda
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      Execute os cálculos na aba anterior para ver os resultados
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {Object.entries(resultadosCalculos).map(([tipo, resultado]) => (
                  <Card key={tipo}>
                    <CardHeader>
                      <CardTitle className="capitalize">
                        Resultados - {tipo.replace('-', ' ')}
                      </CardTitle>
                      <CardDescription>
                        {resultado.referencias?.norma_principal}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(resultado.resultados || {}).map(([chave, valor]) => (
                          <div key={chave} className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm font-medium text-gray-600 capitalize">
                              {chave.replace('_', ' ')}
                            </p>
                            <p className="text-lg font-semibold text-gray-900">
                              {typeof valor === 'object' ? JSON.stringify(valor) : valor}
                            </p>
                          </div>
                        ))}
                      </div>
                      
                      {resultado.referencias?.itens_aplicados && (
                        <div className="mt-4">
                          <h4 className="font-medium text-gray-900 mb-2">Itens Normativos Aplicados:</h4>
                          <div className="flex flex-wrap gap-2">
                            {resultado.referencias.itens_aplicados.map((item, index) => (
                              <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default App
