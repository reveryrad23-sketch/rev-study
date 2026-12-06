
from pathlib import Path
import fitz
from PIL import Image, ImageChops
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

SOURCE_FOLDER = PDF_FOLDER / "CHAPTER 1-NUMBERS & INTEGER"

SOURCE_FILE = SOURCE_FOLDER / (
    "REV_STUDY_Grade_7_Mathematics_Chapter_01_"
    "Types_of_Numbers_and_Integers.pdf"
)

OUTPUT_FILE = SOURCE_FOLDER / (
    "REV_STUDY_Grade_7_Mathematics_Chapter_01_"
    "Types_of_Numbers_and_Integers_A4_CROPPED.pdf"
)

A4_WIDTH = 595.28
A4_HEIGHT = 841.89

# White margin detection sensitivity
WHITE_THRESHOLD = 245

# Leave a small safety margin around detected content
SAFETY_MARGIN = 18

if not SOURCE_FILE.exists():
    raise FileNotFoundError(f"Original PDF not found: {SOURCE_FILE}")

with fitz.open(SOURCE_FILE) as source:
    corrected = fitz.open()

    for page_number, page in enumerate(source):
        print(f"Processing page {page_number + 1}...")

        # Render page at high resolution
        pixmap = page.get_pixmap(
            matrix=fitz.Matrix(2, 2),
            alpha=False
        )

        image = Image.open(
            BytesIO(pixmap.tobytes("png"))
        ).convert("RGB")

        # Detect content that is not nearly white
        background = Image.new("RGB", image.size, "white")
        difference = ImageChops.difference(image, background)

        mask = difference.convert("L").point(
            lambda value: 255 if value > 255 - WHITE_THRESHOLD else 0
        )

        bounds = mask.getbbox()

        if bounds is None:
            print("Blank page detected; keeping original page.")
            crop_rect = page.rect
        else:
            left, top, right, bottom = bounds

            # Convert pixel coordinates back to PDF points
            scale = 2

            left = max(0, left / scale - SAFETY_MARGIN)
            top = max(0, top / scale - SAFETY_MARGIN)
            right = min(page.rect.width, right / scale + SAFETY_MARGIN)
            bottom = min(page.rect.height, bottom / scale + SAFETY_MARGIN)

            crop_rect = fitz.Rect(left, top, right, bottom)

        # Fit detected content proportionally onto A4
        content_width = crop_rect.width
        content_height = crop_rect.height

        factor = min(
            A4_WIDTH / content_width,
            A4_HEIGHT / content_height
        )

        new_width = content_width * factor
        new_height = content_height * factor

        x = (A4_WIDTH - new_width) / 2
        y = (A4_HEIGHT - new_height) / 2

        target = corrected.new_page(
            width=A4_WIDTH,
            height=A4_HEIGHT
        )

        target.show_pdf_page(
            fitz.Rect(
                x,
                y,
                x + new_width,
                y + new_height
            ),
            source,
            page_number,
            clip=crop_rect,
            keep_proportion=True
        )

    corrected.save(OUTPUT_FILE, garbage=4, deflate=True)
    corrected.close()

print("\nSUCCESS!")
print("A4 PDF with detected white margins removed:")
print(OUTPUT_FILE)
