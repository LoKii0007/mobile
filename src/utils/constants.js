import {
  Code2,
  Cloud,
  Users,
  Lightbulb,
  ShieldCheck,
  BarChart3,
  Settings,
  LifeBuoy,
  Smartphone,
  Server,
  Database,
  FileCode,
  Zap,
  Lock,
  Search,
  Activity,
  GitBranch,
  Wrench,
  Headphones,
} from "lucide-react";

export const services = [
  {
    title: "Software Solutions",
    description: "Custom software development and deployment",
    icon: Code2,
    hasSubmenu: true,
    submenu: [
      {
        title: "Web Development",
        description: "Custom web development and deployment",
        icon: Code2,
        hasSubmenu: true,
        submenu: [
          {
            title: "Frontend Development",
            description: "UI focused development",
            icon: Code2,
          },
          {
            title: "Backend Development",
            description: "Server-side application logic",
            icon: Server,
          },
          {
            title: "Mobile Development",
            description: "iOS and Android apps",
            icon: Smartphone,
          },
          {
            title: "Full Stack Development",
            description: "End-to-end solutions",
            icon: FileCode,
          },
        ],
      },
      {
        title: "Enterprise Software",
        description: "Large-scale business applications",
        icon: Server,
        hasSubmenu: false,
      },
      {
        title: "API Development",
        description: "RESTful and GraphQL APIs",
        icon: Code2,
        hasSubmenu: false,
      },
      {
        title: "Software Testing",
        description: "QA and testing services",
        icon: Search,
        hasSubmenu: false,
      },
    ],
  },

  {
    title: "Cloud & Infrastructure",
    description: "Scalable cloud solutions and infrastructure",
    icon: Cloud,
    hasSubmenu: true,
    submenu: [
      {
        title: "Cloud Services",
        description: "Managed cloud environments",
        icon: Cloud,
        hasSubmenu: true,
        submenu: [
          {
            title: "AWS Management",
            description: "AWS setup & monitoring",
            icon: Cloud,
          },
          {
            title: "Azure Services",
            description: "Microsoft cloud platform",
            icon: Cloud,
          },
          {
            title: "Google Cloud Platform",
            description: "GCP infrastructure setup",
            icon: Cloud,
          },
          {
            title: "Server Management",
            description: "Dedicated server administration",
            icon: Server,
          },
        ],
      },
      {
        title: "Network Infrastructure",
        description: "Network design and setup",
        icon: Activity,
        hasSubmenu: false,
      },
      {
        title: "Database Management",
        description: "Database administration and optimization",
        icon: Database,
        hasSubmenu: false,
      },
    ],
  },

  {
    title: "Consulting Services",
    description: "Expert guidance and strategic support",
    icon: Users,
    hasSubmenu: true,
    submenu: [
      {
        title: "IT Consulting",
        description: "Technical advisory",
        icon: Users,
        hasSubmenu: true,
        submenu: [
          {
            title: "Architecture Review",
            description: "System design evaluation",
            icon: Users,
          },
          {
            title: "Technology Assessment",
            description: "Stack evaluation & recommendations",
            icon: Search,
          },
          {
            title: "Migration Planning",
            description: "Legacy system migration strategy",
            icon: Zap,
          },
          {
            title: "Performance Optimization",
            description: "System performance tuning",
            icon: Activity,
          },
        ],
      },
      {
        title: "Strategic Planning",
        description: "Long-term technology roadmap",
        icon: Lightbulb,
        hasSubmenu: false,
      },
      {
        title: "Vendor Selection",
        description: "Technology vendor evaluation",
        icon: Search,
        hasSubmenu: false,
      },
      {
        title: "Cost Optimization",
        description: "IT spending analysis and reduction",
        icon: BarChart3,
        hasSubmenu: false,
      },
      {
        title: "Change Management",
        description: "Organizational transformation support",
        icon: Users,
        hasSubmenu: false,
      },
    ],
  },

  {
    title: "Digital Transformation",
    description: "Comprehensive digital transformation strategies",
    icon: Lightbulb,
    hasSubmenu: true,
    submenu: [
      {
        title: "Process Automation",
        description: "Automate legacy workflows",
        icon: Lightbulb,
        hasSubmenu: true,
        submenu: [
          {
            title: "RPA Solutions",
            description: "Robotic process automation",
            icon: Lightbulb,
          },
          {
            title: "Workflow Automation",
            description: "Business process optimization",
            icon: Zap,
          },
          {
            title: "API Integration",
            description: "System connectivity solutions",
            icon: Code2,
          },
          {
            title: "Legacy System Modernization",
            description: "Update outdated systems",
            icon: Settings,
          },
        ],
      },
      {
        title: "Digital Strategy",
        description: "Comprehensive digital roadmap",
        icon: Lightbulb,
        hasSubmenu: false,
      },
      {
        title: "Customer Experience",
        description: "CX transformation initiatives",
        icon: Users,
        hasSubmenu: false,
      },
    ],
  },

  {
    title: "Cybersecurity Consulting",
    description: "Comprehensive cybersecurity services and solutions",
    icon: ShieldCheck,
    hasSubmenu: true,
    submenu: [
      {
        title: "Security Audits",
        description: "Infrastructure vulnerability checks",
        icon: ShieldCheck,
        hasSubmenu: true,
        submenu: [
          {
            title: "Penetration Testing",
            description: "Simulated cyber attacks",
            icon: ShieldCheck,
          },
          {
            title: "Vulnerability Assessment",
            description: "Security gap analysis",
            icon: Search,
          },
          {
            title: "Security Compliance",
            description: "Regulatory compliance audits",
            icon: Lock,
          },
          {
            title: "Incident Response",
            description: "Security breach management",
            icon: Activity,
          },
        ],
      },
      {
        title: "Security Training",
        description: "Employee cybersecurity education",
        icon: Users,
        hasSubmenu: false,
      },
      {
        title: "Risk Assessment",
        description: "Comprehensive security risk analysis",
        icon: ShieldCheck,
        hasSubmenu: false,
      },
      {
        title: "Security Policies",
        description: "Policy development and implementation",
        icon: FileCode,
        hasSubmenu: false,
      },
    ],
  },

  {
    title: "Data & Analytics Consulting",
    description: "Data strategy, analytics, and business intelligence",
    icon: BarChart3,
    hasSubmenu: true,
    submenu: [
      {
        title: "Business Intelligence",
        description: "Data visualization & metrics",
        icon: BarChart3,
        hasSubmenu: true,
        submenu: [
          {
            title: "Dashboard Design",
            description: "Custom BI dashboards",
            icon: BarChart3,
          },
          {
            title: "Data Warehousing",
            description: "Centralized data storage",
            icon: Database,
          },
          {
            title: "Predictive Analytics",
            description: "Forecasting & modeling",
            icon: Activity,
          },
          {
            title: "Data Mining",
            description: "Pattern discovery & insights",
            icon: Search,
          },
        ],
      },
      {
        title: "Data Engineering",
        description: "Data pipeline development",
        icon: Code2,
        hasSubmenu: false,
      },
      {
        title: "Machine Learning",
        description: "AI and ML model development",
        icon: Lightbulb,
        hasSubmenu: false,
      },
    ],
  },

  {
    title: "DevOps & Platform Engineering",
    description: "DevOps transformation and platform engineering",
    icon: Settings,
    hasSubmenu: true,
    submenu: [
      {
        title: "CI/CD Pipelines",
        description: "Automation workflows",
        icon: Settings,
        hasSubmenu: true,
        submenu: [
          {
            title: "GitHub Actions Setup",
            description: "CI automation",
            icon: Settings,
          },
          {
            title: "Jenkins Configuration",
            description: "CI/CD pipeline setup",
            icon: GitBranch,
          },
          {
            title: "Docker Containerization",
            description: "Container orchestration",
            icon: Server,
          },
          {
            title: "Kubernetes Deployment",
            description: "Container management",
            icon: Cloud,
          },
        ],
      },
      {
        title: "Infrastructure as Code",
        description: "IaC implementation and management",
        icon: Code2,
        hasSubmenu: false,
      },
      {
        title: "Monitoring & Logging",
        description: "System observability solutions",
        icon: Activity,
        hasSubmenu: false,
      },
      {
        title: "Release Management",
        description: "Deployment strategy and coordination",
        icon: GitBranch,
        hasSubmenu: false,
      },
      {
        title: "DevOps Training",
        description: "Team upskilling and certification",
        icon: Users,
        hasSubmenu: false,
      },
    ],
  },

  {
    title: "Support & Maintenance",
    description: "Ongoing maintenance and support services",
    icon: LifeBuoy,
    hasSubmenu: true,
    submenu: [
      {
        title: "Application Support",
        description: "24/7 system monitoring",
        icon: LifeBuoy,
        hasSubmenu: true,
        submenu: [
          {
            title: "Bug Fixing",
            description: "Critical issue resolution",
            icon: LifeBuoy,
          },
          {
            title: "Performance Monitoring",
            description: "System health tracking",
            icon: Activity,
          },
          {
            title: "Code Maintenance",
            description: "Regular updates & refactoring",
            icon: Wrench,
          },
          {
            title: "Technical Support",
            description: "24/7 help desk services",
            icon: Headphones,
          },
        ],
      },
      {
        title: "Infrastructure Support",
        description: "Server and network maintenance",
        icon: Server,
        hasSubmenu: false,
      },
      {
        title: "Database Support",
        description: "Database administration and tuning",
        icon: Database,
        hasSubmenu: false,
      },
    ],
  },
];
