import requests
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

class LocationSearchAPIView(APIView):
    """
    Proxy to Open-Meteo Geocoding API.
    GET /api/location-search/?q=London
    """
    def get(self, request):
        query = request.GET.get('q')
        if not query:
            return Response({"error": "Missing 'q' parameter"}, status=status.HTTP_400_BAD_REQUEST)
        
        # Free API, no key required
        url = f"https://geocoding-api.open-meteo.com/v1/search?name={query}&count=1&language=en&format=json"
        
        try:
            res = requests.get(url)
            res.raise_for_status()
            data = res.json()
            
            if "results" not in data or len(data["results"]) == 0:
                return Response([], status=status.HTTP_200_OK)
                
            # Return first matched result
            return Response(data["results"], status=status.HTTP_200_OK)
            
        except requests.RequestException as e:
            return Response({"error": "Failed to fetch from geocoding API"}, status=status.HTTP_502_BAD_GATEWAY)

class AirQualityAPIView(APIView):
    """
    Proxy to Open-Meteo Air Quality API.
    GET /api/air-quality/?lat={lat}&lon={lon}
    """
    def get(self, request):
        lat = request.GET.get('lat')
        lon = request.GET.get('lon')
        
        if not lat or not lon:
            return Response({"error": "Requires 'lat' and 'lon' parameters"}, status=status.HTTP_400_BAD_REQUEST)
            
        # Free API, no key required
        url = (f"https://air-quality-api.open-meteo.com/v1/air-quality?"
               f"latitude={lat}&longitude={lon}&"
               f"current=european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,ozone&"
               f"hourly=pm10,pm2_5")
               
        try:
            res = requests.get(url)
            res.raise_for_status()
            data = res.json()
            
            return Response(data, status=status.HTTP_200_OK)
            
        except requests.RequestException as e:
            return Response({"error": "Failed to fetch air quality data"}, status=status.HTTP_502_BAD_GATEWAY)
