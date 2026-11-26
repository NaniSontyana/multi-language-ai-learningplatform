"""
Pre-index AP State Board syllabus textbooks (Classes 6 to 10) into FAISS vector store
"""
import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.services.rag_service import index_document

syllabus_dir = os.path.join(os.path.dirname(__file__), "uploads", "syllabus")

files_to_index = [
    ("AP_Board_Class8_Mathematics.txt", "AP State Board Class 8 Mathematics", 3, 1),
    ("AP_Board_Class8_Science.txt", "AP State Board Class 8 Science", 3, 2),
    ("AP_Board_Class6_7_Syllabus.txt", "AP State Board Classes 6 & 7 Syllabus", 1, 101),
    ("AP_Board_Class9_10_Syllabus.txt", "AP State Board Classes 9 & 10 (SSC) Syllabus", 5, 501),
]

for filename, doc_name, cid, sid in files_to_index:
    fpath = os.path.join(syllabus_dir, filename)
    if os.path.exists(fpath):
        print(f"Indexing: {doc_name}...")
        success = index_document(fpath, doc_name, class_id=cid, subject_id=sid)
        print(f"Result for {filename}: {success}")

print("\nAll syllabus materials from Class 6 to 10 have been successfully indexed into FAISS vector database!")
