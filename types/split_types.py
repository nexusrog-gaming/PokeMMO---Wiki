import cv2
import os

# Pfad zum hochgeladenen Bild (muss im selben Ordner wie das Skript liegen)
input_image_name = 'image_FZBzKr.png'

# Dein exakter Zielordner auf dem Desktop
target_folder = r"C:\Users\kinde\Desktop\Neuer Ordner (2)\types"

if not os.path.exists(input_image_name):
    print(f"Fehler: Die Datei '{input_image_name}' wurde in diesem Ordner nicht gefunden!")
else:
    # Bild laden
    img = cv2.imread(input_image_name)
    h, w, _ = img.shape

    # Erstellt den Zielordner, falls er noch nicht existiert
    os.makedirs(target_folder, exist_ok=True)

    # Die 19 Typen in der exakten Reihenfolge von oben nach unten
    typen_namen = [
        "normal", "kampf", "flug", "gift", "boden", "gestein", "kaefer", "geist", "stahl",
        "unbekannt", "feuer", "wasser", "pflanze", "elektro", "psycho", "eis", "drache", "unlicht", "fee"
    ]

    # Höhe pro Button berechnen
    box_height = h / 19.0

    for i, name in enumerate(typen_namen):
        ymin = int(round(i * box_height))
        ymax = int(round((i + 1) * box_height))
        
        # Grafik-Ausschnitt für den jeweiligen Typen zuschneiden
        crop = img[ymin:ymax, :]
        
        # Voller Speicherpfad für die Einzeldatei
        output_path = os.path.join(target_folder, f"{name}.png")
        
        # Bild speichern
        cv2.imwrite(output_path, crop)

    print(f"Erfolgreich erledigt! Alle 19 Einzel-Icons wurden in deinem Ordner gespeichert:\n{target_folder}")
