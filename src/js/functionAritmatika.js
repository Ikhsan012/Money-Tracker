export async function Matematika(jenis, angka1, angka2) {
  switch (jenis) {
    case "tambah":
      return angka1 + angka2;
    case "kurang":
      return angka1 - angka2;
    case "kali":
      return angka1 * angka2;
    case "bagi":
      return angka1 / angka2;
    default:
      return "Operasi Tidak Valid";
  }
}
