const siteConfig = {
  /* =========================================================
     BUSINESS PROFILE
  ========================================================= */
  name: 'Next Gen Crafter Technologies',
  shortName: 'Next Gen Crafter',
  tagline: 'Craft. Create. Conquer.',
  positioning: 'Web Development & Custom Software Engineering',
  description:
    'Next Gen Crafter Technologies is a Coimbatore-based web development and software engineering company building high-performance websites, custom software, and digital solutions that scale.',
  url: 'https://nextgencrafter.in',
  logo: '/logo.png',
  logoSvg: '/logo.png',
  favicon: '/Icon.png',

  foundingLocation: {
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    country: 'India',
    address: 'Coimbatore, Tamil Nadu 641001',
  },

  /* =========================================================
     CONTACT DETAILS
  ========================================================= */
  contact: {
    email: 'nextgencrafter7@gmail.com',
    primaryPhone: '+91 88381 71655',
    primaryPhoneRaw: '+918838171655',
    whatsappNumber: '918838171655',
    whatsappUrl: 'https://wa.me/918838171655',
    phones: [
      {
        display: '+91 88381 71655',
        tel: '+918838171655',
        whatsapp: '918838171655',
        label: 'Primary / Coimbatore Enquiry',
      },
      {
        display: '+91 96776 40695',
        tel: '+919677640695',
        whatsapp: '919677640695',
        label: 'Technical Consultation',
      },
      {
        display: '+91 63851 67276',
        tel: '+916385167276',
        whatsapp: '916385167276',
        label: 'Coimbatore & Western TN Support',
      },
    ],
  },

  /* =========================================================
     LEAD FORM INTEGRATION (Google Apps Script / Webhook)
  ========================================================= */
  leadFormEndpoint:
    import.meta.env.VITE_LEAD_FORM_ENDPOINT ||
    'https://script.google.com/macros/s/AKfycbytGn68PrRnBgn_xG4S5nQ0nNZNicCe9e6fOoby0z2xqWKdiGDbHwdiP-U_7B7-EY7K/exec',

  /* =========================================================
     PRIMARY LOCATIONS & COVERAGE
  ========================================================= */
  locations: {
    coimbatore: {
      name: 'Coimbatore (HQ)',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      country: 'India',
      areasServed: [
        'RS Puram',
        'Gandhipuram',
        'Peelamedu',
        'Saravanampatti',
        'Avinashi Road',
        'Singanallur',
        'Race Course',
        'Saibaba Colony',
        'Tiruppur',
        'Pollachi',
        'Erode',
      ],
      phone: '+91 88381 71655',
    },
    chennai: {
      name: 'Chennai Hub',
      city: 'Chennai',
      state: 'Tamil Nadu',
      country: 'India',
      areasServed: [
        'Anna Nagar',
        'T. Nagar',
        'OMR (Old Mahabalipuram Road)',
        'Guindy',
        'Velachery',
        'Adyar',
      ],
      phone: '+91 88381 71655',
    },
  },

  serviceAreas: [
    'Coimbatore',
    'Tiruppur',
    'Erode',
    'Pollachi',
    'Chennai',
    'Madurai',
    'Trichy',
    'Salem',
    'Tamil Nadu',
    'Bengaluru',
    'Hyderabad',
    'Pan-India',
    'Global Remote Clients',
  ],

  /* =========================================================
     CORE SERVICE DIVISIONS
  ========================================================= */
  serviceCategories: [
    {
      id: 'web-development',
      title: 'Web Development',
      badge: 'Core Division',
      description: 'Modern, high-converting websites and responsive web applications built for business results.',
      services: [
        {
          title: 'Web Development Company',
          slug: 'web-development',
          path: '/services/web-development',
          shortDesc: 'End-to-end modern website development engineered with React, Vite, and Node.js.',
        },
        {
          title: 'Business Website Development',
          slug: 'business-website-development',
          path: '/services/business-website-development',
          shortDesc: 'Corporate and SME business websites that project credibility and capture enquiries.',
        },
        {
          title: 'Ecommerce Website Development',
          slug: 'ecommerce-website-development',
          path: '/services/ecommerce-website-development',
          shortDesc: 'Scalable WooCommerce & custom online stores optimized for fast checkout and sales.',
        },
        {
          title: 'Custom Web Applications',
          slug: 'custom-web-applications',
          path: '/services/custom-web-applications',
          shortDesc: 'Bespoke web apps with complex business logic, portals, and interactive dashboards.',
        },
        {
          title: 'Website Redesign',
          slug: 'website-redesign',
          path: '/services/website-redesign',
          shortDesc: 'Modernizing outdated websites for higher speed, mobile responsiveness, and conversions.',
        },
        {
          title: 'Website Maintenance',
          slug: 'website-maintenance',
          path: '/services/website-maintenance',
          shortDesc: 'Continuous security patches, uptime monitoring, speed tuning, and content updates.',
        },
      ],
    },
    {
      id: 'software-development',
      title: 'Software Development',
      badge: 'Core Division',
      description: 'Custom software engineering, workflow automation, and internal systems that streamline operations.',
      services: [
        {
          title: 'Software Development Company',
          slug: 'software-development',
          path: '/services/software-development',
          shortDesc: 'Bespoke enterprise and SME software architecture built for long-term scalability.',
        },
        {
          title: 'Custom Software Development',
          slug: 'custom-software-development',
          path: '/services/custom-software-development',
          shortDesc: 'Tailor-made software solutions designed specifically around your operational processes.',
        },
        {
          title: 'CRM Development',
          slug: 'crm-development',
          path: '/services/crm-development',
          shortDesc: 'Custom CRM and lead management platforms that prevent lost deals and streamline sales.',
        },
        {
          title: 'Business Automation',
          slug: 'business-automation',
          path: '/services/business-automation',
          shortDesc: 'Automating repetitive workflows, notifications, invoices, and data synchronizations.',
        },
        {
          title: 'API Integration',
          slug: 'api-integration',
          path: '/services/api-integration',
          shortDesc: 'Seamless integration between payment gateways, ERPs, CRMs, WhatsApp, and third-party tools.',
        },
        {
          title: 'SaaS Application Development',
          slug: 'saas-application-development',
          path: '/services/saas-application-development',
          shortDesc: 'Multi-tenant cloud applications, subscription billing, and MVP development for startups.',
        },
      ],
    },
    {
      id: 'digital-growth',
      title: 'Digital Growth & SEO',
      badge: 'Supporting Growth',
      description: 'Data-driven search visibility and local discovery that bring verified customer demand to your tech.',
      services: [
        {
          title: 'Digital Growth Services',
          slug: 'digital-growth',
          path: '/services/digital-growth',
          shortDesc: 'Holistic growth frameworks aligning technology, UX, and acquisition channels.',
        },
        {
          title: 'SEO Services',
          slug: 'seo',
          path: '/services/seo',
          shortDesc: 'Technical and on-page search engine optimization to capture high-intent commercial queries.',
        },
        {
          title: 'Local SEO Services',
          slug: 'local-seo',
          path: '/services/local-seo',
          shortDesc: 'Dominating local search in Coimbatore, Tiruppur, Chennai, and Tamil Nadu markets.',
        },
        {
          title: 'Digital Marketing',
          slug: 'digital-marketing',
          path: '/services/digital-marketing',
          shortDesc: 'Performance marketing and conversion rate optimization that lower cost-per-acquisition.',
        },
        {
          title: 'Google Business Profile Optimization',
          slug: 'google-business-profile',
          path: '/services/google-business-profile',
          shortDesc: 'Optimizing Google Maps listings, review flows, and local pack visibility.',
        },
      ],
    },
  ],

  /* =========================================================
     INDUSTRY FOCUS
  ========================================================= */
  industries: [
    {
      title: 'Construction & Interior Design',
      slug: 'construction-interior-design',
      path: '/industries/construction-interior-design',
      shortDesc: 'High-trust portfolio websites, 3D showcases, and qualified project enquiry funnels.',
    },
    {
      title: 'Education & Training',
      slug: 'education-training',
      path: '/industries/education-training',
      shortDesc: 'Institutional websites, student admission portals, and learning management integrations.',
    },
    {
      title: 'Ecommerce & Retail',
      slug: 'ecommerce-retail',
      path: '/industries/ecommerce-retail',
      shortDesc: 'Direct-to-consumer storefronts, inventory management, and fast checkout flows.',
    },
    {
      title: 'Healthcare & Clinics',
      slug: 'healthcare',
      path: '/industries/healthcare',
      shortDesc: 'Doctor profiles, appointment scheduling, clinic directories, and patient inquiry tools.',
    },
    {
      title: 'Professional Services',
      slug: 'professional-services',
      path: '/industries/professional-services',
      shortDesc: 'Authority platforms for legal, accounting, consulting, and engineering firms.',
    },
  ],

  /* =========================================================
     SOCIAL PROFILES
  ========================================================= */
  socialProfiles: {
    whatsapp: 'https://wa.me/918838171655',
    instagram: 'https://www.instagram.com/next_gen_crafter',
    email: 'mailto:nextgencrafter7@gmail.com',
    linkedin: 'https://linkedin.com/company/nextgencrafter',
    facebook: 'https://facebook.com/nextgencrafter',
    github: 'https://github.com/nextgencrafter',
  },

  /* =========================================================
     DEFAULT SEO DEFAULTS
  ========================================================= */
  seo: {
    defaultTitle: 'Next Gen Crafter Technologies | Web & Software Development Company Coimbatore',
    titleTemplate: '%s | Next Gen Crafter Technologies',
    defaultDescription:
      'Next Gen Crafter Technologies builds high-performance websites, custom software, CRM systems, and business automation solutions in Coimbatore, Tamil Nadu.',
    defaultImage: 'https://nextgencrafter.in/logo.png',
    locale: 'en_IN',
    siteName: 'Next Gen Crafter Technologies',
  },
}

export default siteConfig
