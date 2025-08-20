# ACI Backend - Django REST API

Backend em Django REST Framework para o sistema de gestão de clientes ACI.

## Tecnologias

- Django 5.0.7
- Django REST Framework 3.15.2
- PostgreSQL
- Redis (Celery)
- Docker & Docker Compose
- JWT Authentication

## Funcionalidades

- Autenticação JWT
- CRUD de Clientes
- CRUD de Empresas
- Sistema de atividades por cliente
- Relatórios e estatísticas
- API RESTful completa

## Configuração com Docker (Recomendado)

### Pré-requisitos

- Docker
- Docker Compose

### Configuração rápida

1. Clone o repositório e navegue até o diretório backend:

```bash
cd app_aci_5/backend
```

2. Execute o setup completo:

```bash
make setup
```

Isso irá:

- Construir as imagens Docker
- Iniciar PostgreSQL, Redis, Django e Celery
- Executar migrações
- Criar dados de exemplo

3. Acesse a aplicação:

- Backend API: http://localhost:8000
- Admin Panel: http://localhost:8000/admin/
- API Docs (Swagger): http://localhost:8000/api/docs/
- API Docs (ReDoc): http://localhost:8000/api/redoc/
- Login: admin@aci.com.br / admin123

### Comandos úteis

```bash
# Iniciar todos os serviços
make up

# Parar todos os serviços
make down

# Ver logs
make logs

# Acessar shell do Django
make shell

# Executar migrações
make migrate

# Criar superusuário
make createsuperuser

# Reiniciar apenas o backend
make restart-backend

# Limpar tudo (containers e volumes)
make clean
```

### Desenvolvimento

Para desenvolvimento com auto-reload:

```bash
make dev
```

### Serviços incluídos

- **PostgreSQL**: Banco de dados principal
- **Redis**: Cache e broker do Celery
- **Django**: API backend
- **Celery Worker**: Processamento de tarefas em background
- **Celery Beat**: Agendador de tarefas

## Documentação da API

A API possui documentação interativa disponível em dois formatos:

### Swagger UI

Acesse: http://localhost:8000/api/docs/

- Interface interativa para testar endpoints
- Autenticação JWT integrada
- Exemplos de requests e responses

### ReDoc

Acesse: http://localhost:8000/api/redoc/

- Documentação mais limpa e organizada
- Melhor para leitura e referência
- Visualização hierárquica dos endpoints

### Schema OpenAPI

Acesse: http://localhost:8000/api/schema/

- Schema OpenAPI 3.0 em formato JSON
- Para integração com outras ferramentas

## Configuração Local (Alternativa)

### Pré-requisitos

- Python 3.11+
- PostgreSQL
- Redis

### Instalação

1. Clone o repositório
2. Crie o ambiente virtual:

```bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
# ou
venv\Scripts\activate  # Windows
```

3. Instale as dependências:

```bash
pip install -r requirements.txt
```

4. Configure as variáveis de ambiente:

```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

5. Execute as migrações:

```bash
python manage.py migrate
```

6. Crie um superusuário:

```bash
python manage.py createsuperuser
```

7. Execute o servidor:

```bash
python manage.py runserver
```

## API Endpoints

### Autenticação

- `POST /api/auth/login/` - Login
- `POST /api/auth/refresh/` - Refresh token
- `POST /api/auth/register/` - Registro
- `GET /api/auth/me/` - Perfil do usuário

### Clientes

- `GET /api/clients/` - Listar clientes
- `POST /api/clients/` - Criar cliente
- `GET /api/clients/{id}/` - Detalhes do cliente
- `PUT /api/clients/{id}/` - Atualizar cliente
- `DELETE /api/clients/{id}/` - Deletar cliente
- `GET /api/clients/by_stage/` - Clientes por estágio
- `GET /api/clients/stats/` - Estatísticas

### Empresas

- `GET /api/companies/` - Listar empresas
- `POST /api/companies/` - Criar empresa
- `GET /api/companies/{id}/` - Detalhes da empresa
- `PUT /api/companies/{id}/` - Atualizar empresa
- `DELETE /api/companies/{id}/` - Deletar empresa

### Atividades

- `GET /api/activities/` - Listar atividades
- `POST /api/activities/` - Criar atividade

## Estrutura do Projeto

```
backend/
├── core/                 # Configurações principais
├── accounts/            # App de usuários
├── clients/            # App de clientes
├── companies/          # App de empresas
├── static/             # Arquivos estáticos
├── media/              # Uploads
├── requirements.txt    # Dependências
├── docker-compose.yml  # Docker
└── manage.py           # CLI do Django
```
