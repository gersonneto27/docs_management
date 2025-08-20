# ACI - Sistema de Gestão de Clientes

Sistema completo de gestão de clientes com backend Django REST API e frontend Next.js, totalmente containerizado com Docker.

## 🏗️ Arquitetura

### Stack Completa

- **Backend**: Django 5.0.7 + Django REST Framework 3.15.2
- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS
- **Banco de Dados**: PostgreSQL 15
- **Cache**: Redis 7
- **Containerização**: Docker + Docker Compose
- **Autenticação**: JWT + Django Admin
- **Documentação**: Swagger/OpenAPI (protegida por autenticação)

## 🚀 Início Rápido

### Pré-requisitos

- Docker e Docker Compose
- Git

### 1. Clone e Execute

```bash
git clone <repository-url>
cd app_aci_5

# Setup completo com um comando
make setup
```

> 📋 **Primeira vez?** Veja o [Guia de Primeira Execução](PRIMEIRA_EXECUCAO.md) para instruções detalhadas.

### 2. Acesse as Aplicações

- **Frontend**: http://localhost:3000 (desenvolvimento local)
- **Backend API**: http://localhost:8000
- **Admin Panel**: http://localhost:8000/admin/
- **API Docs (Swagger)**: http://localhost:8000/api/docs/ (requer login admin)

**Credenciais padrão**: admin / admin123

## � Estrutura do Projeto

```
app_aci_5/
├── backend/                    # Django REST API
│   ├── core/                   # Configurações principais
│   ├── accounts/               # Gestão de usuários
│   ├── clients/                # Gestão de clientes
│   └── requirements.txt        # Dependências Python
│
├── frontend/                   # Next.js Frontend
│   ├── app/                    # App Router
│   ├── components/             # Componentes React
│   ├── lib/                    # Utilitários e API
│   └── package.json            # Dependências Node.js
│
├── docker-compose.yml          # Produção
├── docker-compose.dev.yml      # Desenvolvimento
├── Dockerfile.backend          # Container Django
├── Dockerfile.frontend         # Container Next.js
├── Makefile                    # Comandos utilitários
└── setup.sh                    # Script de inicialização
```

### Backend (Django)

```bash
# Executar migrações
docker compose -f docker-compose.dev.yml exec backend python manage.py migrate

# Criar superusuário
docker compose -f docker-compose.dev.yml exec backend python manage.py createsuperuser

# Shell do Django
docker compose -f docker-compose.dev.yml exec backend python manage.py shell

# Acessar container
docker compose -f docker-compose.dev.yml exec backend bash
```

### Frontend (Next.js)

O frontend roda automaticamente nos containers. Para desenvolvimento local:

```bash
cd frontend

# Instalar dependências
pnpm install

# Desenvolvimento local (alternativo)
pnpm dev
```

## 🐳 Configuração Docker

### Ambientes Disponíveis

1. **Desenvolvimento** (`docker-compose.dev.yml`)

   - Hot reload ativado
   - Volumes montados para desenvolvimento
   - Debug habilitado
   - Logs detalhados

2. **Produção** (`docker-compose.yml`)
   - Otimizado para performance
   - Sem volumes de desenvolvimento
   - Configurações de segurança

### Serviços

- **db**: PostgreSQL 15 com dados persistentes
- **redis**: Redis 7 para cache
- **backend**: Django API com autoreload
- **frontend**: Next.js com hot reload (dev only)

## 📚 API e Documentação

### Endpoints Principais

```bash
# Autenticação
POST /api/auth/login/
POST /api/auth/register/
POST /api/auth/refresh/
GET  /api/auth/me/

# Clientes
GET    /api/clients/
POST   /api/clients/
GET    /api/clients/{id}/
PUT    /api/clients/{id}/
DELETE /api/clients/{id}/
GET    /api/clients/stats/

# Empresas
GET    /api/companies/
POST   /api/companies/
GET    /api/companies/{id}/
PUT    /api/companies/{id}/
DELETE /api/companies/{id}/
```

### Swagger Protegido

A documentação Swagger está protegida e requer autenticação:

1. Acesse: http://localhost:8000/admin/
2. Faça login com usuário admin
3. Acesse: http://localhost:8000/api/docs/

## 🔒 Segurança

- **JWT Authentication**: Tokens seguros para API
- **Django Admin Protected**: Swagger acessível apenas para staff
- **CORS Configurado**: Apenas origens permitidas
- **Validação de Dados**: Serializers robustos
- **Environment Variables**: Configurações sensíveis em .env

## 🗃️ Funcionalidades

### Backend API

- ✅ **Autenticação JWT** completa com refresh tokens
- ✅ **CRUD de Clientes** com filtros avançados e paginação
- ✅ **Sistema de Estágios** para pipeline de vendas
- ✅ **Gestão de Atividades** por cliente
- ✅ **Relatórios e Estatísticas** em tempo real
- ✅ **API RESTful** totalmente documentada
- ✅ **Swagger Protegido** com autenticação Django Admin
- ✅ **Validação Robusta** com Django REST Framework

### Frontend React

- ✅ **Interface Moderna** com Tailwind CSS + Shadcn/ui
- ✅ **Autenticação Integrada** com contexto React
- ✅ **Lista de Clientes** com busca e filtros
- ✅ **Formulários Validados** com React Hook Form + Zod
- ✅ **Componentes Reutilizáveis** e tipados com TypeScript
- ✅ **Responsivo** para desktop e mobile
- ✅ **Dark/Light Mode** com persistência

### Infraestrutura

- ✅ **Docker Compose** para desenvolvimento e produção
- ✅ **PostgreSQL** com dados persistentes
- ✅ **Redis** para cache e sessões
- ✅ **Health Checks** para monitoramento
- ✅ **Hot Reload** para desenvolvimento ágil
- ✅ **Environment Variables** para configuração flexível

## � Variáveis de Ambiente

### Backend (.env)

```env
DEBUG=True
SECRET_KEY=django-insecure-docker-development-key
DATABASE_URL=postgresql://aci_user:aci_password@db:5432/aci_db
REDIS_URL=redis://redis:6379/0
ALLOWED_HOSTS=localhost,127.0.0.1,backend,0.0.0.0
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://frontend:3000
LOGIN_URL=/admin/login/
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_DEBUG=true
```

## 🚧 Próximos Passos

- [ ] Adicionar testes automatizados (pytest + Jest)
- [ ] Implementar sistema de notificações
- [ ] Dashboard com gráficos e métricas
- [ ] Integração com APIs externas
- [ ] Sistema de backup automatizado
- [ ] Deploy com CI/CD

## 🐛 Troubleshooting

### Problemas Comuns

1. **Porta já em uso**

   ```bash
   # Verificar processos nas portas
   lsof -i :8000
   lsof -i :3000
   lsof -i :5432
   ```

2. **Containers não iniciam**

   ```bash
   # Rebuild completo
   make rebuild

   # Verificar logs
   make logs
   ```

3. **Problemas de permissão**

   ```bash
   # Limpar volumes
   docker compose down -v
   make setup
   ```

4. **Frontend não conecta com backend**
   - Verificar se backend está rodando: http://localhost:8000
   - Verificar variáveis de ambiente no frontend
   - Verificar CORS no backend

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).
