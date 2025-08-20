from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from clients.models import Client, ClientActivity
from companies.models import Company

User = get_user_model()


class Command(BaseCommand):
    help = "Create sample data for development"

    def handle(self, *args, **options):
        # Create admin user if not exists
        admin_user, created = User.objects.get_or_create(
            email="admin@aci.com.br",
            defaults={
                "username": "admin",
                "first_name": "Admin",
                "last_name": "Sistema",
                "is_superuser": True,
                "is_staff": True,
            },
        )

        if created:
            admin_user.set_password("admin123")
            admin_user.save()
            self.stdout.write(f"Admin user created: {admin_user.email}")

        # Create sample user
        sample_user, created = User.objects.get_or_create(
            email="user@aci.com.br",
            defaults={
                "username": "user",
                "first_name": "Usuário",
                "last_name": "Teste",
            },
        )

        if created:
            sample_user.set_password("user123")
            sample_user.save()
            self.stdout.write(f"Sample user created: {sample_user.email}")

        # Create sample companies
        companies_data = [
            {
                "name": "Tech Solutions Ltda",
                "cnpj": "12.345.678/0001-90",
                "email": "contato@techsolutions.com.br",
                "phone": "(11) 98765-4321",
                "website": "https://techsolutions.com.br",
                "size": "medium",
                "industry": "Tecnologia",
                "description": "Empresa de soluções tecnológicas",
            },
            {
                "name": "Marketing Digital Plus",
                "cnpj": "98.765.432/0001-10",
                "email": "hello@marketingplus.com.br",
                "phone": "(11) 91234-5678",
                "website": "https://marketingplus.com.br",
                "size": "small",
                "industry": "Marketing",
                "description": "Agência de marketing digital",
            },
        ]

        for company_data in companies_data:
            company, created = Company.objects.get_or_create(
                email=company_data["email"],
                defaults={**company_data, "created_by": admin_user},
            )
            if created:
                self.stdout.write(f"Company created: {company.name}")

        # Create sample clients
        clients_data = [
            {
                "name": "João Silva",
                "email": "joao.silva@empresa.com.br",
                "phone": "(11) 99876-5432",
                "company": "Empresa ABC",
                "position": "Gerente de TI",
                "stage": "qualified",
                "value": 15000.00,
                "notes": "Cliente interessado em migração para nuvem",
            },
            {
                "name": "Maria Santos",
                "email": "maria.santos@corp.com.br",
                "phone": "(11) 98765-1234",
                "company": "Corporação XYZ",
                "position": "Diretora Comercial",
                "stage": "proposal",
                "value": 25000.00,
                "notes": "Proposta enviada, aguardando retorno",
            },
            {
                "name": "Pedro Oliveira",
                "email": "pedro@startup.com.br",
                "phone": "(11) 97654-3210",
                "company": "Startup Inovadora",
                "position": "CEO",
                "stage": "lead",
                "value": 8000.00,
                "notes": "Primeiro contato via LinkedIn",
            },
        ]

        for client_data in clients_data:
            client, created = Client.objects.get_or_create(
                email=client_data["email"],
                defaults={**client_data, "created_by": admin_user},
            )
            if created:
                self.stdout.write(f"Client created: {client.name}")

                # Create sample activities for each client
                activities = [
                    {
                        "activity_type": "call",
                        "title": "Ligação inicial",
                        "description": "Primeiro contato com o cliente para entender necessidades",
                    },
                    {
                        "activity_type": "email",
                        "title": "Envio de proposta",
                        "description": "Proposta comercial enviada por email",
                    },
                ]

                for activity_data in activities:
                    ClientActivity.objects.create(
                        client=client, created_by=admin_user, **activity_data
                    )

        self.stdout.write(self.style.SUCCESS("Sample data created successfully!"))
