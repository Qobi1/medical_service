'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ChevronRight, Phone, MapPin, Clock, Shield, Zap, TrendingUp, Mail, MessageCircle, Send, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export default function Home() {
  useScrollAnimation()
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Центр Выкупа Лекарств',
    description: 'Официальный выкуп и утилизация неиспользованных лекарственных препаратов по всей России',
    url: 'https://vykup-lekarstv.ru',
    telephone: '+79772640811',
    email: 'benisnikonov@mail.ru',
    areaServed: 'RU',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'RU',
      addressLocality: 'Москва',
      addressRegion: 'Московская область',
    },
    sameAs: ['https://t.me/skupkalekarst'],
    priceRange: '$$',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '10:00',
        closes: '16:00',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      telephone: '+79772640811',
      availableLanguage: ['ru'],
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Какие лекарства вы покупаете?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Мы покупаем все виды неиспользованных и просроченных лекарственных препаратов включая таблетки, инъекции, мази, сиропы и онкологические препараты.',
        },
      },
      {
        '@type': 'Question',
        name: 'Как быстро происходит расчет?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Оценка груза и расчет стоимости производится в течение нескольких часов после обращения.',
        },
      },
      {
        '@type': 'Question',
        name: 'Работаете ли вы по всей России?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Да, мы работаем по всей России с собственной логистической системой доставки.',
        },
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <Link href="#hero" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="rounded-lg bg-primary p-2">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">ЦВЛ</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              <Link href="#about" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">О центре</Link>
              <Link href="#services" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">Что мы покупаем</Link>
              <Link href="#how-it-works" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">Как это работает</Link>
              <Link href="#faq" className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">Вопросы</Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <a href="tel:+79772640811" className="hidden sm:block text-sm font-medium text-foreground hover:text-primary transition-colors cursor-pointer">
              +7 977-2640-811
            </a>
            <Link href="#contact" className="inline-block">
              <Button size="sm" className="bg-primary hover:bg-primary/90 cursor-pointer active:scale-95 transition-transform">
                Заказать вывоз
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary to-background py-12 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            {/* Hero Content */}
            <div className="flex flex-col justify-center">
              <div className="space-y-6">
                <div className="inline-flex items-center rounded-full bg-secondary px-4 py-2 w-fit animate-slide-in-left">
                  <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                  <span className="ml-3 text-sm font-medium text-foreground">Московский центр выкупа лекарств</span>
                </div>

                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-pretty animate-slide-in-left animate-delay-100">
                  Законный выкуп дорогостоящих лекарств в Москве
                </h1>

                <p className="text-lg text-foreground/80 leading-relaxed animate-slide-in-left animate-delay-200">
                  Помогаем вернуть часть потраченных средств на лекарства, оставшиеся после лечения, включая дорогостоящую онкологическую терапию. Быстро, безопасно, прозрачно и по закону.
                </p>

                <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 animate-slide-in-left animate-delay-300">
                  <Link href="#contact" className="inline-block">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground btn-hover cursor-pointer active:scale-95 transition-transform w-full sm:w-auto">
                      Начать прямо сейчас
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="#how-it-works" className="inline-block">
                    <Button size="lg" variant="outline" className="border-border hover:bg-secondary bg-transparent btn-hover cursor-pointer active:scale-95 transition-transform w-full sm:w-auto">
                      Узнать подробнее
                    </Button>
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div>
                    <p className="text-2xl font-bold text-primary">50K+</p>
                    <p className="text-sm text-foreground/70">Упаковок переработано</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">95%</p>
                    <p className="text-sm text-foreground/70">Клиентов удовлетворены</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">24/7</p>
                    <p className="text-sm text-foreground/70">Техподдержка</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative h-96 sm:h-[500px] lg:h-[600px] w-full animate-slide-in-right animate-delay-200 image-zoom">
              <Image
                src="/medicine-boxes.jpg"
                alt="Профессиональное хранилище лекарственных препаратов и упаковок"
                fill
                className="object-cover rounded-2xl shadow-2xl"
                priority
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Info Section */}
      <section id="about" className="py-16 sm:py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 scroll-animate animate-fade-in">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4 text-balance">
              О нашем центре
            </h2>
            <p className="text-lg text-foreground/70 max-w-4xl">
              Центр выкупа лекарств в Москве помогает людям законно, быстро и безопасно продать лекарства, оставшиеся после лечения, в том числе дорогостоящие онкологические препараты. Мы понимаем, насколько сложным может быть период лечения, и помогаем вернуть часть потраченных средств на препараты, которые больше не нужны.
            </p>
          </div>

          {/* Stats and Benefits Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-12">
            {[
              {
                stat: '10+',
                label: 'лет опыта',
                icon: '📊',
              },
              {
                stat: '50K+',
                label: 'довольных клиентов',
                icon: '👥',
              },
              {
                stat: '100%',
                label: 'конфиденциальность',
                icon: '🔒',
              },
              {
                stat: '24/7',
                label: 'служба поддержки',
                icon: '📞',
              },
            ].map((item, idx) => (
              <Card key={idx} className={`p-6 bg-background border border-border text-center scroll-animate animate-slide-in-up animate-delay-${idx * 100} hover-scale`}>
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="text-3xl font-bold text-primary mb-2">{item.stat}</div>
                <p className="text-sm text-foreground/70">{item.label}</p>
              </Card>
            ))}
          </div>

          {/* Mission and Values */}
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="space-y-6 scroll-animate animate-slide-in-left">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Наша миссия</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Помочь людям законно и безопасно продать неиспользованные дорогостоящие препараты, вернув часть потраченных средств. Мы работаем с особым вниманием к препаратам онкологии — таргетной терапии, иммунопрепаратам и химиотерапевтическим средствам, стоящим десятки и сотни тысяч рублей.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Shield, title: 'Полная безопасность', desc: 'Соответствие всем требованиям российского законодательства' },
                  { icon: TrendingUp, title: 'Справедливые цены', desc: 'Прозрачное ценообразование без скрытых комиссий' },
                  { icon: Zap, title: 'Быстрое обслуживание', desc: 'Оборот заказов не более 48 часов' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-lg bg-secondary/50 card-hover scroll-animate animate-slide-in-up animate-delay-100">
                    <div className="flex-shrink-0">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">{item.title}</h4>
                      <p className="text-xs text-foreground/70 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-96 sm:h-[450px] scroll-animate animate-slide-in-right image-zoom">
              <Image
                src="/pharmacists-working.jpg"
                alt="Профессиональная команда специалистов в лаборатории"
                fill
                className="object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Buy Section */}
      <section id="services" className="py-16 sm:py-24 lg:py-32 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center scroll-animate animate-fade-in">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4 text-balance">
              Что мы покупаем?
            </h2>
            <p className="text-lg text-foreground/70">
              Мы принимаем разнообразные категории лекарственных препаратов
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Таргетная терапия', desc: 'Инновационные препараты онкологической терапии, стоящие десятки тысяч рублей' },
              { title: 'Иммунопрепараты', desc: 'Современные иммуномодулирующие и противораковые препараты' },
              { title: 'Химиотерапевтические средства', desc: 'Цитостатики и сопутствующие лекарства для онкотерапии' },
              { title: 'Сопутствующие препараты', desc: 'Лекарства, применяемые при онкологическом лечении' },
              { title: 'Все медикаменты с действительным сроком', desc: 'Препараты в заводской, не вскрытой упаковке' },
              { title: 'Соблюдение условий хранения', desc: 'Принимаем только правильно хранившиеся лекарства' },
            ].map((item, idx) => (
              <Card key={idx} className={`p-6 bg-background border border-border hover:shadow-lg card-hover scroll-animate animate-slide-in-up animate-delay-${idx * 100}`}>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-foreground/70">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center scroll-animate animate-fade-in">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4 text-balance">
              Как это работает?
            </h2>
            <p className="text-lg text-foreground/70">
              Простой и прозрачный процесс в четыре шага
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-4">
            {[
              {
                num: '01',
                title: 'Оставьте заявку',
                desc: 'Свяжитесь с нами на сайте, по телефону или мессенджеру, расскажите о препаратах.',
              },
              {
                num: '02',
                title: 'Отправьте фото',
                desc: 'Пришлите фото упаковки, серии и срока годности для оценки.',
              },
              {
                num: '03',
                title: 'Получите предложение',
                desc: 'Наши специалисты оперативно оценят стоимость и предложат честную цену.',
              },
              {
                num: '04',
                title: 'Получите деньги сразу',
                desc: 'Приезжайте в офис или мы организуем передачу. Оплата на месте после проверки.',
              },
            ].map((step, idx) => (
              <div key={idx} className={`flex flex-col items-center text-center scroll-animate animate-slide-in-up animate-delay-${idx * 100}`}>
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 hover-scale">
                  <span className="text-2xl font-bold text-primary">{step.num}</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-foreground/70">{step.desc}</p>
                {idx < 3 && (
                  <div className="mt-4 hidden h-1 w-12 bg-gradient-to-r from-primary to-accent lg:block animate-pulse" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="benefits" className="py-16 sm:py-24 lg:py-32 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center scroll-animate animate-fade-in">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4 text-balance">
              Почему выбирают нас?
            </h2>
            <p className="text-lg text-foreground/70">
              6 причин, по которым мы лучший выбор
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                icon: '🎯',
                title: 'Узкая специализация',
                desc: 'Фокус на дорогостоящих препаратах, включая онкологические препараты с высокой стоимостью',
              },
              {
                icon: '💯',
                title: 'Честная рыночная оценка',
                desc: 'Никакого занижения цен, прозрачный расчет без скрытых комиссий',
              },
              {
                icon: '🔒',
                title: 'Конфиденциальность',
                desc: 'Тактичный подход к личным историям клиентов и полная защита данных',
              },
              {
                icon: '⚡',
                title: 'Быстрые выплаты',
                desc: 'Деньги сразу на месте после проверки препаратов. Никаких задержек.',
              },
              {
                icon: '✓',
                title: 'Работа по закону',
                desc: 'Соблюдаем все требования российского законодательства. Реальный офис в Москве.',
              },
              {
                icon: '🏠',
                title: 'Удобство для всех',
                desc: 'Онлайн-консультации, предварительная оценка через интернет, удобная доставка',
              },
            ].map((feature, idx) => (
              <Card key={idx} className={`p-6 bg-background card-hover scroll-animate animate-slide-in-up animate-delay-${idx * 100}`}>
                <div className="text-3xl mb-4 animate-float">{feature.icon}</div>
                <h3 className="font-semibold text-foreground mb-2 text-lg">{feature.title}</h3>
                <p className="text-foreground/70">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Oncology Products Section */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            {/* Content */}
            <div className="flex flex-col justify-center animate-slide-in-left">
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4 scroll-animate animate-fade-in animate-delay-100">
                    Продайте лекарство через интернет безопасно
                  </h2>
                  <p className="text-lg text-foreground/80 leading-relaxed mb-4">
                    Современные технологии позволяют продать лекарство без выхода из дома. Предварительная оценка, консультация и согласование цены проходят онлайн. Это особенно удобно для людей, которые ухаживают за близкими или не имеют времени на поиски покупателей.
                  </p>
                  <p className="text-lg text-foreground/80 leading-relaxed">
                    Мы сопровождаем клиента от первого сообщения до получения денег, обеспечивая безопасность и прозрачность на каждом этапе.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span className="text-foreground/80">Высокие цены за онкологические препараты</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span className="text-foreground/80">Специальные условия хранения и доставки</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span className="text-foreground/80">Быстрое рассмотрение и оплата</span>
                  </div>
                </div>

                <Link href="#contact" className="inline-block">
                  <Button size="lg" className="w-fit bg-primary hover:bg-primary/90 cursor-pointer active:scale-95 transition-transform">
                    Получить консультацию
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Image */}
            <div className="relative h-96 sm:h-[500px] w-full animate-slide-in-right image-zoom">
              <Image
                src="/oncology-medicine.jpg"
                alt="Безопасное хранилище онкологических препаратов с соблюдением всех стандартов"
                fill
                className="object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 sm:py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center scroll-animate animate-fade-in">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4 text-balance">
              Часто задаваемые вопросы
            </h2>
            <p className="text-lg text-foreground/70">
              Найдите ответы на популярные вопросы о нашем сервисе
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: 'Можно ли без чека?',
                answer: 'Да, в большинстве случаев мы принимаем препараты без чека. Однако наличие чека может увеличить сумму выплаты.'
              },
              {
                question: 'Вывоз в регионы?',
                answer: 'Да, работаем по всей России через проверенные службы доставки. Стоимость и условия вывоза обсуждаем индивидуально.'
              },
              {
                question: 'Оплата сразу?',
                answer: 'Да, оплата производится сразу после проверки препаратов на месте. Форма оплаты на ваш выбор: наличные, перевод на карту или безнал.'
              },
              {
                question: 'Если упаковка вскрыта?',
                answer: 'Вскрытые упаковки принимаем только в исключительных случаях и по сниженной цене. Требуется индивидуальная оценка.'
              },
              {
                question: 'Конфиденциальность?',
                answer: 'Мы гарантируем полную конфиденциальность. Все данные используются только для оформления сделки и удаляются после её завершения.'
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className={`scroll-animate animate-slide-in-up animate-delay-${idx * 100}`}
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                  className="w-full flex items-center justify-between px-6 py-4 bg-background border border-border rounded-lg hover:bg-secondary transition-colors card-hover"
                >
                  <h3 className="text-left font-semibold text-foreground">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`h-5 w-5 text-primary transition-transform duration-300 flex-shrink-0 ml-4 ${
                      openFAQ === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFAQ === idx && (
                  <div className="px-6 py-4 bg-secondary border border-t-0 border-border rounded-b-lg scroll-animate animate-fade-in">
                    <p className="text-foreground/80 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-primary/5 border border-primary/20 rounded-lg text-center scroll-animate animate-slide-in-up">
            <p className="text-foreground/80 mb-4">
              Не нашли ответ на свой вопрос?
            </p>
            <Link href="#contact" className="inline-block">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer active:scale-95 transition-transform">
                Свяжитесь с нами
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-24 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <div className="flex flex-col justify-center scroll-animate animate-slide-in-left">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-8 text-balance scroll-animate animate-fade-in animate-delay-100">
                Свяжитесь с нами
              </h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Телефон</h3>
                    <a href="tel:+79772640811" className="text-primary hover:text-primary/80 transition-colors">
                      +7 977-2640-811
                    </a>
                    <p className="text-sm text-foreground/70 mt-2">WhatsApp / Telegram: <a href="https://wa.me/79772640811" className="text-primary hover:text-primary/80 transition-colors">+7 977-2640-811</a></p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Местоположение</h3>
                    <p className="text-foreground/80">
                      Москва, Россия<br />
                      <span className="text-sm text-foreground/70">Работаем по всей России</span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Связь с нами</h3>
                    <div className="flex gap-3 flex-wrap">
                      <a 
                        href="https://t.me/skupkalekarst" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors btn-hover cursor-pointer"
                        title="Telegram"
                      >
                        <Send className="h-5 w-5" />
                        <span className="text-sm font-medium">Telegram</span>
                      </a>
                      <a 
                        href="https://wa.me/79772640811" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors btn-hover cursor-pointer"
                        title="WhatsApp"
                      >
                        <MessageCircle className="h-5 w-5" />
                        <span className="text-sm font-medium">WhatsApp</span>
                      </a>
                      <a 
                        href="mailto:benisnikonov@mail.ru" 
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors btn-hover cursor-pointer"
                        title="Email"
                      >
                        <Mail className="h-5 w-5" />
                        <span className="text-sm font-medium">Email</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="flex flex-col justify-center scroll-animate animate-slide-in-right">
              <Card className="p-8 bg-background card-hover">
                <h3 className="text-2xl font-bold text-foreground mb-6 scroll-animate animate-fade-in animate-delay-100">Оставить заявку</h3>
                <form 
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault()
                    const checkbox = (e.currentTarget.querySelector('input[type="checkbox"]') as HTMLInputElement)
                    if (checkbox && checkbox.checked) {
                      window.open('https://t.me/skupkalekarst', '_blank')
                    } else if (checkbox) {
                      alert('Пожалуйста, согласитесь с обработкой персональных данных')
                    }
                  }}
                >
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Ваше имя
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Иван Петров"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Телефон
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+7 (999) 123-45-67"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Город
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Москва"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Сообщение
                    </label>
                    <textarea
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      rows={4}
                      placeholder="Опишите ваш груз"
                      required
                    ></textarea>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                    <input
                      type="checkbox"
                      id="privacy"
                      className="mt-1 w-4 h-4 rounded border border-border cursor-pointer accent-primary"
                      required
                    />
                    <label htmlFor="privacy" className="text-sm text-foreground/80 cursor-pointer leading-relaxed">
                      Я согласен с обработкой персональных данных и политикой конфиденциальности
                    </label>
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer active:scale-95 transition-transform"
                  >
                    Отправить заявку
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-gradient-to-b from-background to-foreground/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid gap-12 md:grid-cols-4 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="rounded-lg bg-primary p-2">
                  <Shield className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="font-bold text-lg text-foreground">ЦВЛ</span>
              </div>
              <p className="text-sm text-foreground/70 mb-6">Центр Выкупа Лекарств — лидер в безопасной утилизации препаратов по России</p>
              <div className="flex gap-3">
                <a 
                  href="https://t.me/skupkalekarst" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-pointer hover:scale-110" 
                  title="Telegram"
                >
                  <Send className="h-5 w-5" />
                </a>
                <a 
                  href="https://wa.me/79772640811" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-pointer hover:scale-110" 
                  title="WhatsApp"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
                <a 
                  href="mailto:benisnikonov@mail.ru" 
                  className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-pointer hover:scale-110" 
                  title="Email"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-foreground mb-5 text-base">Услуги</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="#services" className="text-foreground/70 hover:text-primary transition-colors cursor-pointer">Выкуп лекарств</Link></li>
                <li><Link href="#services" className="text-foreground/70 hover:text-primary transition-colors cursor-pointer">Утилизация препаратов</Link></li>
                <li><Link href="#contact" className="text-foreground/70 hover:text-primary transition-colors cursor-pointer">Консультация</Link></li>
                <li><Link href="#services" className="text-foreground/70 hover:text-primary transition-colors cursor-pointer">Доставка по России</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-foreground mb-5 text-base">Компания</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="#about" className="text-foreground/70 hover:text-primary transition-colors cursor-pointer">О центре</Link></li>
                <li><Link href="#contact" className="text-foreground/70 hover:text-primary transition-colors cursor-pointer">Контакты</Link></li>
                <li><Link href="#faq" className="text-foreground/70 hover:text-primary transition-colors cursor-pointer">Часто задаваемые вопросы</Link></li>
                <li><Link href="#benefits" className="text-foreground/70 hover:text-primary transition-colors cursor-pointer">Преимущества</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold text-foreground mb-5 text-base">Правовая информация</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="#" className="text-foreground/70 hover:text-primary transition-colors cursor-pointer">Политика конфиденциальности</Link></li>
                <li><Link href="#" className="text-foreground/70 hover:text-primary transition-colors cursor-pointer">Условия использования</Link></li>
                <li><Link href="#" className="text-foreground/70 hover:text-primary transition-colors cursor-pointer">Лицензии и сертификаты</Link></li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border pt-8 mb-6">
            <div className="grid gap-6 sm:grid-cols-2 mb-8">
              <div>
                <p className="text-xs font-semibold text-foreground/70 mb-2">СЛУЖБА ПОДДЕРЖКИ</p>
                <div className="space-y-2">
                  <a href="tel:+79772640811" className="block text-sm font-medium text-foreground hover:text-primary transition-colors cursor-pointer">+7 977-2640-811</a>
                  <a href="mailto:benisnikonov@mail.ru" className="block text-sm text-foreground/70 hover:text-primary transition-colors cursor-pointer">benisnikonov@mail.ru</a>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground/70 mb-2">МЕСТОПОЛОЖЕНИЕ</p>
                <p className="text-sm text-foreground/70">Москва, Россия<br />Работаем по всей России</p>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-xs text-foreground/60">
              © 2024 Центр Выкупа Лекарств. Все права защищены.
            </p>
            <p className="text-xs text-foreground/60">
              Работаем под лицензией. Соблюдаем все требования российского законодательства.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
