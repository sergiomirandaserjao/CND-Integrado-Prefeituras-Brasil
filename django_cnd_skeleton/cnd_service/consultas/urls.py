from django.urls import path
from .views import ConsultaCreateView, ConsultaStatusView, DownloadView, LogsView

urlpatterns = [
    path('cnd/<str:cidade>/', ConsultaCreateView.as_view(), name='consultar'),
    path('status/<int:pk>/', ConsultaStatusView.as_view(), name='status'),
    path('download/<int:pk>/', DownloadView.as_view(), name='download'),
    path('logs/', LogsView.as_view(), name='logs'),
]
