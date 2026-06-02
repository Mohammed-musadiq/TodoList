from rest_framework import generics, filters, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Todo
from .serializers import TodoSerializer


class TodoListCreateView(generics.ListCreateAPIView):
    """
    GET  /api/todos/       — list all todos (supports ?completed=true/false&priority=low/medium/high)
    POST /api/todos/       — create a new todo
    """
    queryset = Todo.objects.all()
    serializer_class = TodoSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'description']
    ordering_fields = ['created_at', 'due_date', 'priority']

    def get_queryset(self):
        qs = super().get_queryset()
        completed = self.request.query_params.get('completed')
        priority = self.request.query_params.get('priority')
        if completed is not None:
            qs = qs.filter(completed=completed.lower() == 'true')
        if priority:
            qs = qs.filter(priority=priority)
        return qs


class TodoDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    GET    /api/todos/<id>/  — retrieve a todo
    PATCH  /api/todos/<id>/  — partial update (e.g. toggle completed)
    PUT    /api/todos/<id>/  — full update
    DELETE /api/todos/<id>/  — delete a todo
    """
    queryset = Todo.objects.all()
    serializer_class = TodoSerializer
    http_method_names = ['get', 'put', 'patch', 'delete']


@api_view(['POST'])
def bulk_delete(request):
    """
    POST /api/todos/bulk-delete/  — delete multiple todos by id list
    Body: { "ids": [1, 2, 3] }
    """
    ids = request.data.get('ids', [])
    deleted_count, _ = Todo.objects.filter(id__in=ids).delete()
    return Response({'deleted': deleted_count}, status=status.HTTP_200_OK)


@api_view(['PATCH'])
def bulk_complete(request):
    """
    PATCH /api/todos/bulk-complete/  — mark multiple todos as completed
    Body: { "ids": [1, 2, 3], "completed": true }
    """
    ids = request.data.get('ids', [])
    completed = request.data.get('completed', True)
    updated = Todo.objects.filter(id__in=ids).update(completed=completed)
    return Response({'updated': updated}, status=status.HTTP_200_OK)


@api_view(['GET'])
def stats(request):
    """
    GET /api/todos/stats/  — return summary statistics
    """
    total = Todo.objects.count()
    completed = Todo.objects.filter(completed=True).count()
    return Response({
        'total': total,
        'completed': completed,
        'pending': total - completed,
        'by_priority': {
            'low': Todo.objects.filter(priority='low').count(),
            'medium': Todo.objects.filter(priority='medium').count(),
            'high': Todo.objects.filter(priority='high').count(),
        }
    })
