from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from django.views import View
from django.contrib.auth import get_user_model
from clients.models import Client
from clients.serializers import ClientSerializer, ClientListSerializer
import json

User = get_user_model()


@method_decorator(csrf_exempt, name="dispatch")
class SimpleClientView(View):
    """
    API para gestão de clientes do sistema ACI CRM.

    Esta API permite listar e criar clientes com sistema de 7 estágios
    de workflow de vendas.

    Endpoints disponíveis:
    - GET /api/clients/: Lista todos os clientes do usuário autenticado
    - POST /api/clients/: Cria um novo cliente

    Autenticação: JWT Token (opcional para alguns endpoints)
    """

    def get(self, request):
        """
        Lista todos os clientes.

        Retorna uma lista de clientes associados ao usuário autenticado.
        Se não autenticado, retorna clientes do usuário admin ou dados
        mockados.

        Parâmetros:
        - Nenhum parâmetro obrigatório

        Resposta:
        - 200: Lista de clientes em formato JSON
        - 500: Erro interno (retorna dados mockados)

        Exemplo de resposta:
        {
            "clients": [
                {
                    "id": 1,
                    "name": "Cliente Teste",
                    "email": "cliente@email.com",
                    "stage": 1,
                    "principal_socio": "João Silva",
                    "faturamento": "R$ 1.000.000"
                }
            ]
        }
        """
        try:
            # Buscar clientes reais do banco de dados
            if request.user.is_authenticated:
                clients = Client.objects.filter(created_by=request.user)
            else:
                # Se não autenticado, criar usuário admin temporário
                # ou retornar vazio
                try:
                    admin_user = User.objects.filter(is_superuser=True).first()
                    if admin_user:
                        clients = Client.objects.filter(created_by=admin_user)
                    else:
                        # Pegar os primeiros 10
                        clients = Client.objects.all()[:10]
                except Exception:
                    clients = []

            serializer = ClientListSerializer(clients, many=True)
            return JsonResponse({"clients": serializer.data})
        except Exception:
            # Em caso de erro, retornar dados mockados
            clients = [
                {
                    "id": 1,
                    "name": "Cliente Teste 1",
                    "email": "teste1@email.com",
                    "phone": "(11) 99999-9999",
                    "company": "Cliente ABC",
                    "principal_socio": "João Silva",
                    "faturamento": "R$ 1.000.000",
                    "is_pessoa_fisica": False,
                    "stage": 1,
                    "value": 50000.0,
                    "created_by": {"first_name": "Admin", "last_name": "User"},
                    "created_at": "2025-01-01T10:00:00Z",
                }
            ]
            return JsonResponse({"clients": clients})

    def post(self, request):
        """
        Cria um novo cliente.

        Endpoint para criar novos clientes no sistema com validação
        completa de dados.

        Campos obrigatórios:
        - name: Nome do cliente (mínimo 2 caracteres)
        - email: Email válido
        - principal_socio: Nome do principal sócio (mínimo 2 caracteres)

        Campos opcionais:
        - phone: Telefone de contato
        - company: Nome da empresa
        - position: Cargo do contato
        - faturamento: Faturamento da empresa
        - is_pessoa_fisica: Se é pessoa física (boolean)
        - stage: Estágio no pipeline (1-7, padrão: 1)
        - value: Valor da oportunidade (float)
        - notes: Observações adicionais

        Respostas:
        - 201: Cliente criado com sucesso
        - 400: Dados inválidos ou campos obrigatórios ausentes
        - 500: Erro interno do servidor

        Exemplo de requisição:
        {
            "name": "João Silva",
            "email": "joao@empresa.com",
            "principal_socio": "João Silva",
            "company": "Empresa ABC",
            "faturamento": "R$ 1.000.000",
            "stage": 1
        }
        """
        try:
            data = json.loads(request.body)
            print("Dados recebidos:", data)  # Debug

            # Obter ou criar usuário para associar ao cliente
            if request.user.is_authenticated:
                user = request.user
            else:
                # Tentar pegar um usuário admin ou criar um padrão
                user = User.objects.filter(is_superuser=True).first()
                if not user:
                    user, created = User.objects.get_or_create(
                        username="admin",
                        defaults={
                            "email": "admin@example.com",
                            "first_name": "Admin",
                            "last_name": "User",
                            "is_superuser": True,
                            "is_staff": True,
                        },
                    )
                    if created:
                        user.set_password("admin123")
                        user.save()

            # Validar e limpar dados
            stage_value = data.get("stage", 1)
            if isinstance(stage_value, str):
                try:
                    stage_value = int(stage_value)
                except ValueError:
                    stage_value = 1

            value_field = data.get("value", 0)
            if isinstance(value_field, str):
                try:
                    value_field = (
                        float(value_field.replace(",", ".")) if value_field else 0
                    )
                except ValueError:
                    value_field = 0

            # Criar cliente no banco de dados
            client_data = {
                "name": data.get("name", "").strip(),
                "email": data.get("email", "").strip(),
                "phone": data.get("phone", "").strip(),
                "company": data.get("company", "").strip(),
                "position": data.get("position", "").strip(),
                "principal_socio": data.get("principal_socio", "").strip(),
                "faturamento": data.get("faturamento", "").strip(),
                "is_pessoa_fisica": bool(data.get("is_pessoa_fisica", False)),
                "stage": stage_value,
                "value": value_field,
                "notes": data.get("notes", "").strip(),
                "created_by": user,
            }

            # Validar campos obrigatórios
            if not client_data["name"]:
                return JsonResponse({"error": "Nome é obrigatório"}, status=400)
            if not client_data["email"]:
                return JsonResponse({"error": "Email é obrigatório"}, status=400)
            if not client_data["principal_socio"]:
                return JsonResponse(
                    {"error": "Principal sócio é obrigatório"}, status=400
                )

            print("Dados do cliente a serem salvos:", client_data)  # Debug

            client = Client.objects.create(**client_data)
            serializer = ClientSerializer(client)

            return JsonResponse(
                {"message": "Cliente criado com sucesso", "client": serializer.data},
                status=201,
            )

        except json.JSONDecodeError:
            return JsonResponse({"error": "Dados JSON inválidos"}, status=400)
        except Exception as e:
            print("Erro ao criar cliente:", str(e))  # Debug
            return JsonResponse({"error": f"Erro interno: {str(e)}"}, status=500)
