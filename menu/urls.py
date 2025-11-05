from rest_framework.routers import DefaultRouter
from .views import CategoriaViewSet, ProductoViewSet
from django.urls import path, include

router = DefaultRouter()
router.register(r'categorias', CategoriaViewSet)
router.register(r'productos', ProductoViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
