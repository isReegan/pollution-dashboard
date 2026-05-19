from django.contrib import admin
from django.urls import path, include, re_path
from django.views.generic import TemplateView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
    
    # Catch-all to serve our React SPA frontend, excluding admin, api, and static files
    re_path(r'^(?!admin|api|static).*$', TemplateView.as_view(template_name='index.html')),
]
