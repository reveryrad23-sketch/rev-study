
from pathlib import Path
import fitz
from PIL import Image
from io import BytesIO

WEBSITE_FOLDER = Path(__file__).resolve().parent

PDF_FOLDER = (
    WEBSITE_FOLDER.parent
    / "RESOURCES"
    / "01 – SCHOOL"
    / "01 – GRADE 7"
    / "04 – MATHEMATICS"
    / "01 – COMPLETED NOTES"
)

OUTPUT_FOLDER = WEBSITE_FOLDER / "PREVIEWS" / "GRADE 7"

chapters = [
    ("CHAPTER 1-NUMBERS & INTEGER", "REV_STUDY_Grade_7_Mathematics_Chapter_01_Types_of_Numbers_and_Integers.pdf", "chapter-01.jpg"),
    ("CHAPTER 2-ARITHMETIC OPERATIONS & ORDER OF OPERATIONS", "REV_STUDY_Grade_7_Mathematics_Chapter_02_Arithmetic_and_Operations.pdf", "chapter-02.jpg"),
    ("CHAPTER 3-NUMBER PATTERNS", "REV_STUDY_Grade_7_Mathematics_Chapter_03_Number_Patterns.pdf", "chapter-03.jpg"),
    ("CHAPTER 4-INDICES & SQUARE ROOTS", "REV_STUDY_Grade_7_Mathematics_Chapter_04_Indices_and_Square_Roots.pdf", "chapter-04.jpg"),
    ("CHAPTER 5-FACTORS & MULTIPLES", "REV_STUDY_Grade_7_Mathematics_Chapter_05_Factors_and_Multiples.pdf", "chapter-05.jpg"),
    ("CHAPTER 6-FACTIONS & DECIMALS", "REV_STUDY_Grade_7_Mathematics_Chapter_06_Fractions_and_Decimals.pdf", "chapter-06.jpg"),
    ("CHAPTER 7-PERCENTAGES", "REV_STUDY_Grade_7_Mathematics_Chapter_07_Percentages.pdf", "chapter-07.jpg"),
    ("CHAPTER 8-RATION & PROPORTION", "REV_STUDY_Grade_7_Mathematics_Chapter_08_Ratio_and_Proportion.pdf", "chapter-08.jpg"),
]

# Common portrait preview size
TARGET_WIDTH = 900
TARGET_HEIGHT = 1273

OUTPUT_FOLDER.mkdir(parents=True, exist_ok=True)

print("\nREV STUDY - COVER EXTRACTION")
print("--------------------------------\n")

success_count = 0

for folder_name, pdf_name, image_name in chapters:
    pdf_path = PDF_FOLDER / folder_name / pdf_name
    image_path = OUTPUT_FOLDER / image_name

    if not pdf_path.exists():
        print(f"MISSING: {pdf_name}\n")
        continue

    try:
        with fitz.open(pdf_path) as document:
            if len(document) == 0:
                print(f"EMPTY PDF: {pdf_name}\n")
                continue

            page = document[0]
            pixmap = page.get_pixmap(
                matrix=fitz.Matrix(2, 2),
                alpha=False
            )

            image = Image.open(BytesIO(pixmap.tobytes("png"))).convert("RGB")

            # Fit the whole cover inside the common size.
            # Preserve its proportions and add white space if needed.
            image.thumbnail((TARGET_WIDTH, TARGET_HEIGHT), Image.Resampling.LANCZOS)

            canvas = Image.new(
                "RGB",
                (TARGET_WIDTH, TARGET_HEIGHT),
                "white"
            )

            x = (TARGET_WIDTH - image.width) // 2
            y = (TARGET_HEIGHT - image.height) // 2

            canvas.paste(image, (x, y))
            canvas.save(image_path, "JPEG", quality=95, optimize=True)

        print(f"SUCCESS: {image_name}")
        success_count += 1

    except Exception as error:
        print(f"ERROR: {pdf_name}")
        print(error)

print("--------------------------------")
print(f"Finished: {success_count} of 8 covers.")
print(f"Saved in: {OUTPUT_FOLDER}")
