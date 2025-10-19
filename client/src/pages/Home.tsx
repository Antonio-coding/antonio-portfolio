import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail, Phone, ExternalLink, Code2, Database, Cloud, Zap } from "lucide-react";

export default function Home() {
  const skills = {
    "Linguagens & Frameworks": [
      "C#", ".NET", "JavaScript", "TypeScript", "Node.js", "React", "Angular", "Next.js", "Spring Boot", "Python", "FastAPI", "Django", "React Native", "Expo", "Express.js"
    ],
    "Bancos de Dados": [
      "MS SQL Server", "MySQL", "PostgreSQL", "MongoDB", "Drizzle ORM", "Neon"
    ],
    "APIs & Integrações": [
      "REST APIs", "OAuth2", "JWT", "FCM", "OneSignal", "OpenAI SDKs"
    ],
    "Ferramentas & DevOps": [
      "Git", "GitHub", "Docker", "AWS", "Render", "CI/CD", "GitHub Actions", "Jenkins", "Figma", "Agile/Scrum"
    ]
  };

  const experience = [
    {
      title: "Pesquisador PIBIC",
      company: "Universidade Católica de Pernambuco",
      period: "Dez 2023 – Presente",
      location: "Recife, Brasil",
      highlights: [
        "Desenvolveu aplicações web com integração de chatbots inteligentes para saúde",
        "Análise comparativa de desempenho entre PWAs e apps Android nativos",
        "Coautor de 2 artigos científicos sobre integração de chatbots"
      ]
    },
    {
      title: "Freelance Web & Mobile Developer",
      company: "Autônomo",
      period: "Set 2022 – Presente",
      location: "Remoto",
      highlights: [
        "Desenvolveu aplicações cross-platform com React Native, Expo e Node.js",
        "Criou APIs REST com Python (FastAPI, Django) e Node.js (Express)",
        "Integração com PostgreSQL, SQL Server e implementação de Docker",
        "Experiências com AI-driven features usando OpenAI APIs e Vercel AI SDK"
      ]
    },
    {
      title: "Arquiteto & Fundador",
      company: "ATN Arquitetura",
      period: "Jan 2020 – Ago 2022",
      location: "São José do Egito, Brasil",
      highlights: [
        "Liderou projetos arquitetônicos residenciais e comerciais",
        "Desenvolveu habilidades em gerenciamento de projetos e resolução de problemas"
      ]
    }
  ];

  const education = [
    {
      degree: "Tecnólogo em Sistemas para Internet (Engenharia de Software)",
      school: "Universidade Católica de Pernambuco (UNICAP)",
      period: "Jan 2023 – Jun 2025"
    },
    {
      degree: "Bacharelado em Arquitetura e Urbanismo",
      school: "Faculdade Damas",
      period: "2013 – 2019"
    }
  ];

  const certifications = [
    "Versionamento de Código com Git e GitHub — DIO",
    "Fundamentos de Python — DIO",
    "Desenvolvimento Backend com Django — Alura",
    "Introdução à Computação em Nuvem (AWS Cloud Practitioner Essentials) — AWS Academy"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-slate-200">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-slate-900">Antonio Thiago Neto</div>
          <div className="flex gap-2 md:gap-4">
            <Button variant="ghost" size="sm" asChild>
              <a href="#sobre" className="text-slate-600 hover:text-slate-900">Sobre</a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href="#habilidades" className="text-slate-600 hover:text-slate-900">Habilidades</a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href="#experiencia" className="text-slate-600 hover:text-slate-900">Experiência</a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href="#contato" className="text-slate-600 hover:text-slate-900">Contato</a>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Engenheiro de Software Full-Stack
              </h1>
              <p className="text-lg text-slate-600 mb-6">
                Especialista em desenvolvimento web e mobile com 3+ anos de experiência. Apaixonado por criar soluções escaláveis e inovadoras com .NET, Python, React e React Native.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <Badge variant="secondary" className="text-sm">Full-Stack</Badge>
                <Badge variant="secondary" className="text-sm">Mobile Development</Badge>
                <Badge variant="secondary" className="text-sm">Backend Engineer</Badge>
                <Badge variant="secondary" className="text-sm">AI Integration</Badge>
              </div>
              <div className="flex gap-3">
                <Button asChild>
                  <a href="mailto:atn.coding@gmail.com" className="flex items-center gap-2">
                    <Mail size={18} />
                    Enviar Email
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://www.linkedin.com/in/antonio-thiago-neto-b4694524b/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <Linkedin size={18} />
                    LinkedIn
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://github.com/Antonio-coding" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <Github size={18} />
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full blur-2xl opacity-30"></div>
                <img
                  src="/profile.png"
                  alt="Antonio Thiago Neto"
                  className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-2xl border-4 border-white"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Sobre Mim</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code2 className="text-blue-600" />
                  Desenvolvedor Full-Stack
                </CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600">
                Com mais de 3 anos de experiência em desenvolvimento full-stack, tenho expertise em .NET, C#, JavaScript, Python e frameworks modernos como React, Next.js e React Native. Trabalho em ambientes ágeis e sigo boas práticas de desenvolvimento.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="text-amber-600" />
                  Especialista em Backend
                </CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600">
                Especializado em desenvolvimento backend com Python (FastAPI, Django) e Node.js (Express). Experiência em design de APIs REST, integração com bancos de dados relacionais e implementação de CI/CD.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="text-green-600" />
                  Arquitetura de Dados
                </CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600">
                Proficiente em design de bancos de dados com PostgreSQL, SQL Server e MySQL. Experiência em otimização de queries, modelagem de dados e implementação de padrões de persistência.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cloud className="text-purple-600" />
                  DevOps & Cloud
                </CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600">
                Conhecimento em AWS, Docker e ambientes conteinerizados. Experiência com CI/CD (GitHub Actions, Jenkins) e implantação em plataformas como Render e AWS.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="habilidades" className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">Habilidades Técnicas</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <Card key={category}>
                <CardHeader>
                  <CardTitle className="text-lg">{category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <Badge key={skill} variant="default" className="bg-blue-600 hover:bg-blue-700">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experiencia" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">Experiência Profissional</h2>
          <div className="space-y-6">
            {experience.map((job, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{job.title}</CardTitle>
                      <CardDescription className="text-base mt-1">{job.company}</CardDescription>
                    </div>
                    <div className="text-right text-sm text-slate-500">
                      <p>{job.period}</p>
                      <p>{job.location}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {job.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-3 text-slate-600">
                        <span className="text-blue-600 font-bold mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">Formação Acadêmica</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {education.map((edu, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{edu.degree}</CardTitle>
                  <CardDescription>{edu.school}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">{edu.period}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <h3 className="text-2xl font-bold text-slate-900 mb-6">Certificações e Cursos</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <Card key={index} className="bg-white">
                <CardContent className="pt-6">
                  <p className="text-slate-600 flex items-start gap-3">
                    <span className="text-green-600 font-bold mt-1">✓</span>
                    {cert}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">Entre em Contato</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-slate-600 mb-8">
                Estou sempre aberto a novas oportunidades, projetos interessantes e colaborações. Sinta-se à vontade para entrar em contato comigo através de qualquer um dos canais abaixo.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Mail className="text-blue-600" size={24} />
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <a href="mailto:atn.coding@gmail.com" className="text-blue-600 hover:underline">
                      atn.coding@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-blue-600" size={24} />
                  <div>
                    <p className="font-semibold text-slate-900">Telefone</p>
                    <a href="tel:+5581979016444" className="text-blue-600 hover:underline">
                      +55 (81) 97901-6444
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Linkedin className="text-blue-600" size={24} />
                  <div>
                    <p className="font-semibold text-slate-900">LinkedIn</p>
                    <a href="https://www.linkedin.com/in/antonio-thiago-neto-b4694524b/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-2">
                      Meu Perfil <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Github className="text-blue-600" size={24} />
                  <div>
                    <p className="font-semibold text-slate-900">GitHub</p>
                    <a href="https://github.com/Antonio-coding" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-2">
                      Meus Projetos <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <img
                src="/coding-bg.png"
                alt="Desenvolvedor programando"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-400">
            © 2025 Antonio Thiago Neto. Todos os direitos reservados.
          </p>
          <p className="text-slate-500 mt-2">
            Desenvolvido com React, Tailwind CSS e ❤️
          </p>
        </div>
      </footer>
    </div>
  );
}

