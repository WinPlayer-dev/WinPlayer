from pathlib import Path
import tempfile
import unittest
import zipfile
from rename_android_artifacts import ABI_ARCH, apk_arch, collect


class RenameApkTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.src = self.root / "apk"
        self.dst = self.root / "dist"

    def make_apk(self, folder, *abis):
        apk = self.src / folder / "release" / f"app-{folder}-release.apk"
        apk.parent.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(apk, "w") as archive:
            for abi in abis:
                archive.writestr(f"lib/{abi}/libwinplayer_lib.so", b"synthetic fixture")
        return apk

    def four(self):
        for abi, arch in ABI_ARCH.items():
            self.make_apk(arch, abi)

    def test_actual_gradle_directory_names_keep_four_splits(self):
        self.four()
        collect(self.src, self.dst, "1.15.0")
        self.assertEqual(
            {f.name for f in self.dst.glob("*.apk")},
            {f"WinPlayer-1.15.0-android-{arch}.apk" for arch in ABI_ARCH.values()},
        )
        for f in self.dst.glob("*.apk"):
            self.assertEqual(f.stem.split("-android-")[-1], apk_arch(f))

    def test_false_universal_name_uses_payload(self):
        self.assertEqual(apk_arch(self.make_apk("universal", "arm64-v8a")), "arm64")

    def test_real_universal(self):
        self.four()
        self.make_apk("universal", *ABI_ARCH)
        collect(self.src, self.dst, "1.15.0")
        self.assertTrue((self.dst / "WinPlayer-1.15.0-android-universal.apk").exists())

    def test_duplicate_rejected_without_overwriting(self):
        self.four()
        self.make_apk("duplicate", "arm64-v8a")
        with self.assertRaisesRegex(ValueError, "Duplicate arm64"):
            collect(self.src, self.dst, "1.15.0")
        self.assertFalse(self.dst.exists())

    def test_missing_split_rejected(self):
        self.make_apk("arm64", "arm64-v8a")
        with self.assertRaisesRegex(ValueError, "Missing split APKs"):
            collect(self.src, self.dst, "1.15.0")
        self.assertFalse(self.dst.exists())

    def test_unknown_and_partial_rejected(self):
        for folder, abis in [("bad", ("riscv64",)), ("empty", ()), ("partial", ("arm64-v8a", "armeabi-v7a"))]:
            with self.assertRaises(ValueError):
                apk_arch(self.make_apk(folder, *abis))


if __name__ == "__main__":
    unittest.main()
