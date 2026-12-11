from pathlib import Path
import zipfile

with zipfile.ZipFile("release.zip", "w", zipfile.ZIP_DEFLATED) as archive:
    for path in sorted(Path("out").rglob("*")):
        if path.is_file() and path.suffix != ".php" and not path.name.startswith("."):
            archive.write(path, path.relative_to("out"))
