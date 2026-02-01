from django.shortcuts import render, redirect
from .models import ContactRequest

def home(request):
    return render(request, "index.html")

def about(request):
    return render(request, "about-detail.html")

def services(request):
    return render(request, "services-detail.html")

def contact_submit(request):
    if request.method == "POST":
        ContactRequest.objects.create(
            full_name=request.POST.get("full_name"),
            phone=request.POST.get("phone"),
            message=request.POST.get("message"),
        )
        return redirect("/")

    return redirect("/")
