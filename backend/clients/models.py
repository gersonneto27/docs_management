from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class Client(models.Model):
    """Client model"""

    STAGE_CHOICES = [
        (1, "Apresentação ACI"),
        (2, "Coleta de Documentos"),
        (3, "Acompanhar processo"),
        (4, "Emissão RT-ACI"),
        (5, "Emissão TI"),
        (6, "Emissão ITS"),
        (7, "Contratação"),
    ]

    name = models.CharField(max_length=200, verbose_name="Nome")
    email = models.EmailField(verbose_name="Email")
    phone = models.CharField(max_length=20, blank=True, verbose_name="Telefone")
    company = models.CharField(max_length=200, blank=True, verbose_name="Empresa")
    position = models.CharField(max_length=100, blank=True, verbose_name="Cargo")
    principal_socio = models.CharField(
        max_length=200, blank=True, verbose_name="Principal Sócio"
    )
    faturamento = models.CharField(
        max_length=100, blank=True, verbose_name="Faturamento"
    )
    is_pessoa_fisica = models.BooleanField(
        default=False, verbose_name="É Pessoa Física"
    )
    stage = models.IntegerField(
        choices=STAGE_CHOICES, default=1, verbose_name="Estágio"
    )
    value = models.DecimalField(
        max_digits=10, decimal_places=2, default=0, verbose_name="Valor"
    )
    notes = models.TextField(blank=True, verbose_name="Observações")
    created_by = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="clients",
        verbose_name="Criado por",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Criado em")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Atualizado em")

    def __str__(self):
        return f"{self.name} - {self.get_stage_display()}"

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Cliente"
        verbose_name_plural = "Clientes"


class ClientActivity(models.Model):
    """Client activity log"""

    ACTIVITY_TYPES = [
        ("call", "Ligação"),
        ("email", "Email"),
        ("meeting", "Reunião"),
        ("proposal", "Proposta"),
        ("note", "Anotação"),
    ]

    client = models.ForeignKey(
        Client,
        on_delete=models.CASCADE,
        related_name="activities",
        verbose_name="Cliente",
    )
    activity_type = models.CharField(
        max_length=20, choices=ACTIVITY_TYPES, verbose_name="Tipo"
    )
    title = models.CharField(max_length=200, verbose_name="Título")
    description = models.TextField(verbose_name="Descrição")
    created_by = models.ForeignKey(
        User, on_delete=models.CASCADE, verbose_name="Criado por"
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Criado em")

    def __str__(self):
        return f"{self.client.name} - {self.title}"

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Atividade do Cliente"
        verbose_name_plural = "Atividades dos Clientes"
