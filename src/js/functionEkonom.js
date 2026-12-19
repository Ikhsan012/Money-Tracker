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
