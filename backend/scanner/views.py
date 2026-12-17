
import os
import uuid
import zipfile
import logging

from rest_framework.decorators import api_view
from rest_framework.response import Response

from .analyzer import analyze_python_code
logger=logging.getLogger(__name__)

@api_view(['POST'])
def upload_project(request):

    uploaded_file = request.FILES.get('file')

    # Check whether a file was uploaded
    if not uploaded_file:
        return Response({
            "error": "No file was uploaded!"
        }, status=400)

    # Check ZIP extension
    if not uploaded_file.name.lower().endswith('.zip'):
        return Response({
            "error": "Only ZIP files are allowed!"
        }, status=400)

    # Check file size (10 MB maximum)
    if uploaded_file.size > 10 * 1024 * 1024:
        return Response({
            "error": "File size must be less than 10 MB!"
        }, status=400)

    # Save uploaded ZIP file
    upload_folder = os.path.join(
        os.path.dirname(__file__),
        "temp_uploads"
    )

    os.makedirs(upload_folder, exist_ok=True)

    unique_filename = str(uuid.uuid4()) + ".zip"

    file_path = os.path.join(
        upload_folder,
        unique_filename
    )

    with open(file_path, "wb") as destination:
        for chunk in uploaded_file.chunks():
            destination.write(chunk)

    # Check whether it is a valid ZIP archive
    if not zipfile.is_zipfile(file_path):
        os.remove(file_path)

        return Response({
            "error": "Invalid ZIP file!"
        }, status=400)

    # Find and read only Python files
    python_files = []

    with zipfile.ZipFile(file_path, "r") as zip_ref:

        for file_name in zip_ref.namelist():

            if file_name.lower().endswith('.py'):

                with zip_ref.open(file_name) as python_file:

                    source_code = python_file.read().decode(
                        "utf-8",
                        errors="replace"
                    )
                try:
                    findings = analyze_python_code(source_code)
                    
                except Exception:
                    logger.exception("CodeSentinel analysis failed")
                    raise

                python_files.append({
                    "filename": file_name,
                    "source_code": source_code,
                    "findings": findings,
                    "finding_count": len(findings)
                })

    # Return Python files
    return Response({
    "message": "ZIP file uploaded and analyzed successfully!",
    "filename": uploaded_file.name,
    "python_file_count": len(python_files),
    "python_files": python_files,
    "total_findings": sum(
        file["finding_count"] for file in python_files
    )
})


@api_view(['GET'])
def home(request):

    return Response({
        "message": "Welcome to CodeSentinel API!",
        "status": "Backend working successfully!"
    })
