from django.urls import path
from . import views

urlpatterns = [
    path('todos/', views.TodoListCreateView.as_view(), name='todo-list-create'),
    path('todos/stats/', views.stats, name='todo-stats'),
    path('todos/bulk-delete/', views.bulk_delete, name='todo-bulk-delete'),
    path('todos/bulk-complete/', views.bulk_complete, name='todo-bulk-complete'),
    path('todos/<int:pk>/', views.TodoDetailView.as_view(), name='todo-detail'),
]
