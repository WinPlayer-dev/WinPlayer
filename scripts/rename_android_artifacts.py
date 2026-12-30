# Rename split APKs by the native library actually embedded in the archive.
import argparse
from pathlib import Path
import shutil
import zipfile

ABI_ARCH = {
    "arm64-v8a": "arm64", "armeabi-v7a": "arm", "x86": "x86", "x86_64": "x86_64"
}


def apk_arch(apk):
    with zipfile.ZipFile(apk) as archive:
        abis = {
            path.split("/")[1]
            for path in archive.namelist()
            if path.startswith("lib/") and path.endswith("/libwinplayer_lib.so")
            and len(path.split("/")) == 3
        }
    if not abis or not abis <= ABI_ARCH.keys():
        raise ValueError(f"{apk}: missing or unknown WinPlayer native ABI: {sorted(abis)}")
    if len(abis) == 1:
        return ABI_ARCH[next(iter(abis))]
    if abis == ABI_ARCH.keys():
        return "universal"
    raise ValueError(f"{apk}: unexpected partial multi-ABI package: {sorted(abis)}")


def collect(source, destination, version):
    outputs = {}
    for apk in sorted(source.rglob("*.apk")):
        arch = apk_arch(apk)
        if arch in outputs:
            raise ValueError(f"Duplicate {arch} APK: {outputs[arch]} and {apk}")
        outputs[arch] = apk
    missing = set(ABI_ARCH.values()) - outputs.keys()
    if missing:
        raise ValueError(f"Missing split APKs: {', '.join(sorted(missing))}")
    destination.mkdir(parents=True, exist_ok=True)
    for arch, apk in outputs.items():
        target = destination / f"WinPlayer-{version}-android-{arch}.apk"
        if target.exists():
            raise ValueError(f"Refusing to overwrite {target}")
        shutil.copy2(apk, target)
        print(f"{apk} -> {target.name}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("source", type=Path)
    parser.add_argument("destination", type=Path)
    parser.add_argument("version")
    args = parser.parse_args()
    collect(args.source, args.destination, args.version)
