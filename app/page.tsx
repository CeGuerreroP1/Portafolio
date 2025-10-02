'use client'

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LogoLoop, { LogoItem } from '../components/logo';
import Link from 'next/link';
import {
  Code,
  ShieldMinus,
  ListStart,
  Palette,
  Calendar,
  Link2,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  Star,
  Zap,
  Users,
  Award
} from 'lucide-react';

const logos: LogoItem[] = [
  { node: <ShieldMinus className="w-12 h-12 text-cyan-400" /> },
  { node: <ListStart className="w-12 h-12 text-white" /> },
  { node: <span className="text-white font-bold text-xl">Custom</span> },
];

const ThxGinPortfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const y2 = useTransform(scrollY, [0, 300], [0, 100]);

  // Navegación suave
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  // Servicios data
  const services = [
    {
      icon: <Code className="w-24 h-24" />,
      title: "Landing Pages",
      description: "Páginas de conversión optimizadas que convierten visitantes en clientes",
      features: ["Diseño responsive", "Carga ultra rápida", "SEO optimizado", "Analytics incluido"],
      price: "Desde $100"
    },
    {
      icon: <Link2 className="w-24 h-24" />,
      title: "Enlaces Sociales",
      description: "Tu propio Linktree personalizado con diseño único y profesional",
      features: ["Diseño personalizado", "Sin límite de enlaces", "Analytics avanzados", "QR code incluido"],
      price: "Desde $5"
    },
    {
      icon: <Calendar className="w-24 h-24" />,
      title: "Sistema de Reservas",
      description: "Plataforma completa para agendar citas con tus clientes",
      features: ["Calendario integrado", "Notificaciones automáticas", "Panel de administración", "Sincronización"],
      price: "Cotizacion"
    }
  ];

  // Proyectos portfolio
  const projects = [
    {
      title: "RestaurantePro Landing",
      category: "Landing Page",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
      description: "Landing page para restaurante con reservas online",
      route: "/role.tsx"
    },
    {
      title: "FitnessCoach Links",
      category: "Enlaces Sociales",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      description: "Hub de enlaces personalizados para entrenador personal",
      route: "role.tsx"
    },
    {
      title: "TechStartup Landing",
      category: "Landing Page",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      description: "Landing page moderna para startup tecnológica",
      route: "role.tsx"
    },
    {
      title: "Blog Personal",
      category: "Blog",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      description: "Blog personal",
      route: "role.tsx"
    },
    {
      title: "Whater Forecast",
      category: "Whater Forecast",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      description: "Whater Forecast",
      route: "role.tsx"
    },
    {
      title: "Quiz",
      category: "Quiz App",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      description: "Encuestas de analizis",
      route: "role.tsx"
    },
    {
      title: "Student Management System",
      category: "Management System",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      description: "Panel de estudio",
      route: "role.tsx"
    },
    {
      title: "Online Code Editor",
      category: "Online code",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      description: "Editor de codigo en linea",
      route: "role.tsx"
    }
  ];

  return (

    <div className="bg-withe text-white min-h-screen overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full z-50 bg-black/10 backdrop-blur-md border-b border-purple-500/20"
      >
        <div className="max-w-10xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent"
            >
              ThxGin
            </motion.div>

            <div className="hidden md:flex space-x-8">
              {['Inicio', 'Servicios', 'Portfolio', 'Contacto'].map((item, index) => (
                <motion.button
                  key={item}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => scrollToSection(item.toLowerCase() === 'inicio' ? 'hero' : item.toLowerCase())}
                  className="text-gray-500 hover:text-purple-400 transition-colors duration-300"
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center relative overflow-hidden">

        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            style={{ y: y1 }}
            className="absolute top-20 left-20 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl"
          />
          <motion.div
            style={{ y: y2 }}
            className="absolute bottom-20 right-20 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          {/* Texto */}
          <div className="text-center md:text-left">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
                ThxGin
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-xl mx-auto md:mx-0"
            >
              Creando experiencias digitales únicas que convierten visitantes en clientes
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("servicios")}
                className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 rounded-full text-white font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
              >
                Ver Servicios <ArrowRight className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("portfolio")}
                className="border-2 border-purple-500 px-8 py-4 rounded-full text-purple-400 font-semibold hover:bg-purple-500/10 transition-all duration-300"
              >
                Ver Portfolio
              </motion.button>
            </div>
          </div>

          {/* Imagen con estilo */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center order-1 lg:order-2"
          >
            <div
              className="relative 
               w-[280px] h-[280px] 
               sm:w-[350px] sm:h-[350px] 
               md:w-[450px] md:h-[450px] 
               lg:w-[500px] lg:h-[500px] 
               shadow-2xl 
               hover:shadow-[0_0_50px_rgba(168,85,247,0.6)] 
               transition-shadow duration-500
               before:absolute before:inset-0 
               before:border-4 before:border-sky-500 
               before:pointer-events-none
               before:-z-10"
              style={{
                clipPath: 'polygon(7% 0, 74% 0, 98% 100%, 29% 100%)'
              }}
            >
              <div
                className="absolute inset-0 -z-20 bg-sky-500"
                style={{
                  clipPath: 'polygon(7% 0, 74% 0, 98% 100%, 29% 100%)',
                  transform: 'scale(1.02)' // Simula el grosor del borde
                }}
              />
              <img
                src="/recuadro.png"
                alt="Hero Image"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-purple-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-purple-500 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>
      {/* Technologies Section */}
      <section className="py-16">
        <div className="  px-6">
          {/* Aquí insertamos el LogoLoop */}
          <LogoLoop
            logos={logos}
            speed={40}
            direction="left"
            logoHeight={40}
            gap={32}
            pauseOnHover={true}
            fadeOut={true}
            fadeOutColor="#000"
            scaleOnHover={true}
          />
        </div>
      </section>
      {/* Stats Section */}
      <section className="py-40 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <Users className="w-24 h-24" />, number: "50+", label: "Clientes Satisfechos" },
              { icon: <Star className="w-24 h-24" />, number: "100%", label: "Satisfacción" },
              { icon: <Zap className="w-24 h-24" />, number: "24h", label: "Tiempo de Entrega" },
              { icon: <Award className="w-24 h-24" />, number: "2+", label: "Años de Experiencia" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-purple-400 mb-4 flex justify-center">{stat.icon}</div>
                <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

      </section>



      {/* Services Section */}
      <section id="servicios" className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          {/* title section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              Mis Servicios
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Soluciones digitales diseñadas para hacer crecer tu negocio
            </p>
          </motion.div>


          {/* card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 p-8 rounded-2xl border border-purple-500/20 backdrop-blur-sm group hover:border-purple-500/40 transition-all duration-300"
              >
                <div className="text-purple-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="text-gray-400 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="text-2xl font-bold text-purple-400 mb-4">{service.price}</div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-3 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                >
                  Solicitar Cotización
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-gradient-to-r from-purple-900/10 to-pink-900/10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              Portfolio
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Algunos de mis trabajos más destacados
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Link key={index} href={project.route}>
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between">
                          <ExternalLink className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="text-purple-400 text-sm font-semibold mb-2">{project.category}</div>
                      <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                      <p className="text-gray-300 text-sm">{project.description}</p>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              ¿Listo para empezar?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Hablemos sobre tu próximo proyecto digital
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">Email</div>
                    <div className="text-gray-400">thxgin@email.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">WhatsApp</div>
                    <div className="text-gray-400">+56 9 XXXX XXXX</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="#"
                  className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center border border-purple-500/30 hover:bg-purple-600/30 transition-all duration-300"
                >
                  <Github className="w-6 h-6 text-purple-400" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  href="#"
                  className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center border border-purple-500/30 hover:bg-purple-600/30 transition-all duration-300"
                >
                  <Linkedin className="w-6 h-6 text-purple-400" />
                </motion.a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 p-8 rounded-2xl border border-purple-500/20 backdrop-blur-sm"
            >
              <div className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors duration-300"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Tu email"
                    className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors duration-300"
                  />
                </div>
                <div>
                  <select className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors duration-300">
                    <option value="">Selecciona un servicio</option>
                    <option value="landing">Landing Page</option>
                    <option value="links">Enlaces Sociales</option>
                    <option value="citas">Sistema de Citas</option>
                  </select>
                </div>
                <div>
                  <textarea
                    rows={4}
                    placeholder="Cuéntame sobre tu proyecto"
                    className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors duration-300 resize-none"
                  ></textarea>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => alert('¡Gracias por tu interés! Te contactaré pronto.')}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-4 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                >
                  Enviar Mensaje
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-4 md:mb-0">
              ThxGin
            </div>
            <div className="text-gray-400 text-center md:text-right">
              © 2025 ThxGin. Todos los derechos reservados.
              <br />
              <span className="text-sm">Creando experiencias digitales únicas</span>
            </div>
          </div>
        </div>
      </footer>
    </div >
  );
};

export default ThxGinPortfolio;