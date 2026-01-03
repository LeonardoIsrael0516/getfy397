import { Check, Zap, CreditCard, QrCode, Receipt, ShoppingCart, Users, LayoutDashboard, Globe, Copy, Link2, Webhook, TrendingUp, Shield, Code, Play, BookOpen, HelpCircle, ChevronDown, Clock, DollarSign, Sparkles, ArrowRight, Star, Gift, Bell, Mail, Package, RefreshCw, UserCog, Smartphone, Infinity, Palette, Settings, Cloud, ArrowUp, BarChart3, FileCode } from "lucide-react";
import logo from "@/assets/logo.png";
import dashboardPreview from "@/assets/dashboard-preview.png";
import membersArea from "@/assets/members-area.png";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Index = () => {
  const features = [
    "Checkout de alta conversão",
    "Aplicativo PWA com notificações",
    "Múltiplas integrações e muito +",
  ];

  const paymentMethods = [
    {
      icon: QrCode,
      title: "PIX",
      rate: "0%",
      description: "Recebimento instantâneo D+0",
      highlight: "Taxa Zero",
    },
    {
      icon: CreditCard,
      title: "Cartão de Crédito",
      rate: "Suas taxas",
      description: "Parcelamento em até 12x",
      highlight: "Você define",
    },
    {
      icon: Receipt,
      title: "Boleto",
      rate: "Suas taxas",
      description: "Compensação em até 3 dias",
      highlight: "Sem intermediários",
    },
  ];

  const pwaFeatures = [
    "Notificações push em tempo real",
    "Novo PIX gerado",
    "Pedido aprovado",
    "Disparos automáticos",
    "Instalação como app nativo",
  ];

  const platformFeatures = [
    { icon: ShoppingCart, title: "Editor de Checkout", description: "Personalize cada detalhe do seu checkout para maximizar conversões", highlight: true },
    { icon: RefreshCw, title: "Recuperação de Carrinho", description: "Recupere vendas perdidas com emails automáticos e estratégias inteligentes", highlight: true },
    { icon: Palette, title: "Personalização Total da Marca", description: "Personalize cores, logos e identidade visual direto pelo painel admin, sem programar", highlight: true },
    { icon: Mail, title: "Email Marketing", description: "Sistema completo de email marketing integrado à plataforma" },
    { icon: UserCog, title: "Gerencie Infoprodutores", description: "Gerencie múltiplos infoprodutores e seus produtos. Com Modo SaaS, cobre mensalidade deles de forma opcional", highlight: true },
    { icon: Cloud, title: "Modo SaaS", description: "Transforme sua plataforma em SaaS. Cobre mensalidade dos infoprodutores de forma opcional e gerencie tudo centralizadamente" },
    { icon: Users, title: "Gestor de Alunos", description: "Controle completo de alunos, progresso e acesso ao conteúdo" },
    { icon: Package, title: "Produto Físico e Infoproduto", description: "Venda produtos físicos e digitais na mesma plataforma" },
    { icon: TrendingUp, title: "Order Bump", description: "Aumente o ticket médio com ofertas irresistíveis no checkout" },
    { icon: Zap, title: "Upsell Inteligente", description: "Ofereça produtos complementares após a compra" },
    { icon: LayoutDashboard, title: "Dashboard Completo", description: "Métricas e relatórios em tempo real" },
    { icon: Globe, title: "Multi-domínios", description: "Use em quantos domínios quiser, sem limites" },
    { icon: Copy, title: "Clonagem de Páginas", description: "Clone qualquer página de vendas em segundos" },
    { icon: Shield, title: "Antifraude Integrado", description: "Proteção contra chargebacks e fraudes" },
  ];

  const integrationsRow1 = [
    { name: "Webhook", icon: Webhook },
    { name: "UTMfy", icon: Link2 },
    { name: "Mercado Pago", icon: CreditCard },
    { name: "PushinPay", icon: Zap },
    { name: "Efí", icon: CreditCard },
    { name: "Hypecash", icon: Zap },
    { name: "Webhook", icon: Webhook },
    { name: "UTMfy", icon: Link2 },
    { name: "Mercado Pago", icon: CreditCard },
    { name: "PushinPay", icon: Zap },
    { name: "Efí", icon: CreditCard },
    { name: "Hypecash", icon: Zap },
  ];

  const integrationsRow2 = [
    { name: "Hypecash", icon: Zap },
    { name: "Efí", icon: CreditCard },
    { name: "PushinPay", icon: Zap },
    { name: "Webhook", icon: Webhook },
    { name: "Mercado Pago", icon: CreditCard },
    { name: "UTMfy", icon: Link2 },
    { name: "Hypecash", icon: Zap },
    { name: "Efí", icon: CreditCard },
    { name: "PushinPay", icon: Zap },
    { name: "Webhook", icon: Webhook },
    { name: "Mercado Pago", icon: CreditCard },
    { name: "UTMfy", icon: Link2 },
  ];

  const faqs = [
    {
      question: "O código fonte é realmente meu?",
      answer: "Sim! Você recebe 100% do código fonte e pode modificar, personalizar e usar como quiser. É vitalício e sem royalties.",
    },
    {
      question: "Posso instalar em quantos domínios quiser?",
      answer: "Absolutamente! Não há limite de instalações. Use em quantos projetos e domínios precisar.",
    },
    {
      question: "Quais tecnologias são utilizadas?",
      answer: "A plataforma é construída com PHP, JavaScript e MySQL - tecnologias estáveis e amplamente suportadas.",
    },
    {
      question: "O treinamento está incluso?",
      answer: "Sim! Você recebe treinamento completo de instalação, configuração de integrações e uso da plataforma.",
    },
    {
      question: "Como funciona o suporte?",
      answer: "Oferecemos suporte via comunidade e documentação completa para ajudar em qualquer dúvida.",
    },
    {
      question: "Quais gateways de pagamento têm integração?",
      answer: "A plataforma possui integração com Efí, Hypecash, PushinPay e Mercado Pago. A integração com Asaas está em breve. Estamos sempre adicionando novas integrações de gateways de pagamento para oferecer mais opções aos nossos clientes.",
    },
  ];

  const benefits = [
    { icon: DollarSign, text: "Taxas quase zero" },
    { icon: Clock, text: "Recebimento D+0" },
    { icon: Shield, text: "100% seu, sem intermediários" },
    { icon: Sparkles, text: "Checkout que mais converte" },
    { icon: Infinity, text: "Atualizações vitalícias" },
  ];

  return (
    <main className="min-h-screen overflow-hidden">
      {/* Floating Glow Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] animate-pulse-glow animation-delay-200" />
      </div>

      {/* Hero Section */}
      <section className="relative px-5 sm:px-6 lg:px-8 pt-8 pb-0">
        <div className="container mx-auto max-w-7xl">
          {/* Logo */}
          <div className="flex justify-center mb-10 sm:mb-16 animate-fade-up">
            <img src={logo} alt="Getfy" className="h-8 sm:h-10 md:h-12" />
          </div>

          {/* Hero Content */}
          <div className="text-center max-w-4xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary mb-6 animate-fade-up">
                <ArrowUp className="w-4 h-4" />
                <span className="font-semibold text-sm sm:text-base">Versão 2.0</span>
              </div>
            <h1 className="section-title mb-6 animate-fade-up">
              Seja dono da sua própria{" "}
              <span className="gradient-text">plataforma de vendas</span>
            </h1>
            <p className="section-subtitle mx-auto mb-8 animate-fade-up animation-delay-200">
              O checkout inteligente que mais converte. Receba direto na sua conta, sem intermediários.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 max-w-2xl md:max-w-4xl mx-auto mb-10 animate-fade-up animation-delay-400">
              {features.map((feature, index) => (
                <div key={index} className="feature-check text-sm sm:text-base justify-center sm:justify-start">
                  {feature}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-12 sm:mb-16 animate-fade-up animation-delay-600">
              <a href="https://getfy.online/checkout?p=0d728845c87a8c3a7c8ca22b07017dbe" className="btn-primary text-base sm:text-lg flex items-center justify-center gap-2">
                Quero minha plataforma
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#features" className="btn-secondary text-base sm:text-lg">
                Ver funcionalidades
              </a>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative animate-fade-up animation-delay-600">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
            <div className="relative rounded-t-2xl overflow-hidden border border-border/50 shadow-glow-lg">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
              <img 
                src={dashboardPreview} 
                alt="Dashboard Getfy" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Payment Rates Section */}
      <section className="relative px-5 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="section-title mb-4">
              Maximize Seus Lucros com{" "}
              <span className="gradient-text">Suas Próprias Taxas</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Dinheiro cai direto na sua conta. Sem intermediários, sem surpresas.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {paymentMethods.map((method, index) => (
              <div 
                key={index} 
                className="glass-card-hover p-4 sm:p-8 flex sm:flex-col items-center sm:items-center gap-4 sm:gap-0 text-left sm:text-center group"
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 sm:mx-auto sm:mb-6 group-hover:bg-primary/20 transition-colors">
                  <method.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                </div>
                <div className="flex-1 sm:flex-none min-w-0">
                  <span className="inline-block px-2 sm:px-3 py-1 rounded-full bg-primary/20 text-primary text-xs sm:text-sm font-medium mb-2 sm:mb-4">
                    {method.highlight}
                  </span>
                  <h3 className="text-lg sm:text-2xl font-bold mb-1 sm:mb-2">{method.title}</h3>
                  <p className="text-2xl sm:text-4xl font-bold gradient-text mb-1 sm:mb-2">{method.rate}</p>
                  <p className="text-sm sm:text-base text-muted-foreground">{method.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PWA Section */}
      <section className="relative px-5 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-4 sm:mb-6">
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-primary/20 text-primary">
                  <Smartphone className="w-4 h-4" />
                  <span className="font-semibold text-sm sm:text-base">Nova Funcionalidade v2</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-muted/50 text-muted-foreground border border-border">
                  <span className="font-medium text-xs sm:text-sm">Opcional</span>
                </div>
              </div>
              <h2 className="section-title mb-4 sm:mb-6">
                Aplicativo PWA com{" "}
                <span className="gradient-text">Notificações Push</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8">
                Transforme sua plataforma em um aplicativo nativo. Seus clientes recebem notificações em tempo real sobre pedidos, pagamentos e muito mais.
              </p>
              <ul className="space-y-3 sm:space-y-4 inline-flex flex-col items-start">
                {pwaFeatures.map((item, index) => (
                  <li key={index} className="feature-check text-base sm:text-lg">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl" />
              <div className="relative glass-card p-8 sm:p-12 overflow-hidden rounded-2xl">
                <div className="flex flex-col items-center justify-center space-y-6">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <Smartphone className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
                  </div>
                  <div className="space-y-4 w-full">
                    <div className="glass-card-hover p-4 flex items-center gap-3">
                      <Bell className="w-5 h-5 text-primary" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm">Novo PIX gerado</p>
                        <p className="text-xs text-muted-foreground">R$ 99,00 - Cliente: João Silva</p>
                      </div>
                    </div>
                    <div className="glass-card-hover p-4 flex items-center gap-3">
                      <Bell className="w-5 h-5 text-primary" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm">Pedido aprovado</p>
                        <p className="text-xs text-muted-foreground">Pedido #1234 foi confirmado</p>
                      </div>
                    </div>
                    <div className="glass-card-hover p-4 flex items-center gap-3">
                      <Bell className="w-5 h-5 text-primary" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm">Disparo automático</p>
                        <p className="text-xs text-muted-foreground">Email enviado para cliente</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative px-5 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="section-title mb-4">
              Tudo o que você precisa para lucrar como{" "}
              <span className="gradient-text">dono do seu próprio gateway</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Recursos profissionais que as maiores plataformas do mercado usam.
            </p>
          </div>

          {/* Highlighted Features - Editor de Checkout, Recuperação de Carrinho, Personalização e Gerencie Infoprodutores */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {platformFeatures.filter(f => f.highlight).map((feature, index) => (
              <div 
                key={index} 
                className="glass-card-hover p-6 sm:p-8 group border-primary/30"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-base text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Other Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {platformFeatures.filter(f => !f.highlight).map((feature, index) => (
              <div 
                key={index} 
                className="glass-card-hover p-6 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="relative px-0 py-16 sm:py-24 overflow-hidden">
        <div className="container mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="section-title mb-4">
              <span className="gradient-text">Integrações</span> Poderosas
            </h2>
            <p className="section-subtitle mx-auto">
              Conecte com as ferramentas que você já usa.
            </p>
          </div>

          {/* Infinite Scroll - Two Rows */}
          <div className="relative space-y-6">
            {/* Row 1 - Moving Right */}
            <div className="relative flex gap-3 sm:gap-6 overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />
              <div className="flex gap-3 sm:gap-6 animate-scroll">
                {[...integrationsRow1, ...integrationsRow1].map((integration, index) => (
                  <div 
                    key={index} 
                    className="glass-card-hover flex-shrink-0 py-2 px-3 sm:py-4 sm:px-6 flex items-center gap-2 sm:gap-4"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <integration.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    </div>
                    <span className="font-semibold text-sm sm:text-base whitespace-nowrap">{integration.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 - Moving Left (reversed) */}
            <div className="relative flex gap-3 sm:gap-6 overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />
              <div className="flex gap-3 sm:gap-6 animate-scroll-reverse">
                {[...integrationsRow2, ...integrationsRow2].map((integration, index) => (
                  <div 
                    key={index} 
                    className="glass-card-hover flex-shrink-0 py-2 px-3 sm:py-4 sm:px-6 flex items-center gap-2 sm:gap-4"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <integration.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    </div>
                    <span className="font-semibold text-sm sm:text-base whitespace-nowrap">{integration.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marketing Integrations Section */}
      <section className="relative px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="container mx-auto max-w-5xl">
          <div className="glass-card p-6 sm:p-8 md:p-10 relative overflow-hidden border-primary/20">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
            <div className="relative z-10">
              <div className="text-center mb-6 sm:mb-8">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3">
                  Integrações de <span className="gradient-text">Marketing e Conversão</span>
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Conecte com as principais ferramentas de rastreamento e otimização
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                <div className="glass-card-hover p-3 sm:p-6 group border-primary/10">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-primary/20 transition-colors mx-auto sm:mx-0">
                    <Link2 className="w-5 h-5 sm:w-7 sm:h-7 text-primary" />
                  </div>
                  <h4 className="font-semibold text-sm sm:text-lg mb-1 sm:mb-2 text-center sm:text-left">UTMfy</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
                    Rastreamento completo de UTMs e origem de tráfego
                  </p>
                </div>

                <div className="glass-card-hover p-3 sm:p-6 group border-primary/10">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-primary/20 transition-colors mx-auto sm:mx-0">
                    <BarChart3 className="w-5 h-5 sm:w-7 sm:h-7 text-primary" />
                  </div>
                  <h4 className="font-semibold text-sm sm:text-lg mb-1 sm:mb-2 text-center sm:text-left">Meta Ads Pixel</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
                    Pixel de conversão do Meta Ads integrado automaticamente
                  </p>
                </div>

                <div className="glass-card-hover p-3 sm:p-6 group border-primary/10">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-primary/20 transition-colors mx-auto sm:mx-0">
                    <TrendingUp className="w-5 h-5 sm:w-7 sm:h-7 text-primary" />
                  </div>
                  <h4 className="font-semibold text-sm sm:text-lg mb-1 sm:mb-2 text-center sm:text-left">Google Ads</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
                    Rastreamento de conversões do Google Ads nativo
                  </p>
                </div>

                <div className="glass-card-hover p-3 sm:p-6 group border-primary/10">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-primary/20 transition-colors mx-auto sm:mx-0">
                    <FileCode className="w-5 h-5 sm:w-7 sm:h-7 text-primary" />
                  </div>
                  <h4 className="font-semibold text-sm sm:text-lg mb-1 sm:mb-2 text-center sm:text-left">Script Personalizado</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
                    Adicione scripts personalizados para rastreamento e automações customizadas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Members Area Section */}
      <section className="relative px-5 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-center lg:text-left">
              <h2 className="section-title mb-4 sm:mb-6">
                Área de Membros{" "}
                <span className="gradient-text">Estilo Netflix</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8">
                Entregue conteúdo de forma profissional com uma área de membros moderna, responsiva e com experiência premium para seus alunos.
              </p>
              <ul className="space-y-3 sm:space-y-4 inline-flex flex-col items-start">
                {["Player de vídeo HD", "Organização por módulos", "Progresso automático", "Design responsivo", "Gestor de Alunos completo"].map((item, index) => (
                  <li key={index} className="feature-check text-base sm:text-lg">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl" />
              <div className="relative glass-card overflow-hidden rounded-2xl">
                <img 
                  src={membersArea} 
                  alt="Área de Membros" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Source Code Section */}
      <section className="relative px-5 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="glass-card p-6 sm:p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
            <div className="relative z-10">
              <div className="w-12 sm:w-20 h-12 sm:h-20 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-6 sm:mb-8">
                <Code className="w-6 sm:w-10 h-6 sm:h-10 text-primary" />
              </div>
              <h2 className="section-title mb-4 sm:mb-6">
                Código Fonte{" "}
                <span className="gradient-text">100% Seu</span>
              </h2>
              <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 sm:mb-6">
                Você recebe o código fonte completo. Modifique, personalize e escale sem limites. 
                É vitalício e pode instalar em quantos domínios quiser.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-primary/10 border border-primary/30">
                  <Infinity className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  <span className="text-primary font-semibold text-sm sm:text-base">Atualizações Vitalícias</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-primary/10 border border-primary/30">
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  <span className="text-primary font-semibold text-sm sm:text-base">Treinamento Completo Incluso</span>
                </div>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto mb-6 sm:mb-8">
                Junto com o código fonte você recebe treinamento completo de instalação, configuração e uso da plataforma.
              </p>
              <div className="glass-card p-4 sm:p-6 mb-6 sm:mb-8 max-w-3xl mx-auto">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-semibold text-base sm:text-lg mb-2">Totalmente Personalizável com Sua Marca</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Personalize cores, logos, textos e toda identidade visual diretamente pelo painel admin. 
                      <span className="text-primary font-medium"> Sem precisar programar ou contratar desenvolvedor.</span> 
                      Configure tudo de forma visual e intuitiva.
                    </p>
                  </div>
                </div>
              </div>
              <div className="inline-flex flex-col sm:flex-row items-center gap-1 sm:gap-2 mb-6 sm:mb-8 px-3 sm:px-6 py-2 sm:py-3 rounded-full bg-primary/10 border border-primary/30">
                <span className="text-primary font-semibold text-sm sm:text-base">100% White Label</span>
                <span className="text-muted-foreground text-xs sm:text-base text-center sm:text-left">— Personalize totalmente com a sua marca pelo painel admin</span>
              </div>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                <div className="glass-card px-4 sm:px-6 py-2 sm:py-3 flex items-center gap-2">
                  <span className="text-primary font-mono text-sm sm:text-base">PHP</span>
                </div>
                <div className="glass-card px-4 sm:px-6 py-2 sm:py-3 flex items-center gap-2">
                  <span className="text-primary font-mono text-sm sm:text-base">JavaScript</span>
                </div>
                <div className="glass-card px-4 sm:px-6 py-2 sm:py-3 flex items-center gap-2">
                  <span className="text-primary font-mono text-sm sm:text-base">MySQL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section className="relative px-5 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  { icon: Play, title: "Instalação", desc: "Passo a passo completo" },
                  { icon: Link2, title: "Integrações", desc: "Configure tudo facilmente" },
                  { icon: LayoutDashboard, title: "Plataforma", desc: "Domine todas as funções" },
                  { icon: BookOpen, title: "Documentação", desc: "Guia completo incluso" },
                ].map((item, index) => (
                  <div key={index} className="glass-card-hover p-4 sm:p-6">
                    <item.icon className="w-6 sm:w-8 h-6 sm:h-8 text-primary mb-2 sm:mb-3" />
                    <h4 className="font-semibold mb-1 text-sm sm:text-base">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 text-center lg:text-left">
              <h2 className="section-title mb-4 sm:mb-6">
                Treinamento{" "}
                <span className="gradient-text">Completo Incluso</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                Não importa seu nível técnico. Nosso treinamento em vídeo ensina desde a instalação até a configuração avançada de todas as integrações.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Banner */}
      <section className="relative px-5 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="container mx-auto max-w-7xl">
          <div className="glass-card p-5 sm:p-8 border-primary/30">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center justify-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium text-sm sm:text-base">{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative px-5 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="section-title mb-4">
              Perguntas{" "}
              <span className="gradient-text">Frequentes</span>
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="glass-card px-4 sm:px-6 border-none"
              >
                <AccordionTrigger className="text-left hover:no-underline py-4 sm:py-6">
                  <span className="font-semibold text-sm sm:text-base">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 sm:pb-6 text-sm sm:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative px-3 sm:px-5 lg:px-8 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl">
          <div className="glass-card p-4 sm:p-8 md:p-12 text-center relative overflow-hidden border-primary/30">
            {/* Glow Effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] sm:w-[400px] h-[150px] sm:h-[200px] bg-primary/20 rounded-full blur-[80px] sm:blur-[100px]" />
            
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8">
                Tudo isso por um valor{" "}
                <span className="gradient-text">que cabe no seu bolso</span>
              </h2>

              {/* Price */}
              <div className="mb-6 sm:mb-8">
                <div className="flex items-center justify-center">
                  <div className="flex items-baseline">
                    <span className="text-5xl sm:text-6xl md:text-7xl font-bold gradient-text">R$ 397</span>
                    <span className="text-lg sm:text-xl text-muted-foreground">,00</span>
                  </div>
                </div>
              </div>

              {/* Payment Info Highlight */}
              <div className="glass-card p-4 sm:p-6 mb-6 sm:mb-8 max-w-2xl mx-auto border-primary/20">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-sm sm:text-base">Pagamento Único</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">Pague apenas uma vez e receba tudo</p>
                    </div>
                  </div>
                  <div className="hidden sm:block w-px h-12 bg-border/50" />
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Gift className="w-4 h-4 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-sm sm:text-base">Acesso Completo</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">Todas as funcionalidades inclusas</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* What's included */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto mb-8 sm:mb-10 text-left">
                {[
                  "Código fonte completo",
                  "Área de membros Netflix",
                  "Checkout de alta conversão",
                  "Modo SaaS com gestão de infoprodutores",
                  "Personalização total pelo painel admin",
                  "Treinamento completo incluso",
                  "Instalação ilimitada",
                  "Atualizações vitalícias",
                  "Suporte via comunidade",
                  "Licença vitalícia",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 sm:w-6 h-5 sm:h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 sm:w-4 h-3 sm:h-4 text-primary" />
                    </div>
                    <span className="text-sm sm:text-base">{item}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <a 
                href="https://getfy.online/checkout?p=0d728845c87a8c3a7c8ca22b07017dbe" 
                className="btn-primary inline-flex items-center gap-2 text-base sm:text-xl px-8 sm:px-12 py-4 sm:py-5"
              >
                <Gift className="w-5 sm:w-6 h-5 sm:h-6" />
                <span>Garantir minha plataforma agora</span>
              </a>

              <p className="text-sm sm:text-base text-foreground/90 font-medium mt-4 sm:mt-6">
                <span className="text-primary">Pagamento único</span>
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2">
                Sem mensalidades. Sem taxas escondidas. Sem renovação. Você paga uma única vez e tem acesso completo e vitalício.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative px-5 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="section-title mb-4 sm:mb-6">
            Pare de pagar taxas absurdas.{" "}
            <span className="gradient-text">Seja o dono.</span>
          </h2>
          <p className="text-base sm:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto">
            Enquanto outros perdem até 10% em taxas, você vai receber direto na sua conta. 
            D+0 no PIX e cartão. É hora de lucrar de verdade.
          </p>
          <a href="https://getfy.online/checkout?p=0d728845c87a8c3a7c8ca22b07017dbe" className="btn-primary inline-flex items-center gap-2 text-base sm:text-lg">
            Começar agora
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-5 sm:px-6 lg:px-8 py-8 sm:py-12 border-t border-border/50">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-4 text-center">
            <img src={logo} alt="Getfy" className="h-7 sm:h-8" />
            <p className="text-xs sm:text-sm text-muted-foreground">
              © 2026 Getfy. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Index;
