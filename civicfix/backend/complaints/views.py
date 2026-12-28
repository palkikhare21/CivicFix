
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser
from django.shortcuts import get_object_or_404

from .models import Complaint
from .serializers import ComplaintSerializer, AdminComplaintSerializer
from .permissions import IsAdminRole


class ComplaintListCreateView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    # Get all complaints submitted by the logged-in citizen
    def get(self, request):
        complaints = Complaint.objects.filter(
            citizen=request.user
        ).order_by('-created_at')

        serializer = ComplaintSerializer(complaints, many=True)
        return Response(serializer.data)

    # Submit a new complaint with optional image
    def post(self, request):
        serializer = ComplaintSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(citizen=request.user)

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class ComplaintDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        complaint = get_object_or_404(
            Complaint,
            pk=pk,
            citizen=request.user
        )

        serializer = ComplaintSerializer(complaint)
        return Response(serializer.data)


class AdminComplaintListView(APIView):
    permission_classes = [IsAdminRole]

    def get(self, request):
        complaints = Complaint.objects.all().order_by('-created_at')

        serializer = AdminComplaintSerializer(
            complaints,
            many=True
        )

        return Response(serializer.data)


class AdminComplaintStatusView(APIView):
    permission_classes = [IsAdminRole]

    def patch(self, request, pk):
        complaint = get_object_or_404(Complaint, pk=pk)

        serializer = AdminComplaintSerializer(
            complaint,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

