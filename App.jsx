import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Heart, 
  Home, 
  Users, 
  GraduationCap, 
  Phone, 
  Star, 
  MapPin, 
  Calendar,
  Shield,
  Award,
  Clock,
  Download,
  Play,
  Menu,
  X
} from 'lucide-react'
import { motion } from 'framer-motion'
import './App.css'

// Importando as imagens
import logo from './assets/logo.png'
import heroPets from './assets/hero-pets.jpg'
import professionalCare from './assets/professional-care.jpg'
import outdoorActivities from './assets/outdoor-activities.jpg'
import petsPlaying from './assets/pets-playing.webp'

// Componente de Navegação
function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Início', icon: Home },
    { path: '/anfitrioes', label: 'Anfitriões', icon: Users },
    { path: '/hospedagem', label: 'Hospedagem', icon: Heart },
    { path: '/cursos', label: 'Cursos', icon: GraduationCap },
    { path: '/contato', label: 'Contato', icon: Phone }
  ]

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <img src={logo} alt="Pet Nômade" className="h-10 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'text-primary bg-primary/10'
                        : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

// Página Inicial
function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pet-nomade-hero text-white py-20 lg:py-32">
        <div className="absolute inset-0 bg-black/40"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroPets})` }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Cuidado Especializado para seu Pet
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Hospedagem personalizada com atenção individualizada, medicação, enriquecimento ambiental e passeios sob medida para seu companheiro.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                <Link to="/hospedagem" className="flex items-center space-x-2">
                  <Heart className="h-5 w-5" />
                  <span>Encontrar Anfitrião</span>
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                <Link to="/anfitrioes" className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Seja um Anfitrião</span>
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 pet-nomade-text-gradient">
              Por que escolher a Pet Nômade?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Oferecemos muito mais que hospedagem. Proporcionamos cuidado especializado e amor genuíno para seu pet.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="pet-nomade-card-hover h-full">
                <CardHeader className="text-center">
                  <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle>Cuidado Especializado</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    Administração de medicamentos, acompanhamento veterinário e cuidados específicos para cada pet.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="pet-nomade-card-hover h-full">
                <CardHeader className="text-center">
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle>Enriquecimento Ambiental</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    Atividades estimulantes e ambiente enriquecido para manter seu pet feliz e saudável.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="pet-nomade-card-hover h-full">
                <CardHeader className="text-center">
                  <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle>Passeios Personalizados</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    Rotinas de exercícios adaptadas às necessidades e personalidade do seu pet.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-16 pet-nomade-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Como Funciona
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Um processo simples e seguro para garantir o melhor cuidado para seu pet.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Encontre o Anfitrião Ideal</h3>
                  <p className="text-muted-foreground">
                    Busque por anfitriões qualificados na sua região, veja perfis detalhados e avaliações.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Agende uma Visita</h3>
                  <p className="text-muted-foreground">
                    Conheça o anfitrião e o ambiente onde seu pet ficará hospedado.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Reserve com Segurança</h3>
                  <p className="text-muted-foreground">
                    Faça sua reserva online com pagamento seguro e receba atualizações regulares.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img 
                src={petsPlaying} 
                alt="Pets brincando" 
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 pet-nomade-text-gradient">
              O que nossos clientes dizem
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria Silva",
                pet: "Luna (Golden Retriever)",
                rating: 5,
                comment: "Incrível! A Luna voltou ainda mais feliz. O cuidado foi excepcional e recebi fotos todos os dias."
              },
              {
                name: "João Santos",
                pet: "Mimi (Gato Persa)",
                rating: 5,
                comment: "Primeira vez que deixei a Mimi com alguém. Fiquei tranquilo sabendo que ela estava em boas mãos."
              },
              {
                name: "Ana Costa",
                pet: "Rex (Pastor Alemão)",
                rating: 5,
                comment: "O Rex tem necessidades especiais e o anfitrião cuidou de tudo perfeitamente. Recomendo!"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="pet-nomade-card-hover h-full">
                  <CardHeader>
                    <div className="flex items-center space-x-1 mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                    <CardDescription>{testimonial.pet}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

// Página de Anfitriões
function AnfitriaoPage() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    endereco: '',
    tiposPet: [],
    experiencia: '',
    servicos: [],
    preco: '',
    descricao: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Cadastro enviado com sucesso! Entraremos em contato em breve.')
  }

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 pet-nomade-text-gradient">
            Torne-se um Anfitrião Pet Nômade
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Compartilhe seu amor pelos animais e ganhe uma renda extra oferecendo cuidado especializado para pets.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-semibold mb-6">Benefícios de ser um Anfitrião</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Heart className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Renda Extra</h3>
                  <p className="text-muted-foreground">Ganhe dinheiro fazendo o que ama: cuidar de animais.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Shield className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Suporte Completo</h3>
                  <p className="text-muted-foreground">Oferecemos treinamento e suporte contínuo.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Users className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Comunidade</h3>
                  <p className="text-muted-foreground">Faça parte de uma rede de amantes de animais.</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <img 
                src={professionalCare} 
                alt="Cuidado profissional" 
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Cadastre-se como Anfitrião</CardTitle>
                <CardDescription>
                  Preencha o formulário abaixo para começar sua jornada como anfitrião Pet Nômade.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nome Completo</label>
                    <Input
                      name="nome"
                      value={formData.nome}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Telefone</label>
                    <Input
                      name="telefone"
                      value={formData.telefone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Endereço</label>
                    <Input
                      name="endereco"
                      value={formData.endereco}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Experiência com Pets</label>
                    <Textarea
                      name="experiencia"
                      value={formData.experiencia}
                      onChange={handleInputChange}
                      placeholder="Conte-nos sobre sua experiência cuidando de animais..."
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Preço por Diária (R$)</label>
                    <Input
                      type="number"
                      name="preco"
                      value={formData.preco}
                      onChange={handleInputChange}
                      placeholder="Ex: 50"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Descrição dos Serviços</label>
                    <Textarea
                      name="descricao"
                      value={formData.descricao}
                      onChange={handleInputChange}
                      placeholder="Descreva os serviços que você oferece..."
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Enviar Cadastro
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

// Página de Hospedagem
function HospedagemPage() {
  const [searchData, setSearchData] = useState({
    localizacao: '',
    dataInicio: '',
    dataFim: '',
    tipoPet: ''
  })

  const anfitrioes = [
    {
      id: 1,
      nome: "Carlos Mendes",
      localizacao: "São Paulo, SP",
      preco: 45,
      rating: 4.9,
      avaliacoes: 127,
      servicos: ["Medicação", "Passeios", "Enriquecimento"],
      foto: professionalCare,
      descricao: "Veterinário aposentado com 20 anos de experiência. Casa com quintal amplo."
    },
    {
      id: 2,
      nome: "Ana Rodrigues",
      localizacao: "Rio de Janeiro, RJ",
      preco: 55,
      rating: 4.8,
      avaliacoes: 89,
      servicos: ["Medicação", "Fisioterapia", "Banho"],
      foto: outdoorActivities,
      descricao: "Especialista em cuidados especiais. Ambiente tranquilo próximo ao parque."
    },
    {
      id: 3,
      nome: "Pedro Silva",
      localizacao: "Belo Horizonte, MG",
      preco: 40,
      rating: 4.7,
      avaliacoes: 156,
      servicos: ["Passeios", "Brincadeiras", "Socialização"],
      foto: petsPlaying,
      descricao: "Adestrador profissional. Foco em socialização e exercícios."
    }
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setSearchData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 pet-nomade-text-gradient">
            Encontre o Anfitrião Perfeito
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Busque por anfitriões qualificados na sua região e garanta o melhor cuidado para seu pet.
          </p>
        </div>

        {/* Filtros de Busca */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Localização</label>
                <Input
                  name="localizacao"
                  value={searchData.localizacao}
                  onChange={handleInputChange}
                  placeholder="Cidade, Estado"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Data de Início</label>
                <Input
                  type="date"
                  name="dataInicio"
                  value={searchData.dataInicio}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Data de Fim</label>
                <Input
                  type="date"
                  name="dataFim"
                  value={searchData.dataFim}
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex items-end">
                <Button className="w-full">
                  Buscar Anfitriões
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Anfitriões */}
        <div className="grid lg:grid-cols-2 gap-8">
          {anfitrioes.map((anfitriao) => (
            <motion.div
              key={anfitriao.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="pet-nomade-card-hover h-full">
                <div className="relative">
                  <img 
                    src={anfitriao.foto} 
                    alt={anfitriao.nome}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge className="absolute top-4 right-4 bg-white text-primary">
                    R$ {anfitriao.preco}/dia
                  </Badge>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl">{anfitriao.nome}</CardTitle>
                      <CardDescription className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{anfitriao.localizacao}</span>
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{anfitriao.rating}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {anfitriao.avaliacoes} avaliações
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{anfitriao.descricao}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Serviços Oferecidos:</h4>
                    <div className="flex flex-wrap gap-2">
                      {anfitriao.servicos.map((servico, index) => (
                        <Badge key={index} variant="secondary">
                          {servico}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button className="flex-1">
                      Ver Perfil
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Calendar className="h-4 w-4 mr-2" />
                      Reservar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Página de Cursos
function CursosPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 pet-nomade-text-gradient">
            Curso de Cuidados Especializados para Pets
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Aprenda técnicas profissionais de cuidado animal e torne-se um anfitrião qualificado.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <GraduationCap className="h-6 w-6 text-primary" />
                  <span>Conteúdo do Curso</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Módulos Inclusos:</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Primeiros socorros para pets</li>
                      <li>• Administração de medicamentos</li>
                      <li>• Técnicas de enriquecimento ambiental</li>
                      <li>• Planejamento de exercícios</li>
                      <li>• Comunicação com tutores</li>
                      <li>• Gestão de emergências</li>
                    </ul>
                  </div>

                  <div className="border-t pt-4">
                    <h3 className="font-semibold mb-2">Certificação:</h3>
                    <p className="text-muted-foreground">
                      Ao concluir o curso, você receberá um certificado de Cuidador Especializado Pet Nômade.
                    </p>
                  </div>

                  <div className="border-t pt-4">
                    <h3 className="font-semibold mb-2">Duração:</h3>
                    <p className="text-muted-foreground">
                      Aproximadamente 2 horas de conteúdo em vídeo + material complementar em PDF.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Vídeo do Curso */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Play className="h-6 w-6 text-primary" />
                  <span>Vídeo do Curso</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg p-8 text-center">
                  <Play className="h-16 w-16 text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">
                    Vídeo do curso será disponibilizado aqui
                  </p>
                  <Button>
                    <Play className="h-4 w-4 mr-2" />
                    Assistir Curso
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Material para Download */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Download className="h-6 w-6 text-primary" />
                  <span>Material Complementar</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg p-6 text-center">
                  <Download className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Manual do Cuidador Pet Nômade</h3>
                  <p className="text-muted-foreground mb-4">
                    Guia completo em PDF com todas as técnicas e procedimentos abordados no curso.
                  </p>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Baixar PDF (2.5 MB)
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Inscrição */}
            <Card>
              <CardHeader>
                <CardTitle>Inscreva-se no Curso</CardTitle>
                <CardDescription>
                  Comece sua jornada como cuidador especializado hoje mesmo.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">Gratuito</div>
                  <p className="text-muted-foreground mb-4">
                    Para futuros anfitriões Pet Nômade
                  </p>
                  <Button className="w-full" size="lg">
                    Começar Curso Agora
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

// Página de Contato
function ContatoPage() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: '',
    mensagem: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Mensagem enviada com sucesso! Responderemos em breve.')
  }

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 pet-nomade-text-gradient">
            Entre em Contato
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tem dúvidas ou sugestões? Estamos aqui para ajudar você e seu pet.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-semibold mb-6">Fale Conosco</h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Phone className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Telefone</h3>
                  <p className="text-muted-foreground">(11) 9999-9999</p>
                  <p className="text-sm text-muted-foreground">Segunda a Sexta, 8h às 18h</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Heart className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-muted-foreground">contato@petnomade.com.br</p>
                  <p className="text-sm text-muted-foreground">Resposta em até 24 horas</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold">Endereço</h3>
                  <p className="text-muted-foreground">
                    Rua dos Pets, 123<br />
                    São Paulo, SP - 01234-567
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Horários de Atendimento</h3>
              <div className="space-y-2 text-muted-foreground">
                <p><span className="font-medium">Segunda a Sexta:</span> 8h às 18h</p>
                <p><span className="font-medium">Sábado:</span> 9h às 14h</p>
                <p><span className="font-medium">Domingo:</span> Fechado</p>
              </div>
            </div>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Envie uma Mensagem</CardTitle>
                <CardDescription>
                  Preencha o formulário abaixo e entraremos em contato com você.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nome</label>
                    <Input
                      name="nome"
                      value={formData.nome}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Assunto</label>
                    <Input
                      name="assunto"
                      value={formData.assunto}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Mensagem</label>
                    <Textarea
                      name="mensagem"
                      value={formData.mensagem}
                      onChange={handleInputChange}
                      rows={5}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

// Componente Footer
function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <img src={logo} alt="Pet Nômade" className="h-12 w-auto mb-4 brightness-0 invert" />
            <p className="text-primary-foreground/80">
              Cuidado especializado e amor genuíno para seu pet, onde quer que você esteja.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><Link to="/hospedagem" className="hover:text-white">Hospedagem</Link></li>
              <li><Link to="/anfitrioes" className="hover:text-white">Seja Anfitrião</Link></li>
              <li><Link to="/cursos" className="hover:text-white">Cursos</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Empresa</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><Link to="/" className="hover:text-white">Sobre Nós</Link></li>
              <li><Link to="/contato" className="hover:text-white">Contato</Link></li>
              <li><a href="#" className="hover:text-white">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-white">Privacidade</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contato</h3>
            <div className="space-y-2 text-primary-foreground/80">
              <p>(11) 9999-9999</p>
              <p>contato@petnomade.com.br</p>
              <p>São Paulo, SP</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/80">
          <p>&copy; 2024 Pet Nômade. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

// Componente Principal da Aplicação
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/anfitrioes" element={<AnfitriaoPage />} />
          <Route path="/hospedagem" element={<HospedagemPage />} />
          <Route path="/cursos" element={<CursosPage />} />
          <Route path="/contato" element={<ContatoPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App

