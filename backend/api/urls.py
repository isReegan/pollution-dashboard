from django.urls import path
from .views import LocationSearchAPIView, AirQualityAPIView

urlpatterns = [
    path('location-search/', LocationSearchAPIView.as_view(), name='location-search'),
    path('air-quality/', AirQualityAPIView.as_view(), name='air-quality'),
]
