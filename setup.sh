#!/bin/bash

# ACI CRM Setup Script
echo "🚀 Configurando ACI CRM..."

# Verificar se Docker está instalado
if ! command -v docker &> /dev/null; then
    echo "❌ Docker não encontrado. Por favor, instale o Docker primeiro."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose não encontrado. Por favor, instale o Docker Compose primeiro."
    exit 1
fi

# Criar arquivo .env se não existir
if [ ! -f .env ]; then
    echo "📄 Criando arquivo .env..."
    cp .env.example .env
    echo "✅ Arquivo .env criado! Edite as variáveis conforme necessário."
fi

# Parar containers existentes
echo "🛑 Parando containers existentes..."
docker-compose down 2>/dev/null || true

# Construir imagens
echo "🔨 Construindo imagens Docker..."
docker-compose -f docker-compose.dev.yml build

# Iniciar banco de dados
echo "🗄️ Iniciando banco de dados..."
docker-compose -f docker-compose.dev.yml up -d db redis

# Aguardar banco ficar pronto
echo "⏳ Aguardando banco de dados ficar pronto..."
sleep 10

# Iniciar backend
echo "🖥️ Iniciando backend..."
docker-compose -f docker-compose.dev.yml up -d backend

# Aguardar backend ficar pronto
echo "⏳ Aguardando backend ficar pronto..."
sleep 5

# Executar migrações
echo "🔄 Executando migrações do banco de dados..."
docker-compose -f docker-compose.dev.yml exec -T backend python manage.py migrate

# Coletar arquivos estáticos
echo "📁 Coletando arquivos estáticos..."
docker-compose -f docker-compose.dev.yml exec -T backend python manage.py collectstatic --noinput

# Criar superusuário (opcional)
echo ""
echo "👤 Deseja criar um superusuário? (y/N)"
read -r create_superuser
if [[ $create_superuser =~ ^[Yy]$ ]]; then
    docker-compose -f docker-compose.dev.yml exec backend python manage.py createsuperuser
fi

echo ""
echo "✅ Setup concluído!"
echo ""
echo "🌟 Serviços disponíveis:"
echo "   • Backend API: http://localhost:8000"
echo "   • Django Admin: http://localhost:8000/admin"
echo "   • API Docs (Swagger): http://localhost:8000/api/docs"
echo "   • PostgreSQL: localhost:5432"
echo "   • Redis: localhost:6379"
echo ""
echo "📚 Comandos úteis:"
echo "   • make dev          - Iniciar ambiente de desenvolvimento"
echo "   • make logs         - Ver logs dos containers"
echo "   • make shell-backend - Acessar shell do backend"
echo "   • make migrate      - Executar migrações"
echo "   • make help         - Ver todos os comandos disponíveis"
echo ""
echo "🎯 Para adicionar o frontend posteriormente, use:"
echo "   • make prod         - Iniciar ambiente completo com frontend"
