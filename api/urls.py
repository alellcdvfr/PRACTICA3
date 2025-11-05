from django.urls import path, include
from rest_framework import routers
from .views import CategoriaViewSet, PlatoViewSet

router = routers.DefaultRouter()
router.register(r'categorias', CategoriaViewSet)
router.register(r'platos', PlatoViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
