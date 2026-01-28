# chatbot/views.py
from django.shortcuts import render

def chatbot_widget(request):
    return render(request, 'chatbot/widget.html')
