export interface TranslationStructure {
  nav: {
    home: string;
    solutions: string;
    products: string;
    about: string;
    contact: string;
  };
  home: {
    hero: {
      title: string;
      subtitle: string;
      ctaConsult: string;
      ctaTry: string;
    };
    business: {
      title: string;
      consulting: {
        title: string;
        description: string;
      };
      saas: {
        title: string;
        description: string;
      };
    };
    trust: {
      title: string;
      expertise: {
        title: string;
        description: string;
      };
      innovation: {
        title: string;
        description: string;
      };
      practical: {
        title: string;
        description: string;
      };
    };
  };
  solutions: {
    title: string;
    subtitle: string;
    services: {
      title: string;
      strategy: {
        title: string;
        description: string;
      };
      custom: {
        title: string;
        description: string;
      };
      training: {
        title: string;
        description: string;
      };
    };
    advantages: {
      title: string;
      cost: {
        title: string;
        description: string;
      };
      security: {
        title: string;
        description: string;
      };
    };
    cta: string;
  };
  products: {
    title: string;
    subtitle: string;
    features: {
      title: string;
      automation: {
        title: string;
        description: string;
      };
      intelligence: {
        title: string;
        description: string;
      };
      integration: {
        title: string;
        description: string;
      };
    };
    waitlist: {
      title: string;
      description: string;
      placeholder: string;
      button: string;
    };
  };
  about: {
    title: string;
    vision: {
      title: string;
      description: string;
    };
    team: {
      title: string;
      description: string;
    };
    values: {
      title: string;
      innovation: string;
      pragmatic: string;
      excellence: string;
    };
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      company: string;
      message: string;
      submit: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      companyPlaceholder: string;
      messagePlaceholder: string;
    };
    info: {
      title: string;
      email: string;
      address: string;
      social: string;
    };
  };
  footer: {
    company: string;
    description: string;
    rights: string;
  };
}

const en: TranslationStructure = {
    nav: {
      home: "Home",
      solutions: "Solutions",
      products: "Products",
      about: "About Us",
      contact: "Contact",
    },
    home: {
      hero: {
        title: "Reshape Enterprise Productivity with AI",
        subtitle: "Professional AI consulting services and productivity SaaS tools to accelerate your digital transformation",
        ctaConsult: "Schedule Consultation",
        ctaTry: "Try Our Products",
      },
      business: {
        title: "Dual-Engine Business Model",
        consulting: {
          title: "AI Enterprise Consulting",
          description: "Strategic planning, model customization, and employee training to help enterprises achieve AI transformation",
        },
        saas: {
          title: "AI SaaS Tools",
          description: "Intelligent productivity tools to help teams improve efficiency and reduce repetitive work",
        },
      },
      trust: {
        title: "Why Choose Us",
        expertise: {
          title: "Professional Expertise",
          description: "Deep technical accumulation and rich industry experience",
        },
        innovation: {
          title: "Innovation Leadership",
          description: "Keep pace with AI frontiers and provide cutting-edge solutions",
        },
        practical: {
          title: "Pragmatic Approach",
          description: "Focus on actual results and business value",
        },
      },
    },
    solutions: {
      title: "AI Enterprise Consulting Solutions",
      subtitle: "Comprehensive AI transformation services for your business",
      services: {
        title: "Service Scope",
        strategy: {
          title: "Strategic Planning",
          description: "Develop AI transformation roadmap and implementation strategy",
        },
        custom: {
          title: "Model Customization",
          description: "Customize AI models for your business scenarios",
        },
        training: {
          title: "Employee Training",
          description: "Comprehensive AI skills training and empowerment",
        },
      },
      advantages: {
        title: "Solution Advantages",
        cost: {
          title: "Cost Reduction & Efficiency",
          description: "Reduce operating costs, improve production efficiency",
        },
        security: {
          title: "Data Security",
          description: "Enterprise-grade data protection and privacy compliance",
        },
      },
      cta: "Schedule Consultation",
    },
    products: {
      title: "AI SaaS Products",
      subtitle: "Intelligent tools to boost your team's productivity",
      features: {
        title: "Core Features",
        automation: {
          title: "Workflow Automation",
          description: "Automate repetitive tasks and free up valuable time",
        },
        intelligence: {
          title: "Intelligent Assistance",
          description: "AI-powered smart recommendations and decision support",
        },
        integration: {
          title: "Seamless Integration",
          description: "Easy integration with existing tools and workflows",
        },
      },
      waitlist: {
        title: "Join the Waitlist",
        description: "Be the first to experience our AI productivity tools",
        placeholder: "Enter your email",
        button: "Join Waitlist",
      },
    },
    about: {
      title: "About Us",
      vision: {
        title: "Company Vision",
        description: "Henry Technology Limited is committed to helping businesses and individuals unlock their potential through AI technology. We believe AI should be a tool to amplify human creativity, not replace it.",
      },
      team: {
        title: "Our Team",
        description: "Our team consists of AI experts, senior engineers, and business consultants with experience from leading tech companies. We combine technical depth with business insight.",
      },
      values: {
        title: "Core Values",
        innovation: "Innovation",
        pragmatic: "Pragmatic",
        excellence: "Excellence",
      },
    },
    contact: {
      title: "Contact Us",
      subtitle: "Let's discuss how we can help transform your business",
      form: {
        name: "Name",
        email: "Email",
        company: "Company",
        message: "Message",
        submit: "Send Message",
        namePlaceholder: "Your name",
        emailPlaceholder: "your@email.com",
        companyPlaceholder: "Your company",
        messagePlaceholder: "Tell us about your needs...",
      },
      info: {
        title: "Contact Information",
        email: "Email",
        address: "Address",
        social: "Follow Us",
      },
    },
    footer: {
      company: "Henry Technology Limited",
      description: "Empowering businesses with AI",
      rights: "All rights reserved",
    },
};

const zh: TranslationStructure = {
    nav: {
      home: "首页",
      solutions: "解决方案",
      products: "产品中心",
      about: "关于我们",
      contact: "联系我们",
    },
    home: {
      hero: {
        title: "用 AI 重塑企业生产力",
        subtitle: "专业的 AI 咨询服务与生产力 SaaS 工具，加速您的数字化转型",
        ctaConsult: "预约咨询",
        ctaTry: "试用产品",
      },
      business: {
        title: "双轮驱动业务模式",
        consulting: {
          title: "AI 企业咨询",
          description: "战略规划、模型定制、员工培训，助力企业实现 AI 转型",
        },
        saas: {
          title: "AI SaaS 工具",
          description: "智能化生产力工具，帮助团队提升效率，减少重复性工作",
        },
      },
      trust: {
        title: "为什么选择我们",
        expertise: {
          title: "专业实力",
          description: "深厚的技术积累与丰富的行业经验",
        },
        innovation: {
          title: "创新引领",
          description: "紧跟 AI 前沿，提供最先进的解决方案",
        },
        practical: {
          title: "务实落地",
          description: "注重实际效果和商业价值",
        },
      },
    },
    solutions: {
      title: "AI 企业咨询解决方案",
      subtitle: "为您的企业提供全方位的 AI 转型服务",
      services: {
        title: "服务范围",
        strategy: {
          title: "战略规划",
          description: "制定 AI 转型路线图与实施策略",
        },
        custom: {
          title: "模型定制",
          description: "针对业务场景定制专属 AI 模型",
        },
        training: {
          title: "员工培训",
          description: "全面的 AI 技能培训与赋能",
        },
      },
      advantages: {
        title: "方案优势",
        cost: {
          title: "降本增效",
          description: "降低运营成本，提升生产效率",
        },
        security: {
          title: "数据安全",
          description: "企业级数据保护与隐私合规",
        },
      },
      cta: "预约咨询",
    },
    products: {
      title: "AI SaaS 产品",
      subtitle: "智能工具，提升团队生产力",
      features: {
        title: "核心功能",
        automation: {
          title: "工作流自动化",
          description: "自动化处理重复任务，释放宝贵时间",
        },
        intelligence: {
          title: "智能辅助",
          description: "AI 驱动的智能推荐与决策支持",
        },
        integration: {
          title: "无缝集成",
          description: "轻松集成现有工具与工作流",
        },
      },
      waitlist: {
        title: "加入候补名单",
        description: "抢先体验我们的 AI 生产力工具",
        placeholder: "输入您的邮箱",
        button: "加入候补",
      },
    },
    about: {
      title: "关于我们",
      vision: {
        title: "公司愿景",
        description: "Henry Technology Limited 致力于通过 AI 技术帮助企业和个人释放潜能。我们相信 AI 应该是放大人类创造力的工具，而非替代。",
      },
      team: {
        title: "我们的团队",
        description: "我们的团队由来自顶尖科技公司的 AI 专家、资深工程师和业务顾问组成。我们将技术深度与商业洞察相结合。",
      },
      values: {
        title: "核心价值观",
        innovation: "创新",
        pragmatic: "务实",
        excellence: "卓越",
      },
    },
    contact: {
      title: "联系我们",
      subtitle: "让我们一起探讨如何帮助您的业务实现转型",
      form: {
        name: "姓名",
        email: "邮箱",
        company: "公司",
        message: "留言",
        submit: "发送消息",
        namePlaceholder: "您的姓名",
        emailPlaceholder: "your@email.com",
        companyPlaceholder: "您的公司",
        messagePlaceholder: "告诉我们您的需求...",
      },
      info: {
        title: "联系信息",
        email: "邮箱",
        address: "地址",
        social: "关注我们",
      },
    },
    footer: {
      company: "Henry Technology Limited",
      description: "用 AI 赋能企业",
      rights: "版权所有",
    },
  };

export const translations = {
  en,
  zh,
};

export type Locale = keyof typeof translations;
export type TranslationKeys = TranslationStructure;
