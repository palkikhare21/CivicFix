
from django.urls import path

from .views import (
    ComplaintListCreateView,
    ComplaintDetailView,
    AdminComplaintListView,
    AdminComplaintStatusView
)

urlpatterns = [
    # Citizen APIs
    path('', ComplaintListCreateView.as_view(), name='complaint-list-create'),
    path('<int:pk>/', ComplaintDetailView.as_view(), name='complaint-detail'),

    # Admin APIs
    path('admin/all/', AdminComplaintListView.as_view(), name='admin-complaint-list'),
    path('admin/<int:pk>/status/', AdminComplaintStatusView.as_view(), name='admin-complaint-status'),
]
