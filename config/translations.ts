/**
 * Translations Configuration
 *
 * All text content for the portfolio in English and Brazilian Portuguese.
 * Supports markdown-style formatting: **bold** and *italic*
 */

import type { Translations } from "./types";

export const translations: Translations = {
  // ==========================================================================
  // ENGLISH (EN)
  // ==========================================================================
  en: {
    // Navigation
    nav: {
      home: "Home",
      about: "About",
      portfolio: "Portfolio",
      articles: "Articles",
      talks: "Talks",
      contact: "Contact",
    },

    // Hero Section
    hero: {
      greeting: "Welcome to my **personal portfolio** 👋",
      title: "Full Stack Developer",
      subtitle:
        "Creating digital products that solve problems with technology and strategy",
      cards: [
        "Expert in full stack development & cloud architecture.",
        "Passionate about technology, architecture and innovation.",
        "Remote work experience across multiple countries.",
        "Helped multiple companies with impactful solutions.",
      ],
    },

    // Trusted By Section
    trustedBy: {
      title: "Trusted by",
      subtitle:
        "Companies and organizations that have trusted my expertise to drive their digital transformation and growth strategies.",
    },

    // Portfolio Section
    portfolio: {
      title: "Portfolio",
      subtitle:
        "Case studies and projects showcasing solutions for problems with technology and strategy",
      categories: {
        product: "Full Stack Development",
        marketing: "DevOps & Cloud Architecture",
      },
      viewCaseStudy: "View Case Study →",
    },

    // About Section
    about: {
      title: "ABOUT ME",
      bio: [
        "Your name is a *multimedia designer*, *entrepreneur*, and *technology enthusiast*. Brief description of your background and key achievements.",
        "Continue with your professional experience, speaking engagements, and teaching activities. Mention key organizations and roles.",
        "Add any certifications, awards, or special recognitions you've received.",
      ],
      linksTitle: "Links",
      cta: "GET IN TOUCH",
    },

    // Companies Section
    companies: {
      company1: {
        title: "More about Company Name",
        description:
          "**Company Name** is a **description of what the company does**. Add details about the products, services, and value proposition.",
        button: "More info",
      },
      company2: {
        title: "More about Project Name",
        description:
          "**Project Name** is a **description of what the project does**. Explain the mission, impact, and your role.",
        button: "More info",
      },
    },

    // Talks Section
    talks: {
      title: "Talks & Workshops",
      description:
        "I am a **speaker**, delivering practical talks and workshops on **design, technology**, and **business strategy**. My approach combines **theory and practical experience** to empower **entrepreneurs and professionals**.",
      cta: "REQUEST A TALK/WORKSHOP",
      categories: {
        local: "Local",
        international: "International",
      },
    },

    // Blog Section
    blog: {
      title: "Articles & Case Studies",
      subtitle:
        "Insights on design, technology, and business strategy from real projects and client work",
      readMore: "Read More",
      noArticles: "No articles found. Check back soon!",
      viewAll: "View All Articles",
    },

    // Footer
    footer: {
      portfolio: "PORTFOLIO",
      portfolioDesign: "Product Design",
      about: "ABOUT ME",
      aboutBio: "Short Biography",
      aboutTalks: "Talks and Workshops",
      aboutArticles: "Articles",
      connect: "LET'S CONNECT",
      connectProject: "Have a project in mind?",
      connectTouch: "Get in touch",
      madeBy: "MADE BY",
    },
  },

  // ==========================================================================
  // BRAZILIAN PORTUGUESE (PT-BR)
  // ==========================================================================
  "pt-BR": {
    // Navegação
    nav: {
      home: "Início",
      about: "Sobre",
      portfolio: "Portfólio",
      articles: "Artigos",
      talks: "Palestras",
      contact: "Contato",
    },

    // Seção Hero
    hero: {
      greeting: "Bem-vindo ao meu **portfólio pessoal** 👋",
      title: "Desenvolvedor Full Stack",
      subtitle:
        "Crio produtos digitais que solucionam problemas com tecnologia e estratégia",
      cards: [
        "Especialista em desenvolvimento full stack e arquitetura cloud.",
        "Apaixonado por tecnologia, arquitetura e inovação.",
        "Experiência remota em diversos países.",
        "Ajudei diversas empresas com soluções de impacto.",
      ],
    },

    // Seção Trusted By
    trustedBy: {
      title: "Confiam em mim",
      subtitle:
        "Empresas e organizações que confiaram na minha expertise para impulsionar sua transformação digital e estratégias de crescimento.",
    },

    // Seção Portfolio
    portfolio: {
      title: "Portfólio",
      subtitle:
        "Estudos de caso e projetos de desenvolvimento apresentando soluções para problemas com tecnologia e estratégia",
      categories: {
        product: "Desenvolvimento Full Stack",
        marketing: "DevOps & Arquitetura Cloud",
      },
      viewCaseStudy: "Ver Estudo de Caso →",
    },

    // Seção About
    about: {
      title: "SOBRE MIM",
      bio: [
        "Seu nome é *designer multimídia*, *empreendedor* e *entusiasta de tecnologia*. Breve descrição do seu background e principais conquistas.",
        "Continue com sua experiência profissional, palestras e atividades de ensino. Mencione organizações e cargos importantes.",
        "Adicione certificações, prêmios ou reconhecimentos especiais que você recebeu.",
      ],
      linksTitle: "Links",
      cta: "ENTRE EM CONTATO",
    },

    // Seção Companies
    companies: {
      company1: {
        title: "Mais sobre Nome da Empresa",
        description:
          "**Nome da Empresa** é uma **descrição do que a empresa faz**. Adicione detalhes sobre produtos, serviços e proposta de valor.",
        button: "Mais informações",
      },
      company2: {
        title: "Mais sobre Nome do Projeto",
        description:
          "**Nome do Projeto** é uma **descrição do que o projeto faz**. Explique a missão, impacto e seu papel.",
        button: "Mais informações",
      },
    },

    // Seção Talks
    talks: {
      title: "Palestras & Workshops",
      description:
        "Sou um **palestrante**, ministrando palestras práticas e workshops sobre **design, tecnologia** e **estratégia de negócios**. Minha abordagem combina **teoria e experiência prática** para capacitar **empreendedores e profissionais**.",
      cta: "SOLICITAR PALESTRA/WORKSHOP",
      categories: {
        local: "Brasil",
        international: "Internacional",
      },
    },

    // Seção Blog
    blog: {
      title: "Artigos & Estudos de Caso",
      subtitle:
        "Insights sobre design, tecnologia e estratégia de negócios de projetos reais",
      readMore: "Ler Mais",
      noArticles: "Nenhum artigo encontrado. Volte em breve!",
      viewAll: "Ver Todos os Artigos",
    },

    // Footer
    footer: {
      portfolio: "PORTFÓLIO",
      portfolioDesign: "Design de Produto",
      about: "SOBRE MIM",
      aboutBio: "Biografia Resumida",
      aboutTalks: "Palestras e Workshops",
      aboutArticles: "Artigos",
      connect: "VAMOS CONECTAR",
      connectProject: "Tem um projeto em mente?",
      connectTouch: "Entre em contato",
      madeBy: "FEITO POR",
    },
  },
};

export default translations;
