export async function NetCashFlow(data_pemasukan, data_pengeluaran) {
  if (data_pemasukan && data_pengeluaran == 0) {
    return "Nilai Tidak Boleh Kurang Dari 0";
  }
  const cashFLOW = data_pemasukan - data_pengeluaran;
  if (cashFLOW > 0) {
    return "SURPLUS";
  } else if (cashFLOW < 0) {
    return "DEFISIT";
  } else {
    return "BREAK-EVEN";
  }
}

async function sisaHari() {
  const hari_ini = new Date(Date.now());
  const tahun = hari_ini.getFullYear();
  const bulan = hari_ini.getMonth();
  const ahkir_bulan = new Date(tahun, bulan + 1, 0, 23, 59, 59, 999).getTime();
  const selisih_ms = ahkir_bulan - Date.now();
  const ms = 1000 * 60 * 60 * 24;
  return Math.max(1, Math.ceil(selisih_ms / ms));
}

export async function burnRate(uang_keluar) {
  if (uang_keluar == 0) {
    return "Nilai Tidak Boleh Kurang Dari 0";
  }
  const sisa_hari = await sisaHari();
  const hasil = uang_keluar / sisa_hari;
  return hasil;
}
