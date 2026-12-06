
from pathlib import Path
import fitz

WEBSITE_FOLDER = Path(__file__).resolve().parent

PDF_FOLDER = (
    WEBSITE_FOLDER.parent
    / "RESOURCES"
    / "01 – SCHOOL"
    / "01 – GRADE 7"
    / "04 – MATHEMATICS"
    / "01 – COMPLETED NOTES"
)

chapters = [
    ("CHAPTER 1-NUMBERS & INTEGER",
     "REV_STUDY_Grade_7_Mathematics_Chapter_01_Types_of_Numbers_and_Integers.pdf"),

    ("CHAPTER 2-ARITHMETIC OPERATIONS & ORDER OF OPERATIONS",
     "REV_STUDY_Grade_7_Mathematics_Chapter_02_Arithmetic_and_Operations.pdf"),
]

for folder, filename in chapters:
    pdf_path = PDF_FOLDER / folder / filename

    print(f"\n{filename}")

    if not pdf_path.exists():
        print("PDF NOT FOUND")
        continue

    with fitz.open(pdf_path) as document:
        page = document[0]
        rect = page.rect

        print(f"Page width:  {rect.width:.2f} points")
        print(f"Page height: {rect.height:.2f} points")
        print(f"Page count:  {len(document)}")
