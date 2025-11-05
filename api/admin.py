from django.contrib import admin
from .models import Categoria, Plato

@admin.register(Categoria)
class CategoriaAdmin(admin.ModelAdmin):
    list_display = ('id', 'nombre', 'descripcion')
    search_fields = ('nombre',)

@admin.register(Plato)
class PlatoAdmin(admin.ModelAdmin):
    list_display = ('id', 'nombre', 'precio', 'disponible', 'categoria')
    list_filter = ('disponible', 'categoria')
    search_fields = ('nombre',)
