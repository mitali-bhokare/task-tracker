from django.urls import path
from .views import get_tasks, add_task, delete_task

urlpatterns = [
    path('tasks/', get_tasks),
    path('tasks/create/', add_task),
    path('tasks/delete/<int:task_id>/', delete_task),
]
