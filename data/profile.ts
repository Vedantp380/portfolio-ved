export const profile = {
  name: "Vedant Pandey",
  role: "Cloud Data Engineering Consultant",
  location: "Bangalore, India",
  email: "pandeyvedant041998@gmail.com",
  phone: "+91 8951360402",
  linkedin: "https://www.linkedin.com/in/vedant-pandey-72b469197/",
  resume: "/resume/Vedant_Pandey_Cloud_Data_Engineer_Resume.pdf",
  headline:
    "I design production-ready cloud data platforms, scalable ETL/ELT pipelines, and analytics solutions that are reliable, observable, and easy to evolve.",
  summary:
    "Cloud Data Engineering Consultant with 5+ years of experience delivering production-ready data pipelines, scalable data platforms, and business-critical analytics solutions. Hands-on across Python, SQL, PySpark, Spark, Databricks, Azure Data Factory, ETL/ELT, CI/CD, SDLC, data quality, observability, and production support.",
  highlights: [
    "5+ years in cloud data engineering and analytics delivery",
    "10 production data pipelines built and maintained across Azure, Databricks, PySpark, and SQL",
    "5GB daily ETL/ELT processing with optimized pipeline design",
    "Dev, Test, and Prod release experience with CI/CD-aligned delivery",
    "Strong focus on validation, reliability, performance optimization, and production readiness"
  ],
  skills: [
    {
      group: "Programming & Data Engineering",
      items: ["Python", "SQL", "PySpark", "Spark", "Scala", "Reusable UDFs", "ETL/ELT", "Batch ingestion", "Streaming ingestion"]
    },
    {
      group: "Cloud & Modern Platforms",
      items: ["Azure", "Databricks", "Azure Data Factory", "Azure Cognitive Services", "Logic Apps", "Data Warehousing", "Lakehouse"]
    },
    {
      group: "Architecture & Resiliency",
      items: ["Scalable architecture", "Modular design", "Distributed processing", "Design patterns", "Reliability engineering"]
    },
    {
      group: "DevOps, Security & SDLC",
      items: ["CI/CD", "Dev/Test/Prod releases", "Secure coding", "Agile delivery", "Incident investigation", "Release readiness"]
    },
    {
      group: "Governance & Observability",
      items: ["Data validation", "Quality checks", "Monitoring", "Performance optimization", "Issue prevention", "Maintainability"]
    }
  ],
  projects: [
    {
      name: "Enterprise Cost Intelligence Data Platform",
      tag: "Cloud Data Engineering",
      description:
        "Delivered cloud data pipeline and platform solutions for enterprise analytics and cost intelligence use cases using Python, SQL, PySpark, Databricks, and Azure services.",
      impact: [
        "Improved scalability, maintainability, and production readiness",
        "Structured processing components into reusable and testable modules",
        "Reduced operational risk through resilient processing patterns"
      ],
      stack: ["Python", "SQL", "PySpark", "Databricks", "Azure", "ETL/ELT"]
    },
    {
      name: "Global Quality Escalation Application",
      tag: "Automation & Governance",
      description:
        "Built a quality escalation solution using Power Apps and Power Automate with structured issue logging and CI/CD across Dev, Test, and Prod environments.",
      impact: [
        "Enabled structured quality issue capture",
        "Supported leadership insight generation",
        "Aligned release activities with production-readiness checks"
      ],
      stack: ["Power Apps", "Power Automate", "CI/CD", "Dev/Test/Prod"]
    },
    {
      name: "Data Reliability & Validation Framework",
      tag: "Observability",
      description:
        "Developed validation checks, exception handling, debugging workflows, and root-cause analysis practices to improve reliability of recurring data outputs.",
      impact: [
        "Improved data quality confidence before release",
        "Reduced recurring defects through issue investigation",
        "Strengthened operational monitoring and maintainability"
      ],
      stack: ["Python", "SQL", "PySpark", "Validation", "Monitoring"]
    }
  ],
  experience: [
    {
      title: "Consultant",
      company: "Arcadis",
      location: "Bangalore",
      period: "Mar 2026 - Present",
      points: [
        "Deliver end-to-end cloud data pipeline and platform solutions using Python, SQL, PySpark, Databricks, and Azure services.",
        "Lead architectural transformation of a core data solution to improve scalability, performance, maintainability, and production readiness.",
        "Collaborate with business and technical stakeholders to define domain models, processing rules, success metrics, and implementation approaches."
      ]
    },
    {
      title: "Assistant Consultant",
      company: "Arcadis",
      location: "Bangalore",
      period: "Mar 2024 - Mar 2026",
      points: [
        "Built and maintained 10 data processing pipelines using Python, PySpark, SQL, Azure Data Factory, and Databricks.",
        "Architected ETL/ELT processes to process 5GB of data daily with optimized transformations and pipeline design.",
        "Supported release activities and production-readiness checks through validation, coordination, and output verification."
      ]
    },
    {
      title: "Graduate Consultant",
      company: "Arcadis",
      location: "Bangalore",
      period: "May 2022 - Mar 2024",
      points: [
        "Developed custom UDFs, SQL procedures, and Spark transformation logic for scalable data processing.",
        "Debugged complex data scripts and improved operational stability for large-volume datasets.",
        "Created reusable analytical and transformation components for easier testing and workflow evolution."
      ]
    },
    {
      title: "Trainee Software Engineer",
      company: "Mantra Labs",
      location: "Bangalore",
      period: "Jul 2021 - Apr 2022",
      points: ["Developed responsive React.js web application components with maintainable engineering practices."]
    },
    {
      title: "Data Science Intern",
      company: "GO-MMT Group",
      location: "Bangalore",
      period: "Jan 2021 - Jul 2021",
      points: ["Built Django UI components, validations, APIs, and SQL/Spark workflows for application and data migration needs."]
    }
  ],
  certifications: [
    "Knowledge Badge - Azure Databricks Platform Architect",
    "Databricks Fundamentals Academy Accreditation",
    "Databricks AI Agent Fundamentals Academy Accreditation",
    "MCA Awards 2023 - Technology Transformation category selection"
  ],
  education: "Bachelor of Engineering, Electronics and Communication Engineering - Birla Institute of Technology, Ranchi"
} as const;

export type Profile = typeof profile;
