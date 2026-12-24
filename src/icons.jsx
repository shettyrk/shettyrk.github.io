import { Blocks, CodeXml, Database, FileText, Network } from 'lucide-react'
import { FaAws, FaGithub, FaJava } from 'react-icons/fa6'
import {
  SiApachekafka, SiApachemaven, SiCss, SiDocker, SiGit, SiGithubactions, SiGradle, SiHibernate, SiHtml5,
  SiIntellijidea, SiJavascript, SiJira, SiJunit5, SiLinux, SiLiquibase, SiMinio, SiMysql, SiNatsdotio,
  SiPostgresql, SiPostman, SiRabbitmq, SiReact, SiRedis, SiSonarqubeserver, SiSpring, SiSpringboot,
  SiSpringsecurity, SiSwagger,
} from 'react-icons/si'

const icons = {
  'Java 11, 17, 21': FaJava, JavaScript: SiJavascript, SQL: Database,
  'Spring Boot': SiSpringboot, 'Spring MVC': SiSpring, 'Spring Security': SiSpringsecurity, 'Spring Data JPA': SiSpring,
  Hibernate: SiHibernate, 'RESTful APIs': Network, 'Spring Cloud': SiSpring, jOOQ: Database,
  'React.js': SiReact, HTML5: SiHtml5, CSS3: SiCss, MySQL: SiMysql, PostgreSQL: SiPostgresql, Redis: SiRedis,
  RabbitMQ: SiRabbitmq, 'Apache Kafka': SiApachekafka, NATS: SiNatsdotio,
  'AWS EC2': FaAws, 'AWS S3': FaAws, 'Oracle Cloud Infrastructure': Network, Docker: SiDocker, 'Docker Compose': SiDocker,
  'GitHub Actions': SiGithubactions, Linux: SiLinux, JUnit: SiJunit5, Postman: SiPostman, SonarQube: SiSonarqubeserver,
  Git: SiGit, GitHub: FaGithub, 'IntelliJ IDEA': SiIntellijidea, Maven: SiApachemaven, Gradle: SiGradle,
  Swagger: SiSwagger, Liquibase: SiLiquibase, Jira: SiJira, MinIO: SiMinio,
  JasperReports: FileText, 'PDF Generation': FileText, 'Excel Generation': FileText,
}

export function TechIcon({ name, group }) {
  const Icon = icons[name] ?? (group === 'Software Architecture' ? Blocks : CodeXml)
  return <Icon size={18} className="shrink-0 text-accent-ink" aria-hidden="true" />
}
