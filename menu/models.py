from django.db import models

class Categoria(models.Model):
    nombre = models.CharField(max_length=120)
    descripcion = models.TextField(blank=True)
    imagen = models.ImageField(upload_to='categorias/', null=True, blank=True)

    def __str__(self):
        return self.nombre

class Producto(models.Model):
    categoria = models.ForeignKey(Categoria, on_delete=models.CASCADE, related_name='productos')
    plato = models.CharField(max_length=200)
    precio = models.DecimalField(max_digits=8, decimal_places=2)
    disponibilidad = models.BooleanField(default=True)
    tipo = models.CharField(max_length=80, blank=True)
    imagen = models.ImageField(upload_to='productos/', null=True, blank=True)

    def __str__(self):
        return self.plato
