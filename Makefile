# ACI CRM Docker Management
.PHONY: help build up down logs shell-backend clean dev setup

# Default target
help: ## Exibe esta mensagem de ajuda
	@echo "ACI CRM - Docker Commands"
	@echo "========================="
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)

# Quick setup
setup: ## Setup inicial completo do projeto
	@echo "🚀 Iniciando setup do ACI CRM..."
	docker compose -f docker compose.dev.yml down
	docker compose -f docker compose.dev.yml up -d --build
	@echo "⏳ Aguardando containers ficarem prontos..."
	sleep 30
	docker compose -f docker compose.dev.yml exec backend python manage.py migrate
	@echo "👤 Criando usuário admin..."
	docker compose -f docker compose.dev.yml exec backend python manage.py shell -c "from django.contrib.auth import get_user_model; User = get_user_model(); User.objects.filter(username='admin').exists() or User.objects.create_superuser('admin', 'admin@test.com', 'admin123')"
	@echo "📝 Criando dados de exemplo..."
	docker compose -f docker compose.dev.yml exec backend python manage.py shell -c "from django.contrib.auth import get_user_model; from clients.models import Client; User = get_user_model(); admin = User.objects.get(username='admin'); Client.objects.count() > 0 or [Client.objects.create(name='João Silva', email='joao@test.com', company='Silva & Co', principal_socio='João Silva', faturamento='1-5M', is_pessoa_fisica=False, stage=1, value=50000, created_by=admin), Client.objects.create(name='Maria Santos', email='maria@test.com', company='Santos LTDA', principal_socio='Maria Santos', faturamento='500K-1M', is_pessoa_fisica=True, stage=2, value=25000, created_by=admin)]"
	@echo "✅ Setup concluído!"
	@echo ""
	@echo "🌐 Acesse:"
	@echo "   Backend:  http://localhost:8000"
	@echo "   Admin:    http://localhost:8000/admin/"
	@echo "   Swagger:  http://localhost:8000/api/docs/ (requer login admin)"
	@echo ""
	@echo "🔐 Login: admin / admin123"
	@echo ""
	@echo "💻 Para o frontend:"
	@echo "   cd frontend && pnpm install && pnpm dev"
	@echo "   Depois acesse: http://localhost:3000"

# Development commands
dev: ## Inicia ambiente de desenvolvimento (backend + db + redis)
	docker compose -f docker compose.dev.yml up -d

dev-build: ## Reconstrói e inicia ambiente de desenvolvimento
	docker compose -f docker compose.dev.yml up -d --build

dev-logs: ## Visualiza logs do ambiente de desenvolvimento
	docker compose -f docker compose.dev.yml logs -f

dev-down: ## Para ambiente de desenvolvimento
	docker compose -f docker compose.dev.yml down

# General commands
build: ## Constrói todas as imagens
	docker compose -f docker compose.dev.yml build

up: ## Inicia todos os serviços
	docker compose -f docker compose.dev.yml up -d

down: ## Para todos os serviços
	docker compose -f docker compose.dev.yml down

logs: ## Visualiza logs de todos os serviços
	docker compose -f docker compose.dev.yml logs -f

# Shell access
shell-backend: ## Acessa shell do container backend
	docker compose -f docker compose.dev.yml exec backend bash

shell-db: ## Acessa shell do PostgreSQL
	docker compose -f docker compose.dev.yml exec db psql -U aci_user -d aci_db

# Database commands
migrate: ## Executa migrações do Django
	docker compose -f docker compose.dev.yml exec backend python manage.py migrate

makemigrations: ## Cria novas migrações do Django
	docker compose -f docker compose.dev.yml exec backend python manage.py makemigrations

collectstatic: ## Coleta arquivos estáticos
	docker compose -f docker compose.dev.yml exec backend python manage.py collectstatic --noinput

createsuperuser: ## Cria superusuário do Django
	docker compose -f docker compose.dev.yml exec backend python manage.py createsuperuser

# Maintenance commands
clean: ## Remove containers, volumes e imagens não utilizados
	docker system prune -f
	docker volume prune -f

reset-db: ## Remove e recria o banco de dados
	docker compose -f docker compose.dev.yml down
	docker volume rm app_aci_5_postgres_data_dev 2>/dev/null || true
	docker compose -f docker compose.dev.yml up -d

# Testing
test: ## Executa testes do backend
	docker compose -f docker compose.dev.yml exec backend python manage.py test

# Status
status: ## Mostra status dos containers
	docker compose -f docker-compose.dev.yml ps

# Frontend commands (local)
frontend-install: ## Instala dependências do frontend
	cd frontend && pnpm install

frontend-dev: ## Roda frontend em modo desenvolvimento
	cd frontend && pnpm dev

frontend-build: ## Builda o frontend
	cd frontend && pnpm build
