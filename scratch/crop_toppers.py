import os
from PIL import Image

def crop_toppers():
    img_path = "public/2022 topper's ruselts.jpg"
    if not os.path.exists(img_path):
        print("Error: Source image not found at public/2022 topper's ruselts.jpg")
        return

    img = Image.open(img_path)
    os.makedirs("public/toppers", exist_ok=True)

    # Coordinates definitions (x_start, x_end, y_start, y_end)
    toppers_2023 = [
        ("aman", 32, 150, 276, 438),
        ("shruti", 158, 250, 288, 415),
        ("shubham", 260, 350, 288, 415),
        ("payal", 358, 450, 288, 415),
        ("chotu", 460, 552, 288, 415),
        ("pappu", 560, 650, 288, 415),
        ("rohit", 660, 750, 288, 415),
        ("kajal_2023", 758, 850, 288, 415),
        ("azad", 862, 975, 276, 438)
    ]

    toppers_2022 = [
        ("kajal_2022", 32, 112, 488, 585),
        ("anu", 120, 200, 488, 585),
        ("saurav", 216, 296, 488, 585),
        ("rahul", 310, 390, 488, 585),
        ("deepak", 406, 486, 488, 585),
        ("shashikant", 504, 584, 488, 585),
        ("abhishek", 602, 682, 488, 585),
        ("ritesh", 698, 778, 488, 585),
        ("prince", 796, 876, 488, 585),
        ("priyanshu", 894, 974, 488, 585)
    ]

    print("Cropping 2023 toppers...")
    for name, x1, x2, y1, y2 in toppers_2023:
        cropped = img.crop((x1, y1, x2, y2))
        cropped.save(f"public/toppers/{name}.jpg")
        print(f"Saved: public/toppers/{name}.jpg")

    print("\nCropping 2022 toppers...")
    for name, x1, x2, y1, y2 in toppers_2022:
        cropped = img.crop((x1, y1, x2, y2))
        cropped.save(f"public/toppers/{name}.jpg")
        print(f"Saved: public/toppers/{name}.jpg")

    print("\nAll toppers cropped successfully!")

if __name__ == "__main__":
    crop_toppers()
