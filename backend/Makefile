.PHONY: build up down logs shell migrate createsuperuser setup dev clean

build:
	docker compose build

up:
	docker compose up -d

down:
	docker compose down

logs:
	docker compose logs -f

shell:
	docker compose exec backend python manage.py shell

migrate:
	docker compose exec backend python manage.py migrate

createsuperuser:
	docker compose exec backend python manage.py createsuperuser

setup: build up migrate
	@echo "Aguardando backend inicializar..."
	@sleep 10
	docker compose exec backend python manage.py create_sample_data
	@echo "Backend configurado! Acesse http://localhost:8000"
	@echo "Admin: admin@aci.com.br / admin123"

dev:
	docker compose -f docker-compose.yml -f docker-compose.override.yml up

clean:
	docker compose down -v
	docker system prune -f
