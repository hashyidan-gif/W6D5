function tampilkanSambutan() {
  console.log("Cuci secepat kilat tanpa ada yang terlewat");
  console.log("Selamat Datang di Laundry Kilat Barokah");
}

tampilkanSambutan();
tampilkanSambutan();

function tampilkanDetail(namaItem, hargaPerKg, berat) {
  console.log(
    `▶ Item: ${namaItem} | Berat: ${berat} kg | Harga/kg: Rp${hargaPerKg}`,
  );
}

function hitungBiayaTambahan(jarakKm, tarifPerKm = 2000) {
  return jarakKm * tarifPerKm;
}

function hitungSubtotal(hargaPerKg, berat) {
  return hargaPerKg * berat;
}

const hitungSubtotalEkspresi = function (hargaPerKg, berat) {
  return hargaPerKg * berat;
};

const hitungTotalAkhir = (subtotal, biayaTambahan) => subtotal + biayaTambahan;

const formatRupiah = (angka) => {
  const hasil = "Rp " + angka.toLocaleString("id-ID");
  return hasil;
};

function cetakStruk(namaPelanggan) {
  console.log(" /==========================================\ ");
  console.log("          LAUNDRY KILAT BAROKAH           ");
  console.log("     Bersih, Wangi, dan Penuh Berkah      ");
  console.log(" \==========================================/ ");
  console.log(`Nama Pelanggan : ${namaPelanggan}\n`);

  console.log("--- DETAIL LAYANAN ---");
  tampilkanDetail("Pakaian Kiloan", 7000, 3);
  tampilkanDetail("Selimut Tebal", 15000, 2);

  console.log("\n--- RINCIAN BIAYA ---");
  const subtotalPakaian = hitungSubtotal(7000, 3);

  const subtotalSelimut = hitungSubtotalEkspresi(15000, 2);

  const totalSubtotal = subtotalPakaian + subtotalSelimut;

  console.log(`Subtotal Pakaian      : ${formatRupiah(subtotalPakaian)}`);
  console.log(`Subtotal Selimut      : ${formatRupiah(subtotalSelimut)}`);
  console.log(`TOTAL SUBTOTAL        : ${formatRupiah(totalSubtotal)}\n`);

  console.log("--- BIAYA TAMBAHAN (ONGKIR) ---");

  const ongkirReguler = hitungBiayaTambahan(5);
  console.log(
    `Ongkir Reguler (5km)  : ${formatRupiah(ongkirReguler)} (Pakai Tarif Default)`,
  );

  const ongkirExpress = hitungBiayaTambahan(5, 5000);
  console.log(
    `Ongkir Express (5km)  : ${formatRupiah(ongkirExpress)} (Pakai Tarif Custom)\n`,
  );

  const totalBayar = hitungTotalAkhir(totalSubtotal, ongkirReguler);

  console.log("==========================================");
  console.log(`TOTAL YANG HARUS DIBAYAR : ${formatRupiah(totalBayar)}`);
  console.log("==========================================");
  console.log("   Terima kasih telah mencuci di tempat kami!  ");
}
cetakStruk("Kazuki Komon");
