/**
 * DyePocket (dulu WIP Yarn Dyeing) - Kode.gs  (v69: Jumlah Lot dihitung langsung di Kode.gs saat tab Booking dibuka (tidak tergantung resep.gs / Hitung Booking), di-cache 10 menit; v68: tab Booking: Kode Entry, Kode Kimia (dari sheet Kamus kolom A/B) dan Jumlah Lot dibuat virtual di getKimia, tidak ditulis ke sheet; v67: Page 3 Booking: info hasil tetap tampil + deteksi resep.gs lama (versi); v66: pencocokan lot toleran (kode resep boleh beda panjang) + contoh lot tak cocok; v65: hitungBooking: cocokkan lot lebih longgar (bon boleh beda) + ringkasan diagnosa; v64: Page 3: tab Booking + tombol Hitung Booking / Sinkron semua dari aplikasi (hitungBooking); v63: sinkron RESEPDB + Booking ada di file terpisah resep.gs (RSP_ID_DB dipakai getKimia); v62: Page 3 Kimia: tab Resep per Lot, Resep, Lot Confirmed, Kamus (getKimia, membaca RESEPDB lewat konstanta RSP_ID_DB di resep.gs); v61: Supplier juga di tab Outstanding dan kartu info Input; v60: kolom Supplier virtual di tab Celup, Pack, Delivery; v59: Input simpan cepat (tanpa cek server); WIP kolom Supplier virtual; pencarian WOD memuat semua status; v58: Page 3 (Kimia) kosong: ?page=3, file Page3.html; v56: berbagi tab: pilihan tab termasuk Input (link Admin terbatas); v55: Pending = batal permanen mulai tanggal dicentang (bukan Sisa Order); deteksi lot hilang dari sheet Plan (planHilangTindak); Viewer terbatas bisa memilih tab Home dan Page 2 (rph, pack, delivery, soft, miss); v54: notifikasi lot baru juga aktif saat tanggal itu belum punya Plan (dibandingkan dengan Plan terakhir yang disimpan); v53: tab Plan diatur ulang: kolom centang SISA ORDER dihapus, kolom virtual REAL (true/false menurut CELUP), Sisa Order otomatis di tanggal Plan berikutnya, PENDING = batal (tidak dihitung), notifikasi lot baru membaca sheet Plan (baseline saat Save); v52: Plan riwayat: lot yang celup-nya terealisasi sesudah tanggal Plan tampil kosong di tanggal Plan itu; v51: riwayat Sisa Order dihitung saat Plan dibaca (tidak bergantung label tersimpan) + lot Sisa yang hilang dari sheet Plan tetap dibawa saat Save/Tambahkan; v50: Sisa Order tidak muncul di tanggal Plan awal (hanya tanggal berikutnya); lot baru di sheet Plan = pemberitahuan + tombol Tambahkan (planBaruCek, planTambahBaru); tombol Share = link Viewer dan PC (getShareUrls); filter Motif / Kelompok warna GRM dihapus; v49: Viewer terbatas ?mode=viewer&tabs=plan,mesin (hanya tab Plan dan Mesin) + tombol Bagikan Plan dan Mesin; v48: tab Celup urut menurut baris sheet (baris terakhir di atas), bukan menurut tanggal; v47: tab Celup format tanggal DD/MM/YYYY + Shift P/S/M/N jadi Shift 1/2/3/kosong; tab WIP: Tgl Celup, Shift, Grup = tab Celup dulu, lalu Plan, lalu isian input; v46: tab Celup sumbernya spreadsheet KIKCDB (ID di CLP_SRC_SS_ID) Sheet1 kolom B..CD, 11 kolom menurut CLP_SRC_PICK, sheet CLP lama tidak dipakai lagi; v45: tab GRM kembali membaca data dari spreadsheet GRM (ID di GRM_LIST_SS_ID) tab Sheet2 (bukan WOD); v44: tab WIP: Tgl Celup lot tanpa Plan dibaca langsung dari tab Celup (CLP) bila peta daftar tidak memuatnya; tab GRM sempat bersumber dari sheet WOD (JCONE = HANK), kini dikembalikan; v40: tab GRM: kolom virtual TGL CELUP dan TGL PACK + scorecard Belum Celup / Celup / Terpacking; v39: tab Plan/Mesin: Plan terakhir hanya dibawa ke hari ini sampai jam 10.00 lalu kosong sampai Create Plan baru, info "Belum ada Plan tanggal..." dihapus; v38: tab "Terlewat" diganti nama menjadi "Outstanding"; v37: tab SOFT Page 2 = Edit/Hapus baris (updateSoft, deleteSoft) + pintasan ke Input SOFT; Outstanding: lot yang disebut "EX.<KIKC>" di keterangan PACK dianggap sudah Pack; getPageUrl/doGet: tab awal Home (inputsoft, miss); v36: tab WIP: Tgl Celup = kolom CELUP Plan dulu, baru tab Celup; tab Plan: kolom virtual SISA ORDER / PENDING (sheet "Status Lot"); tombol SOFT di Input membuka tab SOFT Page 2; v35: tab SOFT di Page 2 = tabel data dari sheet SOFT (getSheetList 'soft'), daftar SUP selalu dibaca segar saat form SOFT dibuka; v34: sheet SUP = dua daftar terpisah (kolom A Benang, kolom B Supplier), form SOFT bisa menambah benang/supplier baru ke SUP; v33: laporan STOCK WIP SOFT WINDING HARIAN di Page 2 (getSoftHari); v32: form Input SOFT (sheet SUP -> sheet SOFT); v31: referensi KIKC tab Input = WOD + RPH + GRM; v30: ganti nama jadi DyePocket, tab Data jadi WIP, tab Delivery (getDelivery) di Page 2; v29: Page 2: filter periode tanggal (default bulan berjalan) dan pencarian semua tanggal untuk Pack/RPH; v28: isian kosong di Plan Harian dilengkapi otomatis dari sheet Plan/WOD saat dibaca; pencarian Data/Plan/Mesin di semua tanggal (cariData, cariPlan); ubah Mesin di tab Data ikut alokasi mesin (tab Mesin/Plan); Page 2 (Pack, RPH): getSheetList, getPageUrl; v27: batas Sisa Order: CELUP kosong sampai pukul 09:00 hari sesudah tanggal Plan = "Sisa Order" (SISA_JAM); v26: tab Outstanding hanya untuk mode Admin (getTerlewat menolak permintaan tanpa tanda Admin); v25: sheet PACK hanya untuk kontrol tab Outstanding (lot Pack tetap bisa diinput); Outstanding memeriksa lot yang terdata dalam TERLEWAT_HARI hari sebelumnya; v24: tanggal tab Celup (CLP) tetap prioritas utama kolom CELUP; lot yang sudah celup sebelum tanggal planning tidak masuk Plan; v23: kolom CELUP tab Plan = tanggal Plan Harian terbaru yang sudah disusul input data (bukan "Sisa Order"); v22: kolom P "Tanggal Pack" di sheet Jawaban (diisi dari sheet PACK kolom A menurut KIKC) = tanda lot Finish; tab baru Outstanding = lot yang terdata kemarin tapi tidak terdata hari ini, kecuali sudah ada Tanggal Pack; v21: tab Plan menampilkan Plan terakhir bila tanggal itu belum dibuat, dan tanggal Plan asal lot Sisa Order; v20: label "Sisa Order" tetap tampil untuk lot sisa Plan hari sebelumnya yang masih ada di Plan hari ini (tab Plan, Plan Harian, Mesin); v19: tab Plan membaca sheet "Plan Harian"; Create > Get Plan (baca sheet Plan) > Save (simpan ke Plan Harian per tanggal); alokasi mesin per tanggal. v18: riwayat Plan harian di sheet baru "Plan Harian" (tab Plan bisa dilihat per tanggal); sheet "Plan" (importrange) tidak diubah. v17: kolom Supplier di tab Plan (setelah No Benang). v16: kapasitas mesin per siklus (MESIN_KAPASITAS) x 3 siklus (MESIN_SIKLUS) dikirim ke tab Mesin untuk unduh PDF/PNG HD. v15: mode Admin / Viewer tanpa login. v14: semua tanggal DD/MM/YYYY, tab baru Plan; kolom TANGGAL di tab WOD/GRM/CLP setelah KIKC; tab WOD, GRM, Plan, Celup hanya baca + terbaru di atas + cache cepat, WOD tanpa mesin BAK-, tanpa input Cone; antrean simpan, cache KIKC, KIKC baru manual, Posisi/QC tanpa nomor urut)
 *
 * Sumber referensi KIKC (dua sheet, WOD diutamakan):
 *   Sheet "WOD": C = KIKC | D = No Benang | E = Warna | F = Kg | G = Cone | I = Mesin | L = Keterangan KIKC
 *   Sheet "GRM": A = Tanggal Celup | B = KIKC | C = No Benang | D = Warna | E = Mesin | F = Kg | G = Cone | H = Keterangan KIKC
 *   Server selalu mengambil ulang data KIKC dari sheet (tidak percaya kiriman browser).
 *   Jika satu KIKC ada di WOD dan GRM, data WOD yang dipakai.
 *   v31: tab Input juga mencari KIKC di sheet RPH (kolom menurut judul baris 1). Urutan prioritas: WOD, RPH, GRM.
 *
 * Tab daftar (hanya baca, ditampilkan di tab bawah aplikasi):
 *   Urutan kolom tampil (TANGGAL selalu setelah KIKC, format DD/MM/YYYY):
 *   WOD : C KIKC | A TANGGAL | D NO BENANG | E WARNA | F KG | G CONE | I MESIN | K SUPPLIER | L KETERANGAN
 *         hanya baris berstatus "B" di kolom O, dan MESIN tidak berisi "BAK-" (BAK-1, BAK-2, BAK-3, ...)
 *   GRM : B KIKC | A TANGGAL | C NO BENANG | D WARNA | E MESIN | F KG | G CONE | H KETERANGAN
 *   CLP : B KIKC | A TANGGAL | C NO BENANG | D WARNA | E MESIN | F KG | G CONE | H SHIFT | I GRUP | J KET
 *   Plan: kolom dicari menurut judul baris 1 (ALOKASI memakai sheet "Alokasi" per KIKC, bukan kolom Plan): A KIKC | B NO BENANG | C WARNA | D MESIN | E KG | F CONE | G KETERANGAN | H CELUP  (urutan kolom sheet "Plan" = urutan tampil)
 *
 * Tab Data (identitas lot): No Benang, Warna, Mesin, Kg, Cone, Keterangan KIKC, Shift, Grup diambil per kolom dengan prioritas
 *   1. tab Celup (CLP)  2. tab Plan (Mesin: Alokasi dulu, jika kosong kolom Mesin)  3. nilai tersimpan di sheet Jawaban (asal WOD/GRM).  Sheet Jawaban tidak diubah.
 *
 * Format tanggal: semua tanggal yang tampil di aplikasi (kolom TANGGAL/CELUP dan Waktu di tab Data) selalu DD/MM/YYYY.
 *   - Sel tanggal asli di Sheet (Date) diformat langsung, tidak bergantung format tampilan sheet.
 *   - Sel berisi TEKS: sheet CLP dibaca sebagai MM/DD/YYYY (sesuai isi sheet CLP), sheet lain sebagai DD/MM/YYYY.
 *     Pengaturannya ada di DATE_TEXT_MDY di bawah.
 * WOD, GRM, CLP diurutkan dari TANGGAL (kolom A) terbaru; tanggal sama: baris paling bawah di sheet lebih dulu.
 * Plan tidak punya kolom tanggal urut: baris paling bawah di sheet tampil paling atas.
 *
 * Sheet "WIP YD (Jawaban)":
 *   A Timestamp | B ID UNIK | C KIKC | D No Benang | E Warna | F Mesin | G Kg | H Cone
 *   I Shift | J Grup | K Posisi | L QC | M Note QC | N Keterangan | O Ket KIKC (otomatis)
 *
 * Posisi dan QC disimpan TANPA nomor urut: CELUP, HDX, RF, WIP, KELOS, PACK / LAYAK, UJI QC, TIDAK LAYAK.
 * Data lama yang masih "1. CELUP" dll: jalankan fungsi hapusNomorUrutLama() sekali dari editor Apps Script.
 *
 * Mode Admin / Viewer (tanpa login):
 *   Aplikasi punya dua mode. Admin (link utama) boleh Input, Ubah, Hapus, Alokasi mesin, dan Ready/Stop mesin; Viewer hanya melihat data.
 *   Link Viewer terpisah: <alamat aplikasi>/viewer.html atau <alamat aplikasi>/index.html?mode=viewer (URL web app Apps Script: tambahkan ?mode=viewer).
 *   Fungsi yang mengubah data (saveData, updateRowData, deleteData, setAlokasi, resetAlokasi, setMesinStop) menolak permintaan
 *   yang tidak membawa tanda mode "admin", jadi halaman Viewer (atau halaman lama yang belum dimuat ulang) tidak bisa mengubah data walau tombolnya tertekan.
 *   Ini pengaman agar tidak salah ketuk, BUKAN pengamanan terhadap orang yang sengaja: siapa pun yang tahu cara kerjanya bisa memilih mode Admin.
 *   Untuk pengamanan sungguhan, isi APP_PIN di bawah (PIN diminta untuk semua pengguna aplikasi).
 *
 * Deploy: Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
 * Setiap mengubah kode ini: Deploy > Manage deployments > ikon pensil > Version: New version > Deploy.
 * Dengan cara itu URL /exec TIDAK berubah. Jangan pilih "New deployment" karena URL-nya ikut baru.
 */
const SPREADSHEET_ID = '13M-SaO4YYpnSke--WFHYSrA5X7NlKjj0IFDxHKHOpIY';
const SHEET_WOD = 'WOD';
const SHEET_GRM = 'GRM';
const SHEET_CLP = 'CLP';
const SHEET_PLAN = 'Plan';
const SHEET_PLAN_HARIAN = 'Plan Harian';   // riwayat Plan per hari (salinan tampilan tab Plan, termasuk alokasi dan Celup / Sisa Order)
const SHEET_STATUS_LOT = 'Status Lot';   // kolom virtual tab WIP: SISA ORDER / PENDING per KIKC (A KIKC | B STATUS | C TANGGAL | D DIUBAH); sheet Jawaban tidak berubah
const SHEET_ALOKASI = 'Alokasi';   // penyimpanan alokasi mesin per KIKC (tidak terpengaruh perubahan sheet Plan)
const SHEET_JAWABAN = 'WIP YD (Jawaban)';
const SHEET_RPH = 'RPH';           // Page 2: tab RPH (isi sheet ditampilkan apa adanya menurut judul kolom baris 1)
const SHEET_PACK = 'PACK';         // sumber Tanggal Pack: kolom A = Tanggal Pack, kolom KIKC dicari menurut judul baris 1 (jika tidak ada: kolom B)
const PACK_DATE_COL = 1;           // kolom A = Tanggal Pack
const PACK_KIKC_DEFAULT = 2;       // kolom B = KIKC bila judul "KIKC" tidak ditemukan di baris 1 sheet PACK
const PACK_TTL = 600;              // cache peta KIKC -> Tanggal Pack (detik)
const WOD_FIRST_COL = 3;         // kolom C = KIKC
const WOD_WIDTH = 10;            // C..L
const GRM_FIRST_COL = 2;         // kolom B = KIKC
const GRM_WIDTH = 7;             // B..H
const WOD_LIST_FIRST_COL = 1;    // tab WOD dibaca dari kolom A (TANGGAL)
const WOD_LIST_WIDTH = 15;       // A..O (O = status)
const WOD_STATUS_IDX = 14;       // kolom O di dalam A..O
const WOD_KIKC_IDX = 2;          // kolom C di dalam A..O
const WOD_JCONE_IDX = 19;        // kolom T "JCONE" (indeks dari kolom A)
const GRM_LIST_SS_ID = '1XSB-V8VngTAuXifFFfVk0N3zrhNTvDLz52eMCYfo-Z4';       // sumber tab GRM: kosong = spreadsheet utama (SPREADSHEET_ID); isi ID spreadsheet lain jika data GRM ada di file terpisah
const GRM_LIST_SHEET = 'Sheet2';  // nama tab sumber tab GRM (ganti mis. 'Sheet2' jika data ada di tab bernama Sheet2)
const GRM_LIST_FIRST_COL = 1;    // tab GRM dibaca dari kolom A (TANGGAL)
const GRM_LIST_WIDTH = 8;        // A..H
const WOD_STATUS_SHOW = 'B';     // hanya baris berstatus ini yang tampil di tab WOD
const WOD_MESIN_IDX = 8;         // kolom I di dalam A..O
const WOD_HIDE_MESIN = 'BAK-';   // baris WOD dengan mesin berisi teks ini disembunyikan dari tab WOD
// Tab Celup (key 'clp') dibaca dari spreadsheet KIKCDB, sheet "Sheet1", blok kolom B..CD (81 kolom).
// CLP_SRC_PICK = nomor kolom di dalam blok B..CD (B = 1, C = 2, ... CD = 81), URUTAN = urutan tampil di tab Celup:
//   [KIKC, TANGGAL, NO BENANG, WARNA, MESIN, KG, CONE, SHIFT, GRUP, KET, kolom tambahan]
//   1 = B (KIKC) | 19 = T (TANGGAL) | 9 = J | 11 = L | 13 = N | 33 = AH | 34 = AI | 21 = V (SHIFT) | 20 = U (GRUP) | 26 = AA (KET) | 81 = CD
// Bila isi kolom tidak sesuai dengan judulnya, cukup tukar angka di CLP_SRC_PICK lalu Deploy versi baru.
const CLP_SRC_SS_ID = '13Ajxvh1g7t32p_hFs8Iz5nLVTBKj2LhFpw9DuHZroiI';   // spreadsheet KIKCDB
const CLP_SRC_SHEET = 'Sheet1';
const CLP_SRC_FIRST_COL = 2;     // kolom B
const CLP_SRC_WIDTH = 81;        // B..CD
const CLP_SRC_PICK = [1, 19, 9, 11, 13, 33, 34, 21, 20, 26, 81];
const CLP_SRC_HEADS = ['KIKC', 'TANGGAL', 'NO BENANG', 'WARNA', 'MESIN', 'KG', 'CONE', 'SHIFT', 'GRUP', 'KET'];   // judul 10 kolom pertama (dipakai tab lain, jangan diubah); kolom ke-11 memakai judul dari baris 1 sheet sumber
const PLAN_FIRST_COL = 1;        // kolom A = KIKC
const PLAN_WIDTH = 8;            // A..H (H = CELUP)
const DATE_TEXT_MDY = { clp: true, pack: false };   // clp = sumber tab Celup (KIKCDB): teks tanggal dibaca MM/DD/YYYY; tanggal asli (Date) tidak terpengaruh   // sheet yang menyimpan tanggal sebagai TEKS MM/DD/YYYY (selain itu dibaca DD/MM/YYYY)
const MAX_ROWS = 300;
const TOKEN_SALT = 'wipyd-v1';
const APP_PIN = '';              // OPSIONAL: isi mis. '2468'. Kosong = tanpa PIN.
const MODE_PC = 'pc';             // mode PC: hanya boleh Input SOFT (saveSoft, updateSoft, deleteSoft); lihat needSoft_
const MODE_ADMIN = 'admin';       // tanda yang dikirim aplikasi saat berada di mode Admin
const HEADERS = ['Timestamp', 'ID UNIK', 'KIKC', 'NO BENANG', 'WARNA', 'MESIN', 'KG', 'CONE', 'SHIFT', 'GRUP', 'POSISI', 'QC', 'NOTE QC', 'KETERANGAN', 'KET KIKC', 'TANGGAL PACK'];
const TOTAL_COLS = 16;
const COL_KET = 14;
const COL_KET_KIKC = 15;
const COL_PACK = 16;             // kolom P = Tanggal Pack (diisi dari sheet PACK)

// ================= 1. Render HTML + API =================
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.fn === 'ping') return json_({ ok: true, result: 'pong' });
  let page = HtmlService.createHtmlOutputFromFile(pageFileName_(p.page));   // ?page=2 = Page 2 (Pack, RPH); ?page=3 = Page 3 (Kimia)
  // Link Viewer: <URL web app>?mode=viewer. Halaman Apps Script berada di dalam iframe sehingga ?mode= tidak terbaca oleh halaman,
  // jadi server menyisipkan tandanya. Tanpa ?mode= (link utama) aplikasi terbuka sebagai Admin.
  const want = str_(p.mode).toLowerCase();
  if (want === 'viewer' || want === 'admin' || want === 'pc') {
    page = HtmlService.createHtmlOutput(page.getContent().replace('<head>', '<head><script>window.WIPYD_FORCE_MODE="' + want + '";</script>'));
  }
  const tl = cleanTabs_(p.tabs);
  if ((want === 'viewer' || want === 'admin') && tl.length) {   // tabs + mode=admin = tab Input ikut dibagikan (akses Admin hanya pada tab terpilih)   // Viewer terbatas: ?mode=viewer&tabs=plan,mesin
    page = HtmlService.createHtmlOutput(page.getContent().replace('<head>', '<head><script>window.WIPYD_TABS="' + tl.join(',') + '";</script>'));
  }
  const pgs = str_(p.pages).replace(/[^0-9,]/g, '');
  if (pgs && (want === 'viewer' || want === 'admin') && tl.length) {   // halaman yang dibagikan (Bagikan link): dipakai halaman untuk menyembunyikan tombol halaman lain
    page = HtmlService.createHtmlOutput(page.getContent().replace('<head>', '<head><script>window.WIPYD_PAGES="' + pgs + '";</script>'));
  }
  const tab = str_(p.tab).toLowerCase();
  if (str_(p.page) === '2' && /^(rph|pack|packdetil|delivery|soft)$/.test(tab)) {   // tab awal Page 2 (mis. tombol SOFT di Input)
    page = HtmlService.createHtmlOutput(page.getContent().replace('<head>', '<head><script>window.WIPYD_TAB="' + tab + '";</script>'));
  }
  if (str_(p.page) !== '2' && /^(inputsoft|miss)$/.test(tab)) {   // tab awal Home (tombol di Page 2: Input SOFT, Outstanding)
    page = HtmlService.createHtmlOutput(page.getContent().replace('<head>', '<head><script>window.WIPYD_HOMETAB="' + tab + '";</script>'));
  }
  return page
    .setTitle('DyePocket')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

const API_FUNCS = {
  getKikcData: function () { return getKikcData(); },
  getViewerUrl: function (a) { return getViewerUrl(a && a[0]); },
  getData: function (a) { return getData(a[0]); },
  saveData: function (a) { return saveData(a[0]); },
  updateRowData: function (a) { return updateRowData(a[0]); },
  deleteData: function (a) { return deleteData(a[0], a[1], a[2]); },
  getList: function (a) { return getList(a[0], a[1]); },
  sinkronWodRph: function (a) { return sinkronWodRph(a[0]); },
  lengkapiWip: function (a) { return lengkapiWip(a && a[0]); },
  getPidang: function (a) { return getPidang(a && a[0]); },
  getPidangPack: function (a) { return getPidangPack(a && a[0], a && a[1]); },
  getShareTabs: function () { return getShareTabs(); },
  getWodCust: function (a) { return getWodCust(a && a[0], a && a[1]); },
  getLists: function (a) { return getLists(a[0]); },
  setAlokasi: function (a) { return setAlokasi(a[0], a[1], a[2], a[3], a[4]); },
  resetAlokasi: function (a) { return resetAlokasi(a[0], a[1]); },
  getPlanSource: function (a) { return getPlanSource(a[0], a[1], a[2]); },
  planBaruCek: function (a) { return planBaruCek(a[0], a[1]); },
  planTambahBaru: function (a) { return planTambahBaru(a[0], a[1]); },
  getShareUrls: function () { return getShareUrls(); },
  savePlanTanggal: function (a) { return savePlanTanggal(a[0], a[1], a[2]); },
  getWodBon: function (a) { return getWodBon(a && a[0]); },
  getWipKikc: function (a) { return getWipKikc(a[0], a[1]); },
  getPlanHari: function (a) { return getPlanHari(a[0], a[1], a[2]); },
  cariData: function (a) { return cariData(a[0], a[1]); },
  cariPlan: function (a) { return cariPlan(a[0]); },
  cariWod: function (a) { return cariWod(a[0]); },
  getKimia: function (a) { return getKimia(a[0], a[1]); },
  clearKimiaOut: function (a) { return clearKimiaOut(a[0]); },
  kalkLot: function (a) { return kalkLot(a[0], a[1], a[2]); },
  saveKimiaOut: function (a) { return saveKimiaOut(a[0], a[1]); },
  getKimiaOut: function (a) { return getKimiaOut(a[0]); },
  kimiaOutNext: function (a) { return kimiaOutNext(a[0]); },
  hitungBooking: function (a) { return hitungBooking(a[0], a[1]); },
  getSheetList: function (a) { return getSheetList(a[0], a[1], a[2], a[3], a[4]); },
  getDelivery: function (a) { return getDelivery(a[0], a[1], a[2]); },
  getSoftRef: function (a) { return getSoftRef(a[0]); },
  saveSoft: function (a) { return saveSoft(a[0]); },
  updateSoft: function (a) { return updateSoft(a[0]); },
  deleteSoft: function (a) { return deleteSoft(a[0]); },
  getSoftHari: function (a) { return getSoftHari(a[0]); },
  spkLogin: function (a) { return spkLogin(a[0], a[1]); },
  spkUsers: function () { return spkUsers(); },
  spkLogout: function (a) { return spkLogout(a[0]); },
  spkEmploye: function (a) { return spkEmploye(a[0]); },
  spkDept: function (a) { return spkDept(a[0]); },
  spkNilaiKaryawan: function (a) { return spkNilaiKaryawan(a[0]); },
  spkTabel: function (a) { return spkTabel(a[0], a[1]); },
  spkNilaiForm: function (a) { return spkNilaiForm(a[0], a[1]); },
  spkNilaiStatus: function (a) { return spkNilaiStatus(a[0]); },
  spkNilaiSave: function (a) { return spkNilaiSave(a[0], a[1], a[2]); },
  spkIzinReq: function (a) { return spkIzinReq(a[0], a[1], a[2]); },
  spkIzinList: function (a) { return spkIzinList(a[0]); },
  spkIzinDecide: function (a) { return spkIzinDecide(a[0], a[1], a[2], a[3]); },
  spkEmpAdd: function (a) { return spkEmpAdd(a[0], a[1]); },
  spkEmpUpd: function (a) { return spkEmpUpd(a[0], a[1], a[2], a[3]); },
  spkEmpTog: function (a) { return spkEmpTog(a[0], a[1], a[2], a[3], a[4]); },
  spkEmpDel: function (a) { return spkEmpDel(a[0], a[1], a[2]); },
  getPageUrl: function (a) { return getPageUrl(a[0], a[1], a[2], a[3], a[4]); },
  planHilangTindak: function (a) { return planHilangTindak(a[0], a[1], a[2]); },
  hapusPlanLot: function (a) { return hapusPlanLot(a[0], a[1], a[2]); },
  setStatusLot: function (a) { return setStatusLot(a[0], a[1], a[2], a[3]); },
  getPlanTanggal: function () { return getPlanTanggal(); },
  getTerlewat: function (a) { return getTerlewat(a[0], a[1], a[2]); },
  getTerlewatLewat: function (a) { return getTerlewatLewat(a[0], a[1], a[2]); },
  syncTanggalPack: function (a) { return syncTanggalPack(a[0]); },
  getMesinStop: function () { return { success: true, stop: readMesinStop_(), kap: MESIN_KAPASITAS, siklus: MESIN_SIKLUS }; },
  setMesinStop: function (a) { return setMesinStop(a[0], a[1], a[2]); }
};

// Alamat link Viewer (URL web app + ?mode=viewer). Dipakai tombol Bagikan di aplikasi Admin.
// tabs (opsional) = Viewer terbatas, mis. 'plan,mesin' (hanya tab Plan dan Mesin yang tampil)
// DAFTAR TAB UNTUK TOMBOL SHARE ("Bagikan link"): OTOMATIS, dibaca dari isi halaman (Index, Page2, Page3, ...).
// Tab baru = tombol <button class="tab" data-view="kunci"> (atau data-grp="..."); sub-tab / bagian lain cukup diberi atribut data-share="kunci|Label".
// Halaman baru = berkas HTML bernama Page6, Page7, ... (tombol halamannya di menu atas dengan data-g="6"). Tidak ada daftar yang perlu diubah.
function pageFileName_(p) { const n = parseInt(str_(p), 10); return n >= 2 && n <= 20 ? 'Page' + n : 'Index'; }
function parseShareTabs_(html, page) {
  const out = [], hasSub = /<button\b[^>]*\bdata-sub=/i.test(html), re = /<button\b([^>]*)>([\s\S]*?)<\/button>/gi;
  let m;
  const attr = function (a, n) { const x = a.match(new RegExp('\\b' + n + '="([^"]*)"')); return x ? x[1] : null; };
  while ((m = re.exec(html))) {
    const a = m[1], isTab = /class="[^"]*\btab\b/.test(a), ds = attr(a, 'data-share'), dv = attr(a, 'data-view'), dg = attr(a, 'data-grp');
    if (!(isTab && (dv || dg)) && !ds) continue;
    if ((/\bdata-auth=/.test(a) && !ds) || ds === 'no') continue;   // tab login (SPK) hanya ditawarkan bila diberi data-share
    if (!ds && !dv && dg && hasSub) continue;   // tombol grup yang hanya membungkus sub-tab: sub-tab-nya yang ditawarkan
    let key = (ds ? ds.split('|')[0] : (dv || ('g_' + dg))).toLowerCase();
    let label = ds && ds.indexOf('|') > 0 ? ds.split('|').slice(1).join('|') : m[2].replace(/<svg[\s\S]*?<\/svg>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
    if (!/^[a-z0-9_]+$/.test(key) || !label) continue;
    out.push({ key: key, label: label, page: page, admin: /\badmin-only\b/.test(a) && !/\bdata-viewer-ok=/.test(a) });
  }
  return out;
}
function getShareTabs() {
  const cache = CacheService.getScriptCache(), ck = 'sharetabs_v1', hit = cache.get(ck);
  if (hit) { try { return JSON.parse(hit); } catch (e) { /* hitung ulang */ } }
  const out = [], seen = {};
  for (let n = 1; n <= 20; n++) {
    let html = '';
    try { html = HtmlService.createHtmlOutputFromFile(n === 1 ? 'Index' : 'Page' + n).getContent(); } catch (e) { if (n > 1) break; else continue; }
    parseShareTabs_(html, n).forEach(function (t) { if (!seen[t.key]) { seen[t.key] = 1; out.push(t); } });
  }
  try { cache.put(ck, JSON.stringify(out), 600); } catch (e) { /* abaikan */ }
  return out;
}
function cleanTabs_(t) {   // kunci tab = huruf kecil, angka, garis bawah (daftar tab dibaca otomatis dari halaman)
  return str_(t).toLowerCase().split(/[\s,;]+/).filter(function (x, i, a) { return /^[a-z0-9_]+$/.test(x) && a.indexOf(x) === i; });
}
// Dua link untuk tombol Share: Viewer dan PC (URL web app)
function getShareUrls() {
  const u = ScriptApp.getService().getUrl();
  return u ? { viewer: u + '?mode=viewer' } : {};
}
function getViewerUrl(tabs) {
  const u = ScriptApp.getService().getUrl();
  const tl = cleanTabs_(tabs);
  return u ? u + '?mode=viewer' + (tl.length ? '&tabs=' + tl.join(',') : '') : '';
}

// Alamat halaman aplikasi (URL web app + ?page=2 dan/atau ?mode=viewer). Dipakai tombol pindah halaman.
function getPageUrl(page, mode, tab, tabs, pages) {
  const u = ScriptApp.getService().getUrl();
  if (!u) return '';
  const q = [];
  if (parseInt(String(page), 10) >= 2) q.push('page=' + parseInt(String(page), 10));
  const tl0 = cleanTabs_(tabs);
  if (str_(mode) === 'viewer' || str_(mode) === 'pc' || (str_(mode) === 'admin' && tl0.length)) q.push('mode=' + str_(mode));
  if (String(page) === '2' && /^(rph|pack|packdetil|delivery|soft)$/.test(str_(tab).toLowerCase())) q.push('tab=' + str_(tab).toLowerCase());
  if (String(page) !== '2' && /^(inputsoft|miss)$/.test(str_(tab).toLowerCase())) q.push('tab=' + str_(tab).toLowerCase());   // Home: tab awal Input SOFT / Outstanding
  const tl = cleanTabs_(tabs);
  if ((str_(mode) === 'viewer' || str_(mode) === 'admin') && tl.length) { q.push('tabs=' + tl.join(',')); const pg = str_(pages).replace(/[^0-9,]/g, ''); if (pg) q.push('pages=' + pg); }   // Viewer terbatas: daftar tab ikut dibawa saat pindah halaman
  return u + (q.length ? '?' + q.join('&') : '');
}

function doPost(e) {
  try {
    const req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (APP_PIN && String(req.pin || '') !== String(APP_PIN)) {
      return json_({ ok: false, code: 'PIN', error: 'PIN salah atau belum diisi.' });
    }
    const f = Object.prototype.hasOwnProperty.call(API_FUNCS, req.fn) ? API_FUNCS[req.fn] : null;
    if (!f) return json_({ ok: false, error: 'Fungsi tidak dikenal: ' + req.fn });
    return json_({ ok: true, result: f(req.args || []) });
  } catch (err) {
    return json_({ ok: false, error: err && err.message ? err.message : String(err) });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ================= Helper =================
// Spreadsheet dibuka SEKALI per permintaan (sebelumnya dibuka 3x saat simpan, tiap pembukaan memakan waktu).
let SS_ = null;
function ss_() { return SS_ || (SS_ = SpreadsheetApp.openById(SPREADSHEET_ID)); }

function normName_(s) { return String(s || '').replace(/\s+/g, ' ').trim().toLowerCase(); }

function findSheet_(ss, name) {
  const direct = ss.getSheetByName(name);   // cepat; pemindaian semua tab hanya jika nama tidak persis sama
  if (direct) return direct;
  const want = normName_(name);
  const all = ss.getSheets();
  for (let i = 0; i < all.length; i++) {
    if (normName_(all[i].getName()) === want) return all[i];
  }
  return null;
}

// WOD dan RPH dibaca dari sheet lokal di WIP YD (Jawaban) (cepat). Isinya disalin dari spreadsheet RPH oleh syncWodRph() di resep.gs (pengganti IMPORTRANGE).
function rphSheet_(name) { return findSheet_(ss_(), name); }

function getWodSheet_() {
  const ss = ss_();
  const sh = rphSheet_(SHEET_WOD);
  if (!sh) {
    const names = ss.getSheets().map(function (s) { return s.getName(); }).join(', ');
    throw new Error('Tab "' + SHEET_WOD + '" tidak ditemukan di spreadsheet "' + ss.getName() +
      '". Tab yang ada: ' + names + '. Cek nama tab atau SPREADSHEET_ID di Kode.gs.');
  }
  if (sh.getMaxColumns() < WOD_FIRST_COL) throw new Error('Kolom C (KIKC) tidak ada di sheet WOD.');
  return sh;
}

function getJawabanSheet_(createIfMissing) {
  const ss = ss_();
  let sheet = findSheet_(ss, SHEET_JAWABAN);
  if (!sheet && createIfMissing) {
    sheet = ss.insertSheet(SHEET_JAWABAN);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, TOTAL_COLS).setFontWeight('bold').setBackground('#d9ead3');
  }
  return sheet;
}

// Kolom sampai O + header "KET KIKC". Pengecekan berat hanya jalan jika sheet belum siap
// (ditandai di Script Properties), jadi simpan data tidak perlu membaca header setiap kali.
function ensureColumns_(sheet) {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('colsOk5') === '1' && sheet.getMaxColumns() >= TOTAL_COLS) return;
  if (sheet.getMaxColumns() < TOTAL_COLS) sheet.insertColumnsAfter(sheet.getMaxColumns(), TOTAL_COLS - sheet.getMaxColumns());
  [COL_KET_KIKC, COL_PACK].forEach(function (c) {
    const h = sheet.getRange(1, c).getDisplayValue();
    if (!String(h).trim()) sheet.getRange(1, c).setValue(HEADERS[c - 1]).setFontWeight('bold').setBackground('#d9ead3');
  });
  // Format kolom diatur SEKALI untuk seluruh kolom, jadi setiap simpan tidak perlu mengatur format sel lagi.
  try {
    sheet.getRangeList(['C:F', 'I:O']).setNumberFormat('@');
    sheet.getRange('A:A').setNumberFormat('dd/MM/yyyy HH:mm:ss');
    sheet.getRange(2, COL_PACK, Math.max(sheet.getMaxRows() - 1, 1), 1).setNumberFormat('dd/MM/yyyy');
  } catch (e) { /* abaikan jika dikunci */ }
  // Jika kolom P sudah berisi RUMUS (mis. ARRAYFORMULA), aplikasi tidak menulis ke kolom P agar rumusnya tidak rusak.
  try {
    const n = Math.max(1, Math.min(5, sheet.getMaxRows() - 1));
    const fm = sheet.getRange(2, COL_PACK, n, 1).getFormulas();
    props.setProperty('packFormula', fm.some(function (r) { return r[0]; }) ? '1' : '0');
  } catch (e) { /* abaikan */ }
  props.setProperty('colsOk5', '1');
}

function str_(v) { return (v === undefined || v === null) ? '' : String(v); }

// Fungsi yang mengubah data hanya jalan jika aplikasi berada di mode Admin (lihat catatan "Mode Admin / Viewer" di atas).
function needAdmin_(mode) {
  if (str_(mode) !== MODE_ADMIN) {
    throw new Error('Mode Viewer: data hanya bisa dilihat. Ganti ke mode Admin untuk menyimpan, mengubah, atau menghapus data.');
  }
}

// Input / ubah / hapus SOFT boleh dari mode Admin dan mode PC.
function needSoft_(mode) {
  const m = str_(mode);
  if (m !== MODE_ADMIN && m !== MODE_PC) {
    throw new Error('Mode Viewer: data hanya bisa dilihat. Gunakan link Admin atau PC untuk menyimpan, mengubah, atau menghapus data SOFT.');
  }
}

function need_(v, label) {
  if (!str_(v).trim()) throw new Error(label + ' wajib diisi.');
}

// Buang nomor urut di depan: "1. CELUP" -> "CELUP", "3. TIDAK LAYAK" -> "TIDAK LAYAK"
function stripNum_(v) { return str_(v).replace(/^\s*\d+\s*[.)]\s*/, '').trim(); }

function mapWod_(r) {
  return {
    kikc: str_(r[0]).trim(), noBenang: str_(r[1]).trim(), warna: str_(r[2]).trim(),
    kg: str_(r[3]).trim(), cone: str_(r[4]).trim(), mesin: str_(r[6]).trim(), ketKikc: str_(r[9]).trim(), supplier: str_(r[8]).trim()
  };
}

function mapGrm_(r) {
  return {
    kikc: str_(r[0]).trim(), noBenang: str_(r[1]).trim(), warna: str_(r[2]).trim(),
    mesin: str_(r[3]).trim(), kg: str_(r[4]).trim(), cone: str_(r[5]).trim(), ketKikc: str_(r[6]).trim()
  };
}

function getGrmSheet_() {
  const sh = findSheet_(ss_(), SHEET_GRM);
  if (!sh || sh.getMaxColumns() < GRM_FIRST_COL) return null;
  return sh;
}

// Cari satu KIKC. Jalur cepat: TextFinder (pencarian di sisi Google, tanpa mengunduh seluruh kolom).
// Jika tidak ketemu (mis. sel berspasi di ujung), jatuh ke pemindaian penuh seperti sebelumnya.
function findInSheet_(sheet, firstCol, width, mapFn, want) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return null;
  const nCols = Math.min(width, sheet.getMaxColumns() - firstCol + 1);
  const colRange = sheet.getRange(2, firstCol, lastRow - 1, 1);

  const hit = colRange.createTextFinder(want).matchEntireCell(true).matchCase(true).findNext();
  if (hit) {
    const r = sheet.getRange(hit.getRow(), firstCol, 1, nCols).getDisplayValues()[0];
    const item = mapFn(padRow_(r, width));
    if (item.kikc === want) return item;
  }
  const col = colRange.getDisplayValues();
  for (let i = 0; i < col.length; i++) {
    if (str_(col[i][0]).trim() === want) {
      const r = sheet.getRange(i + 2, firstCol, 1, nCols).getDisplayValues()[0];
      return mapFn(padRow_(r, width));
    }
  }
  return null;
}

// ---- Sheet RPH sebagai sumber referensi KIKC (setelah WOD, sebelum GRM) ----
// Kolom dicari menurut JUDUL di baris 1: KIKC | (JNS &) NO BENANG | WARNA | QTY (KG) | CONES | M/C | KETERANGAN. Jika satu KIKC tampil beberapa kali di RPH, baris paling BAWAH (terbaru) dipakai.
function rphCols_(sh) {
  const lastC = Math.min(sh.getLastColumn(), 40);
  if (lastC < 1) return null;
  const head = sh.getRange(1, 1, 1, lastC).getDisplayValues()[0].map(function (x) { return str_(x).replace(/\s+/g, ' ').trim().toLowerCase(); });
  const find = function (re) { for (let i = 0; i < head.length; i++) { if (re.test(head[i])) return i; } return -1; };
  const c = { kikc: find(/^kikc$/), noBenang: find(/benang/), warna: find(/^warna/), kg: find(/^(qty|kg|berat)\b/), cone: find(/^cones?\b/), mesin: find(/^(m\/c|mc|mesin)\b/), supp: find(/^(supp|supplier)/), tgl: find(/^(tgl|tanggal|date)/), ket: find(/^(ket|keterangan|catatan|remark)/), n: lastC };
  return c.kikc < 0 ? null : c;
}
function mapRph_(r, c) {
  const g = function (i) { return i < 0 ? '' : str_(r[i]).trim(); };
  return { kikc: g(c.kikc), noBenang: g(c.noBenang), warna: g(c.warna), kg: g(c.kg), cone: g(c.cone), mesin: g(c.mesin), ketKikc: g(c.ket) };
}
function findInRph_(want) {
  const sh = rphSheet_(SHEET_RPH);
  if (!sh || sh.getLastRow() < 2) return null;
  const c = rphCols_(sh);
  if (!c) return null;
  const last = sh.getLastRow(), col = sh.getRange(2, c.kikc + 1, last - 1, 1).getDisplayValues();
  for (let i = col.length - 1; i >= 0; i--) {
    if (str_(col[i][0]).trim() === want) return mapRph_(sh.getRange(i + 2, 1, 1, c.n).getDisplayValues()[0], c);
  }
  return null;
}

// WOD dulu, lalu RPH, jika tidak ada baru GRM.
function lookupKikc_(kikc) {
  const raw = str_(kikc).replace(/\s+/g, ' ').trim(), up = raw.toUpperCase();
  if (up !== raw) { const r2 = lookupKikc_(up); if (r2) return r2; }   // huruf kecil: cari dulu sebagai huruf besar
  const want = raw;
  if (!want) return null;
  const cached = idxGet_(want);
  if (cached) return cached;
  const fromWod = findInSheet_(getWodSheet_(), WOD_FIRST_COL, WOD_WIDTH, mapWod_, want);
  if (fromWod) { fromWod.src = 'WOD'; return fromWod; }
  try {
    const fromRph = findInRph_(want);
    if (fromRph) { fromRph.src = 'RPH'; return fromRph; }
  } catch (eR) { /* RPH gagal dibaca: lanjut ke GRM */ }
  const grm = getGrmSheet_();
  if (grm) {
    const fromGrm = findInSheet_(grm, GRM_FIRST_COL, GRM_WIDTH, mapGrm_, want);
    if (fromGrm) { fromGrm.src = 'GRM'; return fromGrm; }
  }
  return null;
}

function baruRef_(kikc) {
  return { kikc: kikc, noBenang: '', warna: '', kg: '', cone: '', mesin: '', ketKikc: '', src: 'BARU' };
}

// ---- Indeks KIKC di CacheService ----
// getKikcData (dipanggil tiap aplikasi dibuka) mengisi cache. Saat simpan, KIKC dicari di cache (puluhan ms)
// tanpa membuka sheet WOD/GRM. Jika tidak ada di cache (KIKC baru ditambah di sheet), dicari langsung di sheet.
const IDX_PREFIX = 'kidx_';
const IDX_TTL = 7200;
const IDX_CHUNK = 45000;

function idxPut_(list) {
  try {
    const m = {};
    list.forEach(function (i) { m[i.kikc] = [i.noBenang, i.warna, i.kg, i.cone, i.mesin, i.ketKikc, i.src, i.supplier || '']; });
    const s = JSON.stringify(m);
    const n = Math.ceil(s.length / IDX_CHUNK), put = {};
    for (let i = 0; i < n; i++) put[IDX_PREFIX + i] = s.substr(i * IDX_CHUNK, IDX_CHUNK);
    put[IDX_PREFIX + 'n'] = String(n);
    CacheService.getScriptCache().putAll(put, IDX_TTL);
  } catch (e) { /* cache gagal: tidak masalah, jatuh ke pencarian sheet */ }
}

function idxGet_(kikc) {
  try {
    const cache = CacheService.getScriptCache();
    const n = parseInt(cache.get(IDX_PREFIX + 'n') || '0', 10);
    if (!n) return null;
    const keys = [];
    for (let i = 0; i < n; i++) keys.push(IDX_PREFIX + i);
    const got = cache.getAll(keys);
    let s = '';
    for (let i = 0; i < n; i++) { const c = got[IDX_PREFIX + i]; if (c === undefined || c === null) return null; s += c; }
    const v = JSON.parse(s)[kikc];
    if (!v) return null;
    return { kikc: kikc, noBenang: v[0], warna: v[1], kg: v[2], cone: v[3], mesin: v[4], ketKikc: v[5], src: v[6], supplier: v[7] || '' };
  } catch (e) { return null; }
}

function newId_(ts) {
  return 'YD-' + Utilities.formatDate(ts, Session.getScriptTimeZone(), 'yyyyMMdd-HHmmss') + '-' +
    Utilities.getUuid().slice(0, 3).toUpperCase();
}

function rowToken_(id) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, TOKEN_SALT + '|' + id);
  return Utilities.base64EncodeWebSafe(digest).slice(0, 12);
}

function assertRow_(sheet, rowIndex, tk) {
  const want = str_(tk);
  const last = sheet.getLastRow();
  const r0 = parseInt(rowIndex, 10);
  if (!want || !r0 || r0 < 2) throw new Error('Baris data tidak valid. Muat ulang tabel.');
  const from = Math.max(2, r0 - 80), to = Math.min(last, r0 + 80);
  if (to >= from) {
    const ids = sheet.getRange(from, 2, to - from + 1, 1).getDisplayValues();
    const order = [];
    for (let d = 0; d <= 80; d++) { order.push(r0 + d); if (d) order.push(r0 - d); }
    for (let i = 0; i < order.length; i++) {
      const r = order[i];
      if (r < from || r > to) continue;
      const id = str_(ids[r - from][0]).trim();
      if (id && rowToken_(id) === want) return r;
    }
  }
  throw new Error('Data sudah berubah atau dihapus oleh orang lain. Muat ulang tabel lalu coba lagi.');
}

// Format teks untuk kolom teks (agar "001" tidak jadi 1). Satu panggilan lewat RangeList.
function setTextFormats_(sheet, row) {
  try {
    sheet.getRangeList(['C' + row + ':F' + row, 'I' + row + ':O' + row]).setNumberFormat('@');
  } catch (e) { /* abaikan jika kolom dikunci oleh Table */ }
}

function lock_() {
  const l = LockService.getScriptLock();
  try {
    l.waitLock(15000);
  } catch (e) {
    throw new Error('Server sedang sibuk melayani pengguna lain. Coba lagi beberapa detik lagi.');
  }
  return l;
}

function unlock_(l) {
  if (l) { try { l.releaseLock(); } catch (e) { /* abaikan */ } }
  listCacheDel_('cpm'); listCacheDel_('alk');   // setiap penulisan data membuat peta turunan tab Data dibaca ulang
}
/* Kunci KHUSUS pekerjaan latar yang lama (sinkron WOD/RPH, hitung Booking). Kunci skrip global (lock_) hanya dipegang sekejap untuk memasang tanda,
   bukan selama sinkron berjalan, jadi simpan input WIP / Plan / SOFT tidak lagi menunggu sinkron yang bisa berjalan 1 sampai 4 menit. */
function bgLock_(name, waitMs, maxAgeMs) {
  const l = LockService.getScriptLock();
  try { l.waitLock(waitMs); } catch (e) { return false; }
  try {
    const props = PropertiesService.getScriptProperties(), k = 'bg_' + name, t = parseInt(props.getProperty(k) || '0', 10);
    if (t && Date.now() - t < maxAgeMs) return false;   // masih berjalan (tanda lebih tua dari maxAgeMs dianggap basi, mis. skrip terhenti)
    props.setProperty(k, String(Date.now()));
    return true;
  } finally { try { l.releaseLock(); } catch (e2) { /* abaikan */ } }
}
function bgUnlock_(name) { try { PropertiesService.getScriptProperties().deleteProperty('bg_' + name); } catch (e) { /* abaikan */ } }

// ================= 2. Daftar KIKC untuk dropdown =================
function getKikcData() {
  try {
    const seen = {};
    const out = [];
    let nWod = 0, nRph = 0, nGrm = 0, warn = '';

    const wod = getWodSheet_();
    const wLast = wod.getLastRow();
    if (wLast >= 2) {
      const nCols = Math.min(WOD_WIDTH, wod.getMaxColumns() - WOD_FIRST_COL + 1);
      const values = wod.getRange(2, WOD_FIRST_COL, wLast - 1, nCols).getDisplayValues();
      for (let i = 0; i < values.length; i++) {
        const item = mapWod_(padRow_(values[i], WOD_WIDTH));
        if (!item.kikc || item.kikc.toUpperCase() === 'KIKC' || seen[item.kikc]) continue;
        seen[item.kikc] = true; nWod++;
        out.push({ kikc: item.kikc, noBenang: item.noBenang, warna: item.warna, kg: item.kg, cone: item.cone, mesin: item.mesin, ketKikc: item.ketKikc, supplier: item.supplier, src: 'WOD' });
      }
    }

    try {
      const rsh = rphSheet_(SHEET_RPH);
      if (!rsh) {
        warn = 'Sheet "' + SHEET_RPH + '" tidak ditemukan, KIKC dari RPH tidak dimuat.';
      } else if (rsh.getLastRow() >= 2) {
        const rc = rphCols_(rsh);
        if (!rc) {
          warn = 'Kolom "KIKC" tidak ditemukan di baris 1 sheet ' + SHEET_RPH + ', KIKC dari RPH tidak dimuat.';
        } else {
          const rv = rsh.getRange(2, 1, rsh.getLastRow() - 1, rc.n).getDisplayValues();
          for (let i = rv.length - 1; i >= 0; i--) {   // dari baris paling bawah (terbaru); KIKC yang sudah ada di WOD dilewati
            const item = mapRph_(rv[i], rc);
            if (!item.kikc || item.kikc.toUpperCase() === 'KIKC' || seen[item.kikc]) continue;
            seen[item.kikc] = true; nRph++;
            out.push({ kikc: item.kikc, noBenang: item.noBenang, warna: item.warna, kg: item.kg, cone: item.cone, mesin: item.mesin, ketKikc: item.ketKikc, src: 'RPH' });
          }
        }
      }
    } catch (eR) {
      warn = 'Sheet RPH gagal dibaca (' + eR.message + '), KIKC dari RPH tidak dimuat.';
    }

    try {
      const grm = getGrmSheet_();
      if (!grm) {
        warn = (warn ? warn + ' ' : '') + 'Sheet "' + SHEET_GRM + '" tidak ditemukan, KIKC dari GRM tidak dimuat.';
      } else {
        const gLast = grm.getLastRow();
        if (gLast >= 2) {
          const nCols = Math.min(GRM_WIDTH, grm.getMaxColumns() - GRM_FIRST_COL + 1);
          const values = grm.getRange(2, GRM_FIRST_COL, gLast - 1, nCols).getDisplayValues();
          for (let i = 0; i < values.length; i++) {
            const item = mapGrm_(padRow_(values[i], GRM_WIDTH));
            if (!item.kikc || item.kikc.toUpperCase() === 'KIKC' || seen[item.kikc]) continue;
            seen[item.kikc] = true; nGrm++;
            out.push({ kikc: item.kikc, noBenang: item.noBenang, warna: item.warna, kg: item.kg, cone: item.cone, mesin: item.mesin, ketKikc: item.ketKikc, src: 'GRM' });
          }
        }
      }
    } catch (e2) {
      warn = (warn ? warn + ' ' : '') + 'Sheet GRM gagal dibaca (' + e2.message + '), KIKC dari GRM tidak dimuat.';
    }

    idxPut_(out);
    return { success: true, data: out, counts: { wod: nWod, rph: nRph, grm: nGrm }, warn: warn };
  } catch (e) {
    return { error: e.message };
  }
}

// ================= 2b. Tab daftar WOD / GRM / Celup (hanya baca) =================
// Satu panggilan (getLists) mengambil ketiga daftar sekaligus, dan hasilnya disimpan di CacheService
// selama LIST_TTL detik, jadi membuka tab atau pengguna lain tidak perlu membaca sheet lagi.
// force = true (tombol muat ulang) melewati cache dan membaca langsung dari sheet.
const LIST_KEYS = ['wod', 'grm', 'plan', 'clp'];
const LIST_TTL = 90;
const LIST_CHUNK = 40000;
const LIST_PREFIX = 'lst17_';

// Membaca teks tanggal menjadi {y, m, d}; null jika bukan tanggal.
// Format yyyy-mm-dd dikenali apa adanya. Untuk a/b/yyyy: mdy = true dibaca bulan/hari (MM/DD/YYYY), selain itu hari/bulan (DD/MM/YYYY).
// Jika angka bulan lebih dari 12, urutannya otomatis dibalik (mis. "13/10/2026" atau "10/13/26").
function parseDmy_(t, mdy) {
  t = str_(t).trim();
  if (!t) return null;
  let m = t.match(/^(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/);
  if (m) return { y: +m[1], m: +m[2], d: +m[3] };
  m = t.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
  if (m) {
    let d = mdy ? +m[2] : +m[1], mo = mdy ? +m[1] : +m[2], y = +m[3];
    if (y < 100) y += 2000;
    if (mo > 12 && d <= 12) { const x = d; d = mo; mo = x; }
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    return { y: y, m: mo, d: d };
  }
  // Teks seperti "Oct 13, 2026": hanya dicoba jika ada tahun 4 digit dan nama bulan, agar teks biasa ("Mesin 2") tidak salah jadi tanggal
  if (/\d{4}/.test(t) && /[A-Za-z]{3}/.test(t)) {
    const p = Date.parse(t);
    if (!isNaN(p)) { const dt = new Date(p); return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate() }; }
  }
  return null;
}

// Nilai urut dari sel tanggal: tanggal asli Sheet dipakai langsung; teks dibaca lewat parseDmy_.
function sortKey_(v, disp, mdy) {
  if (Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v.getTime())) return v.getTime();
  const x = parseDmy_(disp || v, mdy);
  return x ? new Date(x.y, x.m - 1, x.d).getTime() : 0;
}

// Format tampil seragam DD/MM/YYYY (tanpa jam). Jika tidak terbaca sebagai tanggal, teks asli dipakai apa adanya.
function fmtDmy_(v, disp, tz, mdy) {
  if (Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v.getTime())) return Utilities.formatDate(v, tz, 'dd/MM/yyyy');
  const x = parseDmy_(disp || v, mdy);
  if (!x) return str_(disp || v).trim();
  return ('0' + x.d).slice(-2) + '/' + ('0' + x.m).slice(-2) + '/' + x.y;
}

// Membaca satu blok kolom, mengambil kolom yang diminta (pick = indeks di dalam blok, urutan = urutan tampil).
// keepFn (opsional) menyaring baris berdasarkan seluruh blok. Baris kosong dan baris judul dilewati.
// dateIdx = indeks kolom tanggal di dalam blok (diformat DD/MM/YYYY dan dipakai mengurutkan dari terbaru).
// opts.mdy = teks tanggal di sheet ini berformat MM/DD/YYYY; opts.noSort = jangan urut tanggal (baris paling bawah di atas); opts.asc (bersama noSort) = urutan persis seperti sheet (baris paling atas di atas).
function readList_(sheet, firstCol, width, pick, keepFn, dateIdx, opts) {
  opts = opts || {};
  const last = sheet.getLastRow();
  if (last < 2) return [];
  const nCols = Math.min(width, sheet.getMaxColumns() - firstCol + 1);
  const values = sheet.getRange(2, firstCol, last - 1, nCols).getDisplayValues();
  const raw = sheet.getRange(2, firstCol + dateIdx, last - 1, 1).getValues();   // nilai asli kolom tanggal untuk pengurutan
  const tz = sheet.getParent().getSpreadsheetTimeZone();
  const datePos = pick.indexOf(dateIdx);
  const items = [];
  for (let i = 0; i < values.length; i++) {
    const r = padRow_(values[i], width);
    if (keepFn && !keepFn(r)) continue;
    const row = pick.map(function (k) { return str_(r[k]).trim(); });
    if (!row.some(function (x) { return x; })) continue;
    if (datePos >= 0) row[datePos] = fmtDmy_(raw[i][0], r[dateIdx], tz, opts.mdy);   // semua tanggal jadi DD/MM/YYYY
    items.push({ row: row, key: opts.noSort ? 0 : sortKey_(raw[i][0], r[dateIdx], opts.mdy), i: i });
  }
  if (opts.asc) items.sort(function (x, y) { return x.i - y.i; });   // urutan sheet (baris atas di atas)
  else items.sort(function (x, y) { return (y.key - x.key) || (y.i - x.i); });
  if (opts.rowNos) items.forEach(function (x) { opts.rowNos.push(x.i + 2); });   // nomor baris sheet untuk tiap baris hasil
  return items.map(function (x) { return x.row; });
}

function listResult_(headers, rows) {
  return { success: true, headers: headers, rows: rows, total: rows.length };
}

// Kolom sheet "Plan" dicari menurut JUDUL di baris 1, jadi tetap benar walau kolom baru disisipkan.
// Judul yang tidak ditemukan memakai posisi lama (A..H). Kolom "ALOKASI" (judul diawali ALOKASI) ikut dibaca dan ditaruh paling akhir.
function planCols_(sp) {
  const names = ['KIKC', 'NO BENANG', 'SUPPLIER', 'WARNA', 'MESIN', 'KG', 'CONE', 'KETERANGAN', 'CELUP'];
  const legacy = { 'KIKC': 0, 'NO BENANG': 1, 'WARNA': 2, 'MESIN': 3, 'KG': 4, 'CONE': 5, 'KETERANGAN': 6, 'CELUP': 7 };   // posisi lama bila judul tidak ditemukan (SUPPLIER tidak punya: kosong)
  const n = Math.max(1, Math.min(sp.getMaxColumns() - PLAN_FIRST_COL + 1, 30));
  const head = sp.getRange(1, PLAN_FIRST_COL, 1, n).getDisplayValues()[0].map(function (x) { return str_(x).replace(/\s+/g, ' ').trim().toUpperCase(); });
  const pick = names.map(function (nm) { const k = head.indexOf(nm); return k >= 0 ? k : (legacy[nm] !== undefined ? legacy[nm] : -1); });
  const headers = names.slice();
  let al = -1;
  for (let i = 0; i < head.length; i++) { if (head[i].indexOf('ALOKASI') === 0) { al = i; break; } }
  if (al >= 0) { pick.push(al); headers.push('ALOKASI'); }
  return { pick: pick, headers: headers, width: Math.max.apply(null, pick) + 1, alokasi: al };
}

function buildList_(key) {
  key = String(key || '').toLowerCase();   // kunci daftar selalu huruf kecil: wod, grm, plan, clp
  if (key === 'wod') {
    // A, C, D, E, F, G, I, K, L. Hanya status "B" (kolom O) dan mesin yang tidak berisi "BAK-"
    const rows = readList_(getWodSheet_(), WOD_LIST_FIRST_COL, WOD_LIST_WIDTH, [2, 0, 3, 4, 5, 6, 8, 10, 11], function (r) {
      if (str_(r[WOD_STATUS_IDX]).trim().toUpperCase() !== WOD_STATUS_SHOW) return false;
      if (str_(r[WOD_KIKC_IDX]).trim().toUpperCase() === 'KIKC') return false;
      const mesin = str_(r[WOD_MESIN_IDX]).replace(/\s+/g, '').toUpperCase();
      return mesin.indexOf(WOD_HIDE_MESIN) < 0;
    }, 0, { mdy: !!DATE_TEXT_MDY.wod, noSort: true, asc: true });   // tab WOD mengikuti urutan sheet WOD
    return listResult_(['KIKC', 'TANGGAL', 'NO BENANG', 'WARNA', 'KG', 'CONE', 'MESIN', 'SUPPLIER', 'KETERANGAN', 'NO DBB', 'KODE RESEP', 'TANGGAL BON', 'STATUS BON', 'STATUS WOD'], wodExpandBon_(rows, 9));   // NO DBB dan STATUS BON dari WODMETA (kolom J dan L), satu bon per baris
  }
  if (key === 'grm') {
    // Tab GRM dibaca dari sheet GRM (A TANGGAL | B KIKC | C NO BENANG | D WARNA | E MESIN | F KG | G CONE | H KETERANGAN)
    let gsh = null;
    if (GRM_LIST_SS_ID) {
      const gss = SpreadsheetApp.openById(GRM_LIST_SS_ID);
      gsh = findSheet_(gss, GRM_LIST_SHEET);
    } else {
      gsh = findSheet_(ss_(), GRM_LIST_SHEET);
    }
    if (!gsh) throw new Error('Tab "' + GRM_LIST_SHEET + '" tidak ditemukan untuk tab GRM.');
    const rows = readList_(gsh, GRM_LIST_FIRST_COL, GRM_LIST_WIDTH, [1, 0, 2, 3, 4, 5, 6, 7], function (r) {
      return str_(r[1]).trim().toUpperCase() !== 'KIKC';
    }, 0, { mdy: !!DATE_TEXT_MDY.grm });
    // Kolom virtual TGL CELUP (tab Celup / sheet CLP) dan TGL PACK (sheet PACK) menurut KIKC; tidak ditulis ke sheet GRM
    let cmap = {}, pmap = {};
    try { cmap = clpDateMap_(); } catch (eC) { cmap = {}; }
    try { pmap = getPackMap_(false).map || {}; } catch (eP) { pmap = {}; }
    const cmapC = Object.create(null);   // cadangan: KIKC dicocokkan tanpa spasi/tanda baca (ZZN-26J215 = ZZN26J215)
    Object.keys(cmap).forEach(function (x) { const c = compactKikc_(x); if (c && !cmapC[c]) cmapC[c] = cmap[x]; });
    rows.forEach(function (r) { const k = normKikc_(r[0]); r.push(cmap[k] || cmapC[compactKikc_(k)] || '', pmap[k] || ''); });
    return listResult_(['KIKC', 'TANGGAL', 'NO BENANG', 'WARNA', 'MESIN', 'KG', 'CONE', 'KETERANGAN', 'TGL CELUP', 'TGL PACK'], rows);
  }
  if (key === 'plan') {
    // Urutan tampil: KIKC, No Benang, Supplier, Warna, Mesin, Kg, Cone, Keterangan, Celup (kolom dicari menurut judul baris 1; Celup diformat DD/MM/YYYY jika berisi tanggal)
    const sp = findSheet_(ss_(), SHEET_PLAN);
    if (!sp) throw new Error('Tab "' + SHEET_PLAN + '" tidak ditemukan di spreadsheet. Buat sheet bernama "' + SHEET_PLAN + '" (atau jalankan siapkanSheetPlan dari editor Apps Script).');
    const pc = planCols_(sp);
    const rowNos = [];
    let rows = readList_(sp, PLAN_FIRST_COL, pc.width, pc.pick, function (r) {
      return str_(r[pc.pick[0]]).trim().toUpperCase() !== 'KIKC';
    }, pc.pick[8], { mdy: !!DATE_TEXT_MDY.plan, noSort: true, rowNos: rowNos });
    // Baris tanpa KIKC dibuang (mis. sisa isi kolom Alokasi lama di bawah data Plan), supaya tidak jadi baris kosong di tab Plan, hitungan, dan CSV
    const keep = [];
    rows.forEach(function (r, i) { if (str_(r[0]).trim()) keep.push(i); });
    if (keep.length !== rows.length) {
      const rn = keep.map(function (i) { return rowNos[i]; });
      rows = keep.map(function (i) { return rows[i]; });
      rowNos.length = 0; rn.forEach(function (n) { rowNos.push(n); });
    }
    // Alokasi mesin diambil dari sheet "Alokasi" menurut KIKC, BUKAN dari posisi baris di sheet Plan.
    // Jadi baris Plan boleh bertambah, dihapus, diurutkan ulang atau ditimpa: alokasi tetap mengikuti KIKC-nya.
    const headers = pc.headers.slice();
    let ai = headers.indexOf('ALOKASI');
    if (ai < 0) { headers.push('ALOKASI'); ai = headers.length - 1; }
    const al = readAlokasi_(), saved = al.vals;
    const migrasi = [];
    rows.forEach(function (r) {
      const k = normKikc_(r[0]);
      // Isi kolom Alokasi lama di sheet Plan hanya dipakai SEKALI (saat sheet "Alokasi" belum ada); sesudah itu diabaikan karena posisinya bisa tidak cocok lagi dengan KIKC
      const old = (!al.exists && ai < r.length) ? str_(r[ai]).trim() : '';
      let v;
      if (Object.prototype.hasOwnProperty.call(saved, k)) v = saved[k];
      else { v = old; if (old && k) migrasi.push([k, old]); }   // alokasi lama disalin sekali ke sheet Alokasi
      if (ai < r.length) r[ai] = v; else r.push(v);
    });
    if (migrasi.length) { try { saveAlokasiBatch_(migrasi); } catch (e) { /* dicoba lagi saat daftar dimuat berikutnya */ } }
    const res = listResult_(headers, rows);
    res.rowNos = rowNos;   // dipakai tab Plan untuk mengubah kolom Alokasi
    return res;
  }
  // Tab Celup: spreadsheet KIKCDB, Sheet1, kolom B..CD (lihat CLP_SRC_PICK). Urutan = baris terakhir di sheet tampil paling atas.
  const sh = findSheet_(SpreadsheetApp.openById(CLP_SRC_SS_ID), CLP_SRC_SHEET);
  if (!sh) throw new Error('Sheet "' + CLP_SRC_SHEET + '" tidak ditemukan di spreadsheet KIKCDB.');
  const pick = CLP_SRC_PICK.map(function (n) { return n - 1; });   // nomor kolom (B = 1) -> indeks di dalam blok
  const rows = readList_(sh, CLP_SRC_FIRST_COL, CLP_SRC_WIDTH, pick, function (r) {
    return str_(r[pick[0]]).trim().toUpperCase() !== 'KIKC';
  }, pick[1], { mdy: !!DATE_TEXT_MDY.clp, noSort: true });   // tanpa urut tanggal: baris paling bawah di sheet tampil paling atas
  const headers = CLP_SRC_HEADS.slice();
  for (let i = CLP_SRC_HEADS.length; i < pick.length; i++) {   // kolom tambahan: judulnya diambil dari baris 1 sheet sumber
    let nm = '';
    try { nm = str_(sh.getRange(1, CLP_SRC_FIRST_COL + pick[i]).getDisplayValue()).replace(/\s+/g, ' ').trim().toUpperCase(); } catch (eH) { nm = ''; }
    if (!nm || headers.indexOf(nm) >= 0) nm = 'KOLOM ' + (i + 1);
    headers.push(nm);
  }
  // Shift tab Celup: P = Shift 1, S = Shift 2, M = Shift 3, N = kosong; nilai lain apa adanya
  const iSh = headers.indexOf('SHIFT');
  if (iSh >= 0) rows.forEach(function (r) { r[iSh] = shiftName_(r[iSh]); });
  // Kolom virtual SUPPLIER (dari WOD menurut KIKC), disisipkan setelah NO BENANG
  try {
    const sm = supplierMap_(), iK = headers.indexOf('KIKC'), iB = headers.indexOf('NO BENANG');
    if (iK >= 0 && iB >= 0) {
      headers.splice(iB + 1, 0, 'SUPPLIER');
      rows.forEach(function (r) { r.splice(iB + 1, 0, sm[normKikc_(r[iK])] || ''); });
    }
  } catch (eS) { /* tanpa supplier */ }
  return listResult_(headers, rows);
}

function shiftName_(v) {
  const t = str_(v).trim(), u = t.toUpperCase();
  return u === 'P' ? 'Shift 1' : u === 'S' ? 'Shift 2' : u === 'M' ? 'Shift 3' : u === 'N' ? '' : t;
}

function listCacheGet_(key) {
  try {
    const cache = CacheService.getScriptCache();
    const n = parseInt(cache.get(LIST_PREFIX + key + '_n') || '0', 10);
    if (!n) return null;
    const keys = [];
    for (let i = 0; i < n; i++) keys.push(LIST_PREFIX + key + '_' + i);
    const got = cache.getAll(keys);
    let s = '';
    for (let i = 0; i < n; i++) {
      const c = got[LIST_PREFIX + key + '_' + i];
      if (c === undefined || c === null) return null;
      s += c;
    }
    return JSON.parse(s);
  } catch (e) { return null; }
}

function listCacheDel_(key) { try { CacheService.getScriptCache().remove(LIST_PREFIX + key + '_n'); } catch (e) { /* abaikan */ } }

function listCachePut_(key, obj, ttl) {
  try {
    const s = JSON.stringify(obj);
    const n = Math.ceil(s.length / LIST_CHUNK), put = {};
    for (let i = 0; i < n; i++) put[LIST_PREFIX + key + '_' + i] = s.substr(i * LIST_CHUNK, LIST_CHUNK);
    put[LIST_PREFIX + key + '_n'] = String(n);
    CacheService.getScriptCache().putAll(put, ttl || LIST_TTL);
  } catch (e) { /* terlalu besar untuk cache: tidak masalah, tetap dibaca dari sheet */ }
}

function getList(key, force) {
  try {
    key = String(key || '').toLowerCase();
    if (LIST_KEYS.map(function (x) { return x.toLowerCase(); }).indexOf(key) < 0) throw new Error('Daftar tidak dikenal: ' + key);
    if (!force) {
      const hit = listCacheGet_(key);
      if (hit) return hit;
    }
    const res = buildList_(key);
    listCachePut_(key, res);
    return res;
  } catch (e) {
    return { error: e.message };
  }
}

function getLists(force) {
  const lists = {};
  LIST_KEYS.forEach(function (k) { if (k.toLowerCase() === 'plan') return; lists[k.toLowerCase()] = getList(k, force); });   // Plan tidak ikut: tab Plan membaca sheet Plan Harian (getPlanHari)
  return { success: true, lists: lists };
}

// Status mesin STOP / Ready (tombol di tab Mesin). Disimpan di Script Properties, jadi sama untuk semua pengguna.
// Nilai awal (sebelum pernah diubah) ada di MESIN_STOP_AWAL.
const MESIN_STOP_AWAL = ['A50', 'A12'];
// Jumlah siklus per hari (3 shift = 3 siklus, 1 lot per shift per mesin). Kapasitas mesin di tab Mesin = angka di bawah x MESIN_SIKLUS.
const MESIN_SIKLUS = 3;
// Kapasitas tiap mesin PER SIKLUS (Kg). Dipakai tab Mesin: judul mesin, persentase beban, dan hasil unduh PDF/PNG.
// Untuk mengubah kapasitas cukup edit angka di sini lalu Deploy versi baru.
const MESIN_KAPASITAS = {
  A18: 918, A20: 432, A21: 90, A0: 12, A25: 24, A50: 54, A100: 108,
  A8: 44, A9: 44, A10: 44, A11: 165, A12: 165, A13: 165, A14: 165, A15: 165,
  A16: 242, A17: 351
};
function readMesinStop_() {
  const v = PropertiesService.getScriptProperties().getProperty('mesinStop');
  if (v === null || v === undefined) return MESIN_STOP_AWAL.slice();
  try { const a = JSON.parse(v); if (Array.isArray(a)) return a.map(String); } catch (e) { /* jatuh ke nilai awal */ }
  return MESIN_STOP_AWAL.slice();
}
function setMesinStop(mesin, stop, mode) {
  needAdmin_(mode);
  const m = str_(mesin).replace(/\s+/g, '').toUpperCase();
  if (!/^[A-Z0-9]{1,10}$/.test(m)) throw new Error('Nama mesin tidak valid.');
  const lock = lock_();
  try {
    const list = readMesinStop_().filter(function (x) { return x !== m; });
    if (stop === true || stop === 'true') list.push(m);
    PropertiesService.getScriptProperties().setProperty('mesinStop', JSON.stringify(list));
    return { stop: list };
  } finally {
    unlock_(lock);
  }
}

// ---------- Status Lot: SISA ORDER / PENDING (kolom virtual tab Plan, disimpan menurut KIKC) ----------
// SISA   = order lot ini di Plan belum terealisasi celup: kolom CELUP di tab Plan tampil "Sisa Order".
// PENDING = lot batal diplan / ditarik: Plan pada tanggal ini dan sebelumnya tidak lagi menghitungnya sebagai Sisa Order; bila di hari lain
//           lot dibuat di Plan lagi, statusnya baru (bukan Sisa Order). TANGGAL = hari status dicentang (yyyy-MM-dd).
function statusLotSheet_() {
  const ss = ss_();
  let sh = findSheet_(ss, SHEET_STATUS_LOT);
  if (!sh) {
    sh = ss.insertSheet(SHEET_STATUS_LOT);
    sh.getRange('A:D').setNumberFormat('@');
    sh.getRange(1, 1, 1, 4).setValues([['KIKC', 'STATUS', 'TANGGAL', 'DIUBAH']]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}
// { KIKC: { s: 'PENDING', d: 'yyyy-MM-dd' } }; baris berstatus kosong dilewati
function readStatusLot_() {
  const out = Object.create(null);
  try {
    const sh = findSheet_(ss_(), SHEET_STATUS_LOT);
    if (!sh || sh.getLastRow() < 2) return out;
    sh.getRange(2, 1, sh.getLastRow() - 1, 3).getDisplayValues().forEach(function (c) {
      const k = normKikc_(c[0]), st = str_(c[1]).trim().toUpperCase();
      if (!k || k === 'KIKC' || st !== 'PENDING') return;   // centang SISA ORDER sudah dihapus: Sisa Order dihitung otomatis; status SISA lama diabaikan
      out[k] = { s: st, d: str_(c[2]).trim() };
    });
  } catch (e) { /* tanpa status: aturan Plan biasa */ }
  return out;
}
// status: 'SISA' | 'PENDING' | '' (hapus centang). Satu KIKC hanya punya satu status.
function setStatusLot(kikc, status, mode, planDate) {   // planDate (yyyy-MM-dd, opsional) = tanggal Plan yang sedang dibuka saat dicentang
  needAdmin_(mode);
  const k = normKikc_(kikc);
  if (!k) throw new Error('KIKC kosong.');
  const st = str_(status).trim().toUpperCase();
  if (st !== '' && st !== 'PENDING') throw new Error('Status tidak dikenal.');
  const tz = ss_().getSpreadsheetTimeZone();
  const todayReal = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const today = /^\d{4}-\d{2}-\d{2}$/.test(str_(planDate)) ? str_(planDate) : todayReal;   // TANGGAL status = tanggal Plan yang dicentang (Plan tanggal itu dan sebelumnya tidak menghitung lot ini)
  const stamp = Utilities.formatDate(new Date(), tz, 'dd/MM/yyyy HH:mm');
  const lock = lock_();
  try {
    const sh = statusLotSheet_();
    const last = sh.getLastRow();
    let row = 0;
    if (last >= 2) sh.getRange(2, 1, last - 1, 1).getDisplayValues().forEach(function (c, i) { if (!row && normKikc_(c[0]) === k) row = i + 2; });
    const vals = [[st, st ? today : '', stamp]];
    if (row) sh.getRange(row, 2, 1, 3).setNumberFormat('@').setValues(vals);
    else if (st) sh.getRange(Math.max(last, 1) + 1, 1, 1, 4).setNumberFormat('@').setValues([[k, st, today, stamp]]);
    SpreadsheetApp.flush();
    try { CacheService.getScriptCache().remove(LIST_PREFIX + 'plan_n'); } catch (e) { /* abaikan */ }
  } finally {
    unlock_(lock);
  }
  return { kikc: k, status: st, tanggal: st ? today : '' };
}

// ---------- Alokasi mesin per KIKC ----------
// Disimpan di sheet "Alokasi" (A KIKC | B ALOKASI | C DIUBAH), dikunci dengan KIKC, bukan nomor baris.
// Sheet Plan tidak pernah diubah oleh aplikasi, jadi pembaruan Plan (tambah, hapus, urut ulang, tempel data baru) tidak menggeser alokasi.
function alokasiSheet_() {
  const ss = ss_();
  let sh = findSheet_(ss, SHEET_ALOKASI);
  if (!sh) {
    sh = ss.insertSheet(SHEET_ALOKASI);
    sh.getRange('A:C').setNumberFormat('@');
    sh.getRange(1, 1, 1, 3).setValues([['KIKC', 'ALOKASI', 'DIUBAH']]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Membaca semua alokasi: { vals: {KIKC: 'A9'}, rows: {KIKC: nomorBaris} }. Alokasi kosong ('') tetap tercatat sebagai "sengaja dikosongkan".
function readAlokasi_() {
  const out = { vals: {}, rows: {}, exists: false };
  const sh = findSheet_(ss_(), SHEET_ALOKASI);
  if (!sh) return out;
  out.exists = true;
  const last = sh.getLastRow();
  if (last < 2) return out;
  sh.getRange(2, 1, last - 1, 2).getDisplayValues().forEach(function (c, i) {
    const k = normKikc_(c[0]);
    if (!k || k === 'KIKC') return;
    out.vals[k] = str_(c[1]).replace(/\s+/g, '').toUpperCase();
    out.rows[k] = i + 2;
  });
  return out;
}

// Simpan banyak alokasi sekaligus (pasangan [KIKC, nilai]); KIKC yang sudah ada diperbarui, yang baru ditambahkan di bawah.
function saveAlokasiBatch_(pairs) {
  const lock = lock_();
  try {
    const sh = alokasiSheet_();
    const cur = readAlokasi_();
    const stamp = Utilities.formatDate(new Date(), ss_().getSpreadsheetTimeZone(), 'dd/MM/yyyy HH:mm');
    const add = [];
    pairs.forEach(function (p) {
      const k = normKikc_(p[0]), v = str_(p[1]).replace(/\s+/g, '').toUpperCase();
      if (!k) return;
      if (cur.rows[k]) { sh.getRange(cur.rows[k], 2, 1, 2).setValues([[v, stamp]]); }
      else if (!Object.prototype.hasOwnProperty.call(cur.vals, k)) { add.push([k, v, stamp]); cur.vals[k] = v; }
    });
    if (add.length) {
      const r0 = Math.max(sh.getLastRow(), 1) + 1;
      sh.getRange(r0, 1, add.length, 3).setNumberFormat('@').setValues(add);
    }
    SpreadsheetApp.flush();
    try { CacheService.getScriptCache().remove(LIST_PREFIX + 'plan_n'); } catch (e) { /* abaikan */ }
  } finally {
    unlock_(lock);
  }
}

// Mengisi alokasi mesin satu KIKC pada Plan satu tanggal (dipanggil dari tab Plan). Disimpan di kolom ALOKASI sheet "Plan Harian" (baris tanggal itu + KIKC),
// dan dicatat juga di sheet "Alokasi" sebagai isian awal untuk Get Plan berikutnya. rowNo tidak dipakai lagi.
function setAlokasi(rowNo, kikc, value, mode, iso) {
  needAdmin_(mode);
  iso = planIsoOk_(iso);
  if (!planEditableIso_(iso)) throw new Error('Plan tanggal yang sudah lewat hanya bisa dilihat.');
  const want = normKikc_(kikc);
  if (!want) throw new Error('KIKC kosong.');
  let v = str_(value).replace(/\s+/g, '').toUpperCase();
  if (/^\d+$/.test(v)) v = 'A' + v;   // ketik 9 = A9
  if (v.length > 12) throw new Error('Isi alokasi terlalu panjang.');
  const lock = lock_();
  try {
    const sh = findSheet_(ss_(), SHEET_PLAN_HARIAN);
    if (!sh || sh.getLastRow() < 2) throw new Error('Plan tanggal ini belum dibuat. Gunakan Create > Get Plan > Save.');
    const dmy = iso.split('-').reverse().join('/');
    const col = sh.getRange(2, 1, sh.getLastRow() - 1, 2).getDisplayValues();   // A TANGGAL, B KIKC
    let n = 0;
    col.forEach(function (c, i) {
      if (str_(c[0]).trim() === dmy && normKikc_(c[1]) === want) { sh.getRange(i + 2, 7).setValue(v); n++; }   // G = ALOKASI
    });
    if (!n) throw new Error('KIKC ' + want + ' tidak ada di Plan tanggal ini.');
    SpreadsheetApp.flush();
  } finally {
    unlock_(lock);
  }
  saveAlokasiBatch_([[want, v]]);
  return { value: v };
}

// Reset: mengosongkan semua alokasi mesin pada Plan satu tanggal (kolom ALOKASI di "Plan Harian") dan isi sheet "Alokasi" (isian awal Get Plan). Sheet Plan tidak disentuh.
function resetAlokasi(mode, iso) {
  needAdmin_(mode);
  iso = planIsoOk_(iso);
  if (!planEditableIso_(iso)) throw new Error('Plan tanggal yang sudah lewat hanya bisa dilihat.');
  const lock = lock_();
  try {
    let n = 0;
    const sh = findSheet_(ss_(), SHEET_PLAN_HARIAN);
    if (sh && sh.getLastRow() >= 2) {
      const dmy = iso.split('-').reverse().join('/');
      const last = sh.getLastRow();
      const a = sh.getRange(2, 1, last - 1, 1).getDisplayValues(), g = sh.getRange(2, 7, last - 1, 1).getDisplayValues();
      let changed = false;
      for (let i = 0; i < a.length; i++) {
        if (str_(a[i][0]).trim() === dmy && str_(g[i][0]).trim()) { g[i][0] = ''; n++; changed = true; }
      }
      if (changed) sh.getRange(2, 7, last - 1, 1).setValues(g);
    }
    const al = alokasiSheet_();
    const lastA = al.getLastRow();
    if (lastA >= 2) al.getRange(2, 1, lastA - 1, Math.max(al.getLastColumn(), 3)).clearContent();
    SpreadsheetApp.flush();
    try { CacheService.getScriptCache().remove(LIST_PREFIX + 'plan_n'); } catch (e) { /* abaikan */ }
    return { cleared: n };
  } finally {
    unlock_(lock);
  }
}

// ---------- Plan Harian ----------
// Alur: tab Plan > Create > tentukan tanggal > Get Plan (membaca sheet "Plan" hasil importrange, TIDAK diubah) > Save (menyalin ke sheet "Plan Harian").
// Tab Plan hanya membaca sheet "Plan Harian". Satu tanggal = satu salinan; Save ulang pada tanggal yang sama menggantikan salinan tanggal itu
// (alokasi mesin yang sudah diisi pada tanggal itu dipertahankan menurut KIKC). Sheet "Plan Harian":
// TANGGAL | KIKC | NO BENANG | SUPPLIER | WARNA | MESIN | ALOKASI | KG | CONE | KETERANGAN | CELUP | DISIMPAN
// Tipe kolom: TANGGAL = tanggal, KG = angka desimal, CONE = angka bulat, CELUP = tanggal ("Sisa Order" tetap teks), DISIMPAN = tanggal+jam (dd/MM/yyyy HH:mm).
// Tanggal hari ini dan ke depan boleh dibuat/diubah alokasinya; tanggal yang sudah lewat hanya riwayat (hanya lihat).
const PLAN_HARIAN_HEAD = ['TANGGAL', 'KIKC', 'NO BENANG', 'SUPPLIER', 'WARNA', 'MESIN', 'ALOKASI', 'KG', 'CONE', 'KETERANGAN', 'CELUP', 'DISIMPAN'];

function planHarianSheet_() {
  const ss = ss_();
  let sh = findSheet_(ss, SHEET_PLAN_HARIAN);
  if (!sh) {
    sh = ss.insertSheet(SHEET_PLAN_HARIAN);
    sh.getRange('B:J').setNumberFormat('@');   // KIKC, No Benang, dst. teks apa adanya; kolom tanggal/angka diformat saat Save
    sh.getRange(1, 1, 1, PLAN_HARIAN_HEAD.length).setValues([PLAN_HARIAN_HEAD]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function planTz_() { return ss_().getSpreadsheetTimeZone(); }
// Batas Sisa Order: lot yang CELUP-nya masih kosong dianggap "Sisa Order" bila sampai pukul 09:00 (SISA_JAM) hari SESUDAH tanggal Plan belum ada tanggal Celup / input data.
const SISA_JAM = 9;
function planSisaLewat_(iso) {
  try {
    if (!planIsoOk_(iso)) return false;
    const t = Utilities.parseDate(iso + ' ' + (SISA_JAM < 10 ? '0' : '') + SISA_JAM + ':00', planTz_(), 'yyyy-MM-dd HH:mm').getTime() + 86400000;
    return Date.now() >= t;
  } catch (e) { return false; }
}
function planIso_(dmy) { const p = str_(dmy).split('/'); return p.length === 3 ? p[2] + '-' + p[1] + '-' + p[0] : ''; }
function planIsoOk_(iso) {
  iso = str_(iso).trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) throw new Error('Tanggal Plan tidak valid.');
  return iso;
}
function planEditableIso_(iso) { return iso >= Utilities.formatDate(new Date(), planTz_(), 'yyyy-MM-dd'); }

// Isi sheet Plan seperti yang tampil di tab Plan (urutan kolom tampil; CELUP = tanggal celup atau "Sisa Order").
// plan = hasil buildList_('plan'). ALOKASI awal = isi sheet "Alokasi" menurut KIKC.
// ---- Tipe kolom sheet "Plan Harian": TANGGAL (tanggal), KG (angka desimal), CONE (angka bulat), CELUP (tanggal; "Sisa Order" tetap teks), DISIMPAN (tanggal+jam) ----
const PLAN_HARIAN_FMT = ['dd/MM/yyyy', '@', '@', '@', '@', '@', '@', '#,##0.00', '0', '@', 'dd/MM/yyyy', 'dd/MM/yyyy HH:mm'];
// Teks angka format Indonesia/Inggris ("67,5", "1.234,5", "67.5") -> angka; bukan angka -> null
function numId_(v) {
  let t = str_(v).replace(/\s+/g, '');
  if (!t || !/^-?[\d.,]+$/.test(t)) return null;
  const c = t.lastIndexOf(','), d = t.lastIndexOf('.');
  if (c >= 0 && d >= 0) t = c > d ? t.replace(/\./g, '').replace(',', '.') : t.replace(/,/g, '');
  else if (c >= 0) t = t.replace(/,/g, '.');
  else if (d >= 0 && /^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  const n = parseFloat(t);
  return isNaN(n) ? null : n;
}
function kgCell_(v) { const n = numId_(v); return n === null ? str_(v).trim() : Math.round(n * 100) / 100; }
function coneCell_(v) { const n = numId_(v); return n === null ? str_(v).trim() : Math.round(n); }
function dateCell_(v) {   // "dd/MM/yyyy" -> tanggal; teks lain (mis. "Sisa Order") tetap teks
  const t = str_(v).trim();
  return /^\d{2}\/\d{2}\/\d{4}$/.test(t) ? Utilities.parseDate(t, planTz_(), 'dd/MM/yyyy') : t;
}
function stampCell_(v) {
  const t = str_(v).trim();
  return /^\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}$/.test(t) ? Utilities.parseDate(t, planTz_(), 'dd/MM/yyyy HH:mm') : t;
}
function planRowTyped_(dmy, x, stamp) {   // x = 10 kolom (KIKC .. CELUP), stamp = Date
  return [Utilities.parseDate(dmy, planTz_(), 'dd/MM/yyyy'), x[0], x[1], x[2], x[3], x[4], x[5], kgCell_(x[6]), coneCell_(x[7]), x[8], dateCell_(x[9]), stamp];
}
function planFmtRows_(n) { const a = []; for (let i = 0; i < n; i++) a.push(PLAN_HARIAN_FMT.slice()); return a; }

// Lot "Sisa Order" bawaan hari sebelumnya: KIKC yang ada di salinan Plan Harian tanggal SEBELUM iso dan belum bertanggal Celup saat itu
// (kolom CELUP kosong atau "Sisa Order"). Selama lot itu masih ada di Plan dan belum celup, labelnya tetap "Sisa Order",
// walaupun belum ada satu pun baris Plan yang bertanggal Celup.
function planCarry_(iso, rowsOut) {   // rowsOut (opsional): KIKC -> { d, row } baris Plan Harian terakhir (10 kolom) sebelum tanggal iso
  const out = Object.create(null);
  if (!iso) return out;
  const stp = readStatusLot_();   // lot PENDING: Plan pada tanggal status dicentang atau sebelumnya tidak dihitung (lot dianggap ditarik)
  let clpd0 = {}; try { clpd0 = clpDateMap_(); } catch (eCd) { clpd0 = {}; }
  try {
    const sh = findSheet_(ss_(), SHEET_PLAN_HARIAN);
    if (!sh || sh.getLastRow() < 2) return out;
    sh.getRange(2, 1, sh.getLastRow() - 1, 11).getDisplayValues().forEach(function (c) {
      const d = planIso_(str_(c[0]).trim());   // yyyy-MM-dd
      if (!d || d >= iso) return;   // hanya tanggal sebelum tanggal yang dibuat
      const k = normKikc_(c[1]);
      let cel = str_(c[10]).trim();
      const ci0 = planIso_(cel);
      if (ci0 && ci0 > d) cel = '';
      const cx = k && clpd0[k] ? planIso_(clpd0[k]) : '';
      if (cx && cx <= d) return;   // REAL = true pada tanggal Plan itu (sudah celup menurut tab Celup)   // tanggal celup tersimpan SESUDAH tanggal Plan itu = pada tanggal Plan tersebut belum terealisasi
      if (k && stp[k] && stp[k].s === 'PENDING' && iso >= stp[k].d) return;   // PENDING = lot dibatalkan: berlaku mulai tanggal Plan saat dicentang, tidak pernah jadi Sisa Order
      if (k && (!cel || /^sisa\s*order$/i.test(cel)) && (!out[k] || d < out[k])) out[k] = d;
      if (rowsOut && k && (!cel || /^sisa\s*order$/i.test(cel)) && (!rowsOut[k] || d >= rowsOut[k].d)) rowsOut[k] = { d: d, row: c.slice(1, 11).map(function (x) { return str_(x).trim(); }) };   // isi = tanggal Plan paling awal (yyyy-MM-dd) lot ini mulai belum celup
    });
  } catch (e) { /* tanpa riwayat: aturan lama (has) tetap berlaku */ }
  return out;
}

function planSnapshotBuild_(plan, iso) {
  plan = plan || buildList_('plan');
  const carry = planCarry_(iso);
  const h = plan.headers, ix = function (n) { return h.indexOf(n); };
  const cols = ['KIKC', 'NO BENANG', 'SUPPLIER', 'WARNA', 'MESIN', 'ALOKASI', 'KG', 'CONE', 'KETERANGAN'].map(ix);
  const iK = ix('KIKC'), iC = ix('CELUP');
  // Tanggal celup menurut KIKC dari tab Celup (baris pertama = tanggal terbaru)
  let clp = null; try { clp = getList('clp', false); } catch (e) { clp = null; }
  const clpMap = Object.create(null);
  if (clp && !clp.error && clp.rows) {
    const ck = clp.headers.indexOf('KIKC'), ct = clp.headers.indexOf('TANGGAL');
    if (ck >= 0 && ct >= 0) clp.rows.forEach(function (r) {
      const k = str_(r[ck]).trim().toUpperCase();
      if (k && !clpMap[k]) clpMap[k] = str_(r[ct]).trim();
    });
  }
  // Lot yang sudah ada di tab Celup (CLP) dengan tanggal SEBELUM tanggal planning tidak bisa diplan lagi (sudah celup). Lot yang celup pada/ sesudah tanggal planning tetap ikut.
  let excluded = 0;
  const src = plan.rows.filter(function (r) {
    const k = str_(r[iK]).trim().toUpperCase(), d = (k && clpMap[k]) ? planIso_(clpMap[k]) : '';
    if (d && iso && d < iso) { excluded++; return false; }
    return true;
  });
  const kemarin = Utilities.formatDate(new Date(Date.now() - 86400000), planTz_(), 'dd/MM/yyyy');
  const eff = src.map(function (r) {
    const k = str_(r[iK]).trim().toUpperCase();
    if (k && clpMap[k]) { const ce = planIso_(clpMap[k]); return (ce && iso && ce > iso) ? '' : clpMap[k]; }   // celup terealisasi SESUDAH tanggal Plan = pada tanggal Plan ini masih kosong
    const v = iC >= 0 ? str_(r[iC]).trim() : '';
    if (v && !/^sisa\s*order$/i.test(v)) return kemarin;   // tanggal dari kolom Celup sheet Plan = TODAY()-1 (aturan tab Plan)
    return '';
  });
  const stl = readStatusLot_();   // SISA ORDER / PENDING dari tab Plan
  const rows = src.map(function (r, i) {
    const kk = normKikc_(r[iK]), sl = stl[kk];
    // "Sisa Order" = belum celup DAN (batas pukul 09:00 hari sesudah tanggal Plan sudah lewat, ATAU lot ini sisa dari Plan hari sebelumnya)
    let sisa = !!carry[kk];   // Sisa Order hanya untuk lot yang belum celup di Plan tanggal SEBELUMNYA; tanggal Plan awal tidak otomatis jadi Sisa Order
    let cel = eff[i];
    if (sl && sl.s === 'PENDING' && iso >= sl.d) { sisa = false; if (/^sisa\s*order$/i.test(cel)) cel = ''; }   // PENDING: lot ditarik, bukan Sisa Order
    return cols.map(function (c) { return c >= 0 ? str_(r[c]).trim() : ''; }).concat([cel || (sisa ? 'Sisa Order' : '')]);
  });
  return { headers: PLAN_HARIAN_HEAD.slice(1, 11), rows: rows, excluded: excluded };
}

// Tulis salinan Plan satu tanggal ke sheet "Plan Harian" (mengganti baris tanggal itu). rows = 10 kolom (KIKC .. CELUP).
function writePlanHarian_(iso, rows) {
  const dmy = iso.split('-').reverse().join('/');
  const lock = lock_();
  try {
    const sh = planHarianSheet_();
    const last = sh.getLastRow();
    const keep = {};   // alokasi yang sudah ada pada tanggal ini, menurut KIKC
    let allCleared = false;
    if (last >= 2) {
      const col = sh.getRange(2, 1, last - 1, 7).getDisplayValues();
      const del = [];
      col.forEach(function (c, i) {
        if (str_(c[0]).trim() !== dmy) return;
        del.push(i + 2);
        const k = normKikc_(c[1]), a = str_(c[6]).trim();
        if (k && a) keep[k] = a;
      });
      if (del.length && del.length === last - 1) { sh.getRange(2, 1, last - 1, PLAN_HARIAN_HEAD.length).clearContent(); allCleared = true; }   // semua baris data: kosongkan saja (sheet harus punya baris non-judul)
      else {
        let end = del.length - 1;   // hapus dari bawah, per blok baris berurutan
        while (end >= 0) {
          let start = end;
          while (start > 0 && del[start - 1] === del[start] - 1) start--;
          sh.deleteRows(del[start], end - start + 1);
          end = start - 1;
        }
      }
    }
    const stamp = new Date();
    const data = rows.map(function (r) {
      const x = r.slice(), k = normKikc_(x[0]);
      if (Object.prototype.hasOwnProperty.call(keep, k)) x[5] = keep[k];   // alokasi yang sudah diisi pada tanggal ini tidak hilang saat Save ulang
      return planRowTyped_(dmy, x, stamp);
    });
    const r0 = allCleared ? 2 : Math.max(sh.getLastRow(), 1) + 1;
    sh.getRange(r0, 1, data.length, PLAN_HARIAN_HEAD.length).setNumberFormats(planFmtRows_(data.length)).setValues(data);
    SpreadsheetApp.flush();
    try { CacheService.getScriptCache().remove('plan_dates'); } catch (e) { /* abaikan */ }
    return { saved: data.length };
  } finally {
    unlock_(lock);
  }
}

// ---- Sumber data Plan: sheet "Plan" (importrange) dan/atau sheet "RPH" ----
// Aturan anti-ganda: satu KIKC hanya satu baris. Sheet Plan didahulukan; lot RPH hanya DITAMBAHKAN bila KIKC-nya belum ada di sheet Plan.
// Dari RPH diabaikan: KIKC ganda di RPH (baris paling bawah dipakai), lot yang sudah celup sebelum tanggal Plan (tab Celup), dan baris RPH yang bertanggal lebih dari PLAN_RPH_HARI hari sebelum tanggal Plan (bila RPH punya kolom tanggal).
const PLAN_RPH_HARI = 14;
function planRphExtra_(plan, iso) {
  const out = { rows: [], keys: [], dupPlan: 0, sudahCelup: 0, lama: 0, err: '' };
  try {
    const sh = rphSheet_(SHEET_RPH);
    if (!sh || sh.getLastRow() < 2) { out.err = 'Sheet RPH kosong atau tidak ditemukan.'; return out; }
    const c = rphCols_(sh);
    if (!c) { out.err = 'Kolom KIKC tidak ditemukan di sheet RPH.'; return out; }
    const h = plan.headers, ix = function (n) { return h.indexOf(n); }, iK = ix('KIKC');
    if (iK < 0) return out;
    const have = Object.create(null);
    plan.rows.forEach(function (r) { const k = normKikc_(r[iK]); if (k) have[k] = 1; });
    const clp = clpDateMap_(), seen = Object.create(null);
    let minD = '';
    if (iso) { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() - PLAN_RPH_HARI); minD = d.toISOString().slice(0, 10); }
    const vals = sh.getRange(2, 1, sh.getLastRow() - 1, c.n).getDisplayValues();
    const put = function (arr, name, v) { const i = ix(name); if (i >= 0) arr[i] = str_(v).trim(); };
    for (let i = vals.length - 1; i >= 0; i--) {   // dari bawah: baris terbaru menang
      const m = mapRph_(vals[i], c), k = normKikc_(m.kikc);
      if (!k || seen[k]) continue;
      seen[k] = 1;
      if (have[k]) { out.dupPlan++; continue; }
      const cd = clp[k] ? planIso_(clp[k]) : '';
      if (cd && iso && cd < iso) { out.sudahCelup++; continue; }
      if (c.tgl >= 0 && minD) { const td = planIso_(str_(vals[i][c.tgl]).trim()); if (td && td < minD) { out.lama++; continue; } }
      const arr = new Array(h.length);
      for (let j = 0; j < arr.length; j++) arr[j] = '';
      put(arr, 'KIKC', m.kikc); put(arr, 'NO BENANG', m.noBenang); put(arr, 'WARNA', m.warna); put(arr, 'MESIN', m.mesin);
      put(arr, 'KG', m.kg); put(arr, 'CONE', m.cone); put(arr, 'KETERANGAN', m.ketKikc);
      if (c.supp >= 0) put(arr, 'SUPPLIER', vals[i][c.supp]);
      out.rows.push(arr); out.keys.push(k);
    }
    out.rows.reverse(); out.keys.reverse();
  } catch (e) { out.err = 'RPH gagal dibaca: ' + e.message; }
  return out;
}
// src: 'plan' (hanya sheet Plan, bawaan) | 'both' (sheet Plan + lot RPH yang belum ada di Plan)
function planSourceBuild_(src, iso) {
  const raw = buildList_('plan');
  if (str_(src) !== 'both') return { plan: raw, raw: raw, rph: null };
  const ex = planRphExtra_(raw, iso);
  return { plan: { headers: raw.headers, rows: raw.rows.concat(ex.rows) }, raw: raw, rph: { n: ex.rows.length, keys: ex.keys, dupPlan: ex.dupPlan, sudahCelup: ex.sudahCelup, lama: ex.lama, err: ex.err } };
}

// GET PLAN: membaca sheet "Plan" (importrange) langsung, tanpa cache, dan mengirim isinya untuk dilihat sebelum Save. Tidak menulis apa pun.
function getPlanSource(iso, mode, src) {
  needAdmin_(mode);
  iso = planIsoOk_(iso);
  if (!planEditableIso_(iso)) throw new Error('Tanggal planning tidak boleh sebelum hari ini.');
  const sb = planSourceBuild_(src, iso);
  const built = planSnapshotBuild_(sb.plan, iso);
  const ex = getPlanHari(iso);
  return {
    success: true, date: iso, planN: sb.raw.rows.length, rph: sb.rph ? { n: sb.rph.n, dupPlan: sb.rph.dupPlan, sudahCelup: sb.rph.sudahCelup, lama: sb.rph.lama, err: sb.rph.err } : null, headers: built.headers, rows: built.rows, total: built.rows.length, excluded: built.excluded || 0,
    exists: (ex && ex.rows) ? ex.rows.length : 0, savedAt: (ex && ex.savedAt) || ''
  };
}

// Baseline notifikasi lot baru: daftar KIKC yang sudah terbaca dari sheet "Plan" saat Get Plan / Save (atau Tambahkan) tanggal itu.
// Lot baru = KIKC di sheet Plan yang belum ada di baseline. Tidak membandingkan dengan sheet "Plan Harian".
function planSeenGet_(iso) {
  try {
    const v = PropertiesService.getScriptProperties().getProperty('planSeen');
    const o = v ? JSON.parse(v) : {};
    return Array.isArray(o[iso]) ? o[iso] : null;
  } catch (e) { return null; }
}
function planSeenSet_(iso, keys) {
  try {
    const sp = PropertiesService.getScriptProperties(), v = sp.getProperty('planSeen');
    const o = v ? JSON.parse(v) : {};
    const set = Object.create(null);
    keys.forEach(function (x) { const n = normKikc_(x); if (n) set[n] = 1; });
    o[iso] = Object.keys(set);
    Object.keys(o).sort().slice(0, Math.max(0, Object.keys(o).length - 6)).forEach(function (d) { delete o[d]; });   // simpan 6 tanggal terakhir
    sp.setProperty('planSeen', JSON.stringify(o));
  } catch (e) { /* notifikasi jatuh ke perbandingan lama */ }
}
function planRawKeys_(plan) {
  const iK = plan.headers.indexOf('KIKC');
  return iK < 0 ? [] : plan.rows.map(function (r) { return r[iK]; });
}

// LOT BARU di sheet Plan setelah Get Plan / Save tanggal ini: KIKC di sheet Plan yang belum ada di baseline (planSeenGet_). Tanpa baseline: bandingkan dengan salinan Plan Harian.
function planBaruList_(iso) {
  const ex = getPlanHari(iso);
  if (!ex || ex.error || !ex.rows || !ex.rows.length) {
    // Tanggal ini belum punya Plan: lot baru = KIKC di sheet Plan yang belum ada di Plan terakhir yang pernah disimpan (baseline Save terakhir; tanpa baseline: isi Plan Harian terakhir)
    const pl0 = getList('plan', false);
    if (!pl0 || pl0.error) return { exists: 0, noPlan: true, add: [] };
    const base = Object.create(null);
    let has = false, target = '';
    try {
      const o = JSON.parse(PropertiesService.getScriptProperties().getProperty('planSeen') || '{}'), ds = Object.keys(o).sort();
      if (ds.length) { o[ds[ds.length - 1]].forEach(function (x) { base[x] = 1; }); has = true; target = ds[ds.length - 1]; }
    } catch (eB) { /* tanpa baseline */ }
    if (!has) {
      const dl = (getPlanTanggal().dates || []).filter(function (d) { return d < iso; });
      if (dl.length) { const last = getPlanHari(dl[dl.length - 1]); if (last && last.rows) { last.rows.forEach(function (r) { base[normKikc_(r[0])] = 1; }); has = true; target = dl[dl.length - 1]; } }
    }
    if (!has) return { exists: 0, noPlan: true, add: [] };
    const sd = Object.create(null);
    const add0 = planSnapshotBuild_(pl0, iso).rows.filter(function (r) { const kk = normKikc_(r[0]); if (!kk || base[kk] || sd[kk]) return false; sd[kk] = 1; return true; });
    return { exists: 0, noPlan: true, add: add0, target: target };
  }
  const pl = getList('plan', false);
  if (!pl || pl.error) return { exists: ex.rows.length, add: [] };
  // Lot HILANG: ada di Plan Harian tanggal ini, belum celup (REAL false), bukan PENDING, tetapi sudah tidak ada di sheet Plan
  const lost = [];
  try {
    const rawK = Object.create(null);
    planRawKeys_(pl).forEach(function (x) { rawK[normKikc_(x)] = 1; });
    const ign = planLostIgnoreGet_(iso), sl0 = ex.statusLot || {}, dd = Object.create(null);
    if (Object.keys(rawK).length) ex.rows.forEach(function (r) {
      const kk = normKikc_(r[0]);
      if (!kk || rawK[kk] || dd[kk] || ign[kk] || sl0[kk] === 'PENDING') return;
      if (planIso_(str_(r[9]).trim())) return;   // sudah celup: wajar bila hilang dari sheet Plan
      dd[kk] = 1; lost.push(r);
    });
  } catch (eL) { /* tanpa deteksi lot hilang */ }
  const built = planSnapshotBuild_(pl, iso), have = Object.create(null), seen = Object.create(null);
  ex.rows.forEach(function (r) { have[normKikc_(r[0])] = 1; });
  const sv = planSeenGet_(iso), svm = Object.create(null);
  if (sv) sv.forEach(function (x) { svm[x] = 1; });
  const add = built.rows.filter(function (r) {
    const k = normKikc_(r[0]);
    if (!k || have[k] || seen[k] || (sv && svm[k])) return false;
    seen[k] = 1; return true;
  });
  return { exists: ex.rows.length, add: add, lost: lost };
}
function planBaruCek(iso, mode) {
  needAdmin_(mode);
  iso = planIsoOk_(iso);
  if (!planEditableIso_(iso)) return { success: true, baru: 0, exists: 0, list: [] };
  const r = planBaruList_(iso);
  const lostList = (r.lost || []).slice(0, 30).map(function (x) { return { kikc: x[0], kg: x[6], cone: x[7] }; });
  return { success: true, baru: r.add.length, hilang: (r.lost || []).length, listHilang: lostList, exists: r.exists, noPlan: !!r.noPlan, target: r.target || '', list: r.add.slice(0, 30).map(function (x) { return { kikc: x[0], noBenang: x[1], warna: x[3], kg: x[6], cone: x[7] }; }) };
}
// Lot hilang yang dipilih "Biarkan": tidak diingatkan lagi untuk tanggal Plan itu.
function planLostIgnoreGet_(iso) {
  const out = Object.create(null);
  try {
    const o = JSON.parse(PropertiesService.getScriptProperties().getProperty('planLostIgnore') || '{}');
    (o[iso] || []).forEach(function (x) { out[x] = 1; });
  } catch (e) { /* abaikan */ }
  return out;
}
function planLostIgnoreAdd_(iso, keys) {
  try {
    const sp = PropertiesService.getScriptProperties(), o = JSON.parse(sp.getProperty('planLostIgnore') || '{}');
    const set = Object.create(null);
    (o[iso] || []).concat(keys).forEach(function (x) { set[x] = 1; });
    o[iso] = Object.keys(set);
    const ds = Object.keys(o).sort();
    ds.slice(0, Math.max(0, ds.length - 6)).forEach(function (d) { delete o[d]; });
    sp.setProperty('planLostIgnore', JSON.stringify(o));
  } catch (e) { /* abaikan */ }
}
// Tindakan untuk lot yang hilang dari sheet Plan setelah Plan tanggal itu disimpan: aksi = 'pending' (batal: tidak dihitung, bukan Sisa Order) | 'hapus' (hapus dari Plan Harian tanggal itu) | 'abaikan' (biarkan)
function planHilangTindak(iso, mode, aksi) {
  needAdmin_(mode);
  iso = planIsoOk_(iso);
  aksi = str_(aksi).toLowerCase();
  if (!/^(pending|hapus|abaikan)$/.test(aksi)) throw new Error('Tindakan tidak dikenal.');
  const r = planBaruList_(iso), keys = (r.lost || []).map(function (x) { return normKikc_(x[0]); });
  if (!keys.length) return { success: true, n: 0 };
  if (aksi === 'pending') {
    keys.forEach(function (kk) { setStatusLot(kk, 'PENDING', mode, iso); });
  } else if (aksi === 'hapus') {
    const lock = lock_();
    try {
      const sh = planHarianSheet_(), dmy = iso.split('-').reverse().join('/');
      const last = sh.getLastRow();
      if (last >= 2) {
        const v = sh.getRange(2, 1, last - 1, 2).getDisplayValues(), set = Object.create(null);
        keys.forEach(function (x) { set[x] = 1; });
        for (let i = v.length - 1; i >= 0; i--) { if (str_(v[i][0]).trim() === dmy && set[normKikc_(v[i][1])]) sh.deleteRow(i + 2); }
        SpreadsheetApp.flush();
      }
    } finally { unlock_(lock); }
    try { const sv = planSeenGet_(iso); if (sv) planSeenSet_(iso, sv.filter(function (x) { return keys.indexOf(x) < 0; })); } catch (eS) { /* abaikan */ }
  } else {
    planLostIgnoreAdd_(iso, keys);
  }
  return { success: true, n: keys.length, aksi: aksi };
}
// Hapus SATU lot (KIKC) dari Plan tanggal itu (hanya Admin; hanya hari ini / ke depan). Alokasi dan status Pending lot itu tidak disentuh.
function hapusPlanLot(iso, kikc, mode) {
  needAdmin_(mode);
  iso = planIsoOk_(iso);
  if (!planEditableIso_(iso)) throw new Error('Plan tanggal yang sudah lewat tidak boleh diubah.');
  const k = normKikc_(kikc);
  if (!k) throw new Error('KIKC kosong.');
  let n = 0;
  const lock = lock_();
  try {
    const sh = planHarianSheet_(), dmy = iso.split('-').reverse().join('/');
    const last = sh.getLastRow();
    if (last >= 2) {
      const v = sh.getRange(2, 1, last - 1, 2).getDisplayValues();
      for (let i = v.length - 1; i >= 0; i--) { if (str_(v[i][0]).trim() === dmy && normKikc_(v[i][1]) === k) { sh.deleteRow(i + 2); n++; } }
      SpreadsheetApp.flush();
    }
  } finally { unlock_(lock); }
  try { const sv = planSeenGet_(iso); if (sv && sv.indexOf(k) < 0) planSeenSet_(iso, sv.concat([k])); } catch (eS) { /* abaikan */ }   // tetap dianggap sudah dilihat: tidak muncul lagi sebagai "lot baru"
  try { CacheService.getScriptCache().remove('plan_dates'); } catch (eC) { /* abaikan */ }
  return { success: true, n: n };
}
// Menambahkan lot baru ke salinan Plan tanggal itu. Baris yang sudah ada (alokasi mesin, status Sisa Order / Pending) tidak diubah.
function planTambahBaru(iso, mode) {
  needAdmin_(mode);
  iso = planIsoOk_(iso);
  if (!planEditableIso_(iso)) throw new Error('Tanggal planning tidak boleh sebelum hari ini.');
  const lock = lock_();
  try {
    const r = planBaruList_(iso);
    // Tanggal ini belum punya Plan: lot baru ditambahkan ke Plan terakhir yang sudah dibuat (bukan Create ulang), jadi Plan tanggal itu tidak berubah menjadi Plan hari ini
    const tgt = r.noPlan && r.target ? r.target : iso;
    try { const pl0 = getList('plan', false); if (pl0 && !pl0.error) planSeenSet_(tgt, planRawKeys_(pl0)); } catch (eS) { /* abaikan */ }
    if (!r.add.length) return { success: true, added: 0, date: tgt };
    const sh = planHarianSheet_(), dmy = tgt.split('-').reverse().join('/'), stamp = new Date();
    const data = r.add.map(function (x) { return planRowTyped_(dmy, x, stamp); });
    const r0 = Math.max(sh.getLastRow(), 1) + 1;
    sh.getRange(r0, 1, data.length, PLAN_HARIAN_HEAD.length).setNumberFormats(planFmtRows_(data.length)).setValues(data);
    SpreadsheetApp.flush();
    return { success: true, added: data.length, date: tgt };
  } finally {
    unlock_(lock);
  }
}

// SAVE: membaca ulang sheet "Plan" di server (bukan kiriman browser) lalu menyimpannya ke "Plan Harian" pada tanggal yang dipilih.
// Plan kosong (mis. importrange sedang gagal) TIDAK disimpan, supaya salinan lama tidak terhapus.
function savePlanTanggal(iso, mode, src) {
  needAdmin_(mode);
  iso = planIsoOk_(iso);
  if (!planEditableIso_(iso)) throw new Error('Tanggal planning tidak boleh sebelum hari ini.');
  const sb = planSourceBuild_(src, iso), planSrc = sb.raw;
  const built = planSnapshotBuild_(sb.plan, iso);
  if (!built.rows.length) throw new Error(built.excluded ? 'Semua lot di sheet Plan sudah ada di tab Celup, jadi tidak ada yang bisa diplan. Plan tidak disimpan.' : 'Sheet Plan kosong (mis. IMPORTRANGE belum terisi). Plan tidak disimpan agar salinan lama aman.');
  const r = writePlanHarian_(iso, built.rows);
  planSeenSet_(iso, planRawKeys_(planSrc));   // baseline notifikasi lot baru = isi sheet Plan saat Save (lot RPH tidak ikut)
  if (sb.rph && sb.rph.keys.length) planLostIgnoreAdd_(iso, sb.rph.keys);   // lot dari RPH memang tidak ada di sheet Plan: jangan ditandai "hilang"
  return { success: true, saved: r.saved, date: iso, excluded: built.excluded || 0 };
}

// Daftar tanggal yang punya riwayat, format yyyy-mm-dd, urut naik.
function getPlanTanggal() {
  try {
    const cache = CacheService.getScriptCache(), hit = cache.get('plan_dates');
    if (hit) return { success: true, dates: JSON.parse(hit) };
    const sh = findSheet_(ss_(), SHEET_PLAN_HARIAN);
    const set = {};
    if (sh && sh.getLastRow() >= 2) sh.getRange(2, 1, sh.getLastRow() - 1, 1).getDisplayValues().forEach(function (c) { const d = planIso_(str_(c[0]).trim()); if (d) set[d] = 1; });
    const dates = Object.keys(set).sort();
    try { cache.put('plan_dates', JSON.stringify(dates), 120); } catch (e) { /* abaikan */ }
    return { success: true, dates: dates };
  } catch (e) {
    return { error: e.message };
  }
}

// Plan terakhir dibawa ke hari ini (bila hari ini belum punya Plan baru) SELAMA masih ada lot di Plan itu yang belum terinput di WIP (sheet Jawaban),
// tidak lagi memakai jam. Lot dianggap terinput bila ada baris Jawaban untuk KIKC itu pada/sesudah tanggal Plan. Lot PENDING tidak ditunggu.
// Contoh: Plan Sabtu, Minggu libur, input WIP Senin: Plan Sabtu tetap tampil di Minggu dan Senin sampai semua lotnya terinput.
// Batas pengaman: Plan yang lebih tua dari PLAN_CARRY_MAX_HARI hari tidak dibawa lagi. Tanggal lain (kemarin / besok) tanpa Plan tampil kosong.
const PLAN_CARRY_MAX_HARI = 7;
function planCarryDate_(iso) {   // tanggal Plan yang dibawa ke hari iso (hari ini), atau '' bila tidak ada / sudah semua terinput
  const now = new Date(), tz = planTz_();
  if (iso !== Utilities.formatDate(now, tz, 'yyyy-MM-dd')) return '';
  const dates = (getPlanTanggal().dates || []).filter(function (d) { return d < iso; });
  const prev = dates.length ? dates[dates.length - 1] : '';
  if (!prev) return '';
  if ((new Date(iso + 'T00:00:00Z').getTime() - new Date(prev + 'T00:00:00Z').getTime()) / 86400000 > PLAN_CARRY_MAX_HARI) return '';
  const ck = 'carry_' + prev, hit = listCacheGet_(ck);
  if (hit && hit.t) return hit.open ? prev : '';
  let open = false;
  try {
    const sh = findSheet_(ss_(), SHEET_PLAN_HARIAN), want = prev.split('-').reverse().join('/');
    const lots = {};
    if (sh && sh.getLastRow() >= 2) {
      sh.getRange(2, 1, sh.getLastRow() - 1, 2).getDisplayValues().forEach(function (r) { if (str_(r[0]).trim() === want) { const n = normKikc_(r[1]); if (n) lots[n] = 1; } });
    }
    let stl = {}; try { stl = readStatusLot_(); } catch (eS) { stl = {}; }
    Object.keys(lots).forEach(function (n) { if (stl[n] && stl[n].s === 'PENDING') delete lots[n]; });
    const need = Object.keys(lots);
    if (need.length) {
      const js = getJawabanSheet_(false), done = {};
      if (js && js.getLastRow() >= 2) {
        const n = Math.min(6000, js.getLastRow() - 1), st = js.getLastRow() - n + 1, jtz = js.getParent().getSpreadsheetTimeZone();
        const ts = js.getRange(st, 1, n, 1).getValues(), ks = js.getRange(st, 3, n, 1).getValues();
        for (let i = 0; i < n; i++) {
          const d = ts[i][0];
          if (!(d instanceof Date) || isNaN(d.getTime())) continue;
          if (Utilities.formatDate(d, jtz, 'yyyy-MM-dd') < prev) continue;   // input sebelum tanggal Plan tidak dihitung
          const kk = normKikc_(ks[i][0]); if (kk) done[kk] = 1;
        }
      }
      open = need.some(function (x) { return !done[x]; });
    }
  } catch (e) { open = true; }   // gagal membaca: Plan tetap dibawa (lebih aman daripada menghilang)
  listCachePut_(ck, { t: 1, open: open }, 60);
  return open ? prev : '';
}
function planCarryOpen_(iso) { return !!planCarryDate_(iso); }

// Riwayat Plan satu tanggal (yyyy-mm-dd).
// fb (opsional, true): bila tanggal itu belum punya Plan, kembalikan Plan terakhir sebelum tanggal itu (date = tanggal Plan yang ditampilkan,
// requested = tanggal yang diminta, fallback = true). Plan baru muncul setelah Create > Get Plan > Save dibuat untuk tanggal tersebut.
// sisaFrom: { KIKC: yyyy-mm-dd } tanggal Plan asal tiap lot berlabel "Sisa Order" (Plan paling awal tempat lot itu belum celup).
// Pembungkus cache 90 detik: Rencana / Realisasi / Kritikal / Booking memanggil ini bersamaan dan pembacaannya berat (banyak sheet); "force" melewati cache.
function getPlanHari(iso, fb, force) {
  const ck = 'ph2_' + str_(iso).trim() + '_' + str_(fb);
  if (!force) { try { const c = CacheService.getScriptCache().get(ck); if (c) return JSON.parse(c); } catch (e) { /* tanpa cache */ } }
  const out = getPlanHariRaw_(iso, fb, force);
  if (out && !out.error) { try { const s = JSON.stringify(out); if (s.length < 90000) CacheService.getScriptCache().put(ck, s, 90); } catch (e) { /* abaikan */ } }
  return out;
}
function getPlanHariRaw_(iso, fb, force) {
  try {
    iso = str_(iso).trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) throw new Error('Tanggal tidak valid.');
    const dates = getPlanTanggal().dates || [];
    let shown = iso, fell = false;
    if (fb === 'latest') {   // Rencana / Realisasi / Kritikal: selalu Plan terakhir yang dibuat (Create Plan) sampai ada Create Plan baru, tanpa batas hari dan tanpa melihat lot sudah terinput atau belum
      if (dates.length) { shown = dates[dates.length - 1]; fell = shown !== iso; }
    } else if (fb && dates.indexOf(iso) < 0) {
      const prev = planCarryDate_(iso);   // Plan terakhir yang lotnya belum semua terinput di WIP
      if (prev) { shown = prev; fell = true; }
    }
    const want = shown.split('-').reverse().join('/');
    const out = { success: true, date: shown, requested: iso, fallback: fell, headers: PLAN_HARIAN_HEAD.slice(1, 11), rows: [], savedAt: '', dates: dates, sisaFrom: {}, celupPlan: {}, statusLot: {}, statusAll: {} };
    const stl = readStatusLot_();   // SISA ORDER / PENDING dari tab Plan
    const sh = findSheet_(ss_(), SHEET_PLAN_HARIAN);
    if (!sh || sh.getLastRow() < 2) return out;
    const last = sh.getLastRow();
    const colA = sh.getRange(2, 1, last - 1, 1).getDisplayValues();
    let lo = -1, hi = -1;
    colA.forEach(function (c, i) { if (str_(c[0]).trim() === want) { if (lo < 0) lo = i; hi = i; } });
    if (lo < 0) return out;
    const rng = sh.getRange(2 + lo, 1, hi - lo + 1, PLAN_HARIAN_HEAD.length);
    const block = rng.getDisplayValues(), raw = rng.getValues();
    let carry = null;
    const cm = celupPlanMap_();   // KIKC -> tanggal Plan terbaru yang sudah disusul input data
    const live = livePlanMap_(!!force);   // data terkini sheet Plan / WOD untuk melengkapi isian yang kosong
    const clpd = clpDateMap_();   // KIKC -> tanggal tab Celup (CLP): prioritas utama
    block.forEach(function (r, i) {
      if (str_(r[0]).trim() !== want) return;
      const row = r.slice(1, 11).map(function (x) { return str_(x).trim(); });
      if (/^sisa\s*order$/i.test(row[9])) row[9] = '';   // label Sisa Order selalu dihitung ulang saat dibaca (lihat bawah)
      const kg = raw[i][7], cone = raw[i][8];   // KG angka desimal (koma), CONE angka bulat; sel lama berisi teks dipakai apa adanya
      if (typeof kg === 'number') row[6] = String(Math.round(kg * 100) / 100).replace('.', ',');
      if (typeof cone === 'number') row[7] = String(Math.round(cone));
      fillPlanRow_(row, live);   // isian yang kosong saat Save, bila kini sudah terisi di sheet Plan, ikut terbaca
      const kc = normKikc_(row[0]);
      const cdIso = (kc && clpd[kc]) ? planIso_(clpd[kc]) : '';
      if (kc && clpd[kc] && cdIso && cdIso > shown) row[9] = '';   // celup terealisasi SESUDAH tanggal Plan ini: pada tanggal ini dikosongkan (bukan tanggal celup berikutnya)
      else if (kc && clpd[kc]) row[9] = clpd[kc];   // 1) tanggal tab Celup (CLP) = master data produksi
      else if (kc && cm[kc]) { row[9] = cm[kc]; out.celupPlan[kc] = cm[kc]; }   // 2) tanggal Plan bila lot sudah terinput setelah Plan itu (bukan Sisa Order)
      const sl = kc ? stl[kc] : null;
      if (sl) {
        out.statusAll[kc] = sl.s;   // status centang (kolom virtual SISA ORDER / PENDING di tab Plan)
        if (sl.s === 'PENDING' && shown >= sl.d) { out.statusLot[kc] = 'PENDING'; if (/^sisa\s*order$/i.test(row[9])) row[9] = ''; }   // PENDING (berlaku untuk Plan tanggal ini): lot ditarik, bukan Sisa Order
      }
      if (!row[9] && kc && out.statusLot[kc] !== 'PENDING') {   // riwayat Sisa Order dihitung saat dibaca: lot sudah ada di Plan tanggal sebelumnya dan belum celup
        if (!carry) carry = planCarry_(shown);
        if (carry[kc]) row[9] = 'Sisa Order';
      }
      out.rows.push(row);
      if (!out.savedAt) out.savedAt = str_(r[11]).trim();
      if (/^sisa\s*order$/i.test(row[9])) {   // CELUP = "Sisa Order": cari Plan asalnya
        if (!carry) carry = planCarry_(shown);
        const k = normKikc_(row[0]);
        if (k && !out.sisaFrom[k]) out.sisaFrom[k] = carry[k] || shown;
      }
    });
    // Riwayat: baris CELUP yang masih kosong di tanggal Plan itu sendiri TIDAK diubah jadi Sisa Order; labelnya baru muncul di Plan tanggal berikutnya (tersimpan saat Save / Tambahkan).
    return out;
  } catch (e) {
    return { error: e.message };
  }
}

// Tanggal tab Celup (sheet CLP) per KIKC (baris pertama = terbaru).
function clpDateMap_() {
  const out = Object.create(null);
  try {
    const clp = getList('clp', false);
    if (clp && !clp.error && clp.rows) {
      const ck = clp.headers.indexOf('KIKC'), ct = clp.headers.indexOf('TANGGAL');
      if (ck >= 0 && ct >= 0) clp.rows.forEach(function (r) {
        const k = normKikc_(r[ck]), t = str_(r[ct]).trim();
        if (k && t && !out[k]) out[k] = t;
      });
    }
  } catch (e) { /* tanpa peta CLP: aturan lain berlaku */ }
  return out;
}

// Tanggal Celup menurut Plan. Untuk tiap KIKC: tanggal Plan Harian TERBARU (P) yang sudah disusul input data di sheet Jawaban pada tanggal SETELAH P.
// Contoh: lot ada di Plan 19/10, diinput 20/10 -> CELUP = 19/10. Lot Sisa Order dari Plan 16/10 yang dibuat lagi di Plan 19/10 lalu diinput 20/10 -> CELUP = 19/10 (Plan terbaru).
// Lot yang belum terinput setelah Plan-nya tidak masuk peta ini (tetap memakai isi lama: tanggal tab Celup / "Sisa Order").
function celupPlanMap_() {
  const out = Object.create(null);
  try {
    const ph = findSheet_(ss_(), SHEET_PLAN_HARIAN), jw = getJawabanSheet_(false);
    if (!ph || ph.getLastRow() < 2 || !jw || jw.getLastRow() < 2) return out;
    const tz = planTz_(), n = jw.getLastRow() - 1;
    const ts = jw.getRange(2, 1, n, 1).getValues(), kk = jw.getRange(2, 3, n, 1).getDisplayValues();
    const inp = Object.create(null);   // KIKC -> tanggal input terakhir (yyyy-MM-dd)
    for (let i = 0; i < n; i++) {
      const d = dateKey_(ts[i][0], tz), k = normKikc_(kk[i][0]);
      if (d && k && (!inp[k] || d > inp[k])) inp[k] = d;
    }
    const best = Object.create(null);   // KIKC -> Plan terbaru (yyyy-MM-dd) yang tanggalnya sebelum input terakhir
    ph.getRange(2, 1, ph.getLastRow() - 1, 2).getDisplayValues().forEach(function (c) {
      const d = planIso_(str_(c[0]).trim()), k = normKikc_(c[1]);
      if (d && k && inp[k] && d < inp[k] && (!best[k] || d > best[k])) best[k] = d;
    });
    Object.keys(best).forEach(function (k) { out[k] = best[k].split('-').reverse().join('/'); });
  } catch (e) { /* tanpa peta: tampilan lama berlaku */ }
  return out;
}

// Penyimpanan otomatis harian sudah diganti dengan Create > Get Plan > Save. Pemicu lama (jika pernah dipasang) menghapus dirinya sendiri
// saat jalan berikutnya, atau jalankan hapusPemicuPlanHarian() sekali dari editor Apps Script.
function hapusPemicuPlanHarian() {
  let n = 0;
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'simpanPlanHarianOtomatis') { ScriptApp.deleteTrigger(t); n++; } });
  return n + ' pemicu lama dihapus.';
}
function pasangPemicuPlanHarian() { return 'Tidak dipakai lagi. Plan disimpan lewat tab Plan > Create > Get Plan > Save. ' + hapusPemicuPlanHarian(); }
function simpanPlanHarianOtomatis() { return hapusPemicuPlanHarian(); }

// Jalankan SEKALI dari editor Apps Script: merapikan baris lama di sheet "Plan Harian" (yang tersimpan sebagai teks) menjadi tipe yang benar:
// TANGGAL/CELUP = tanggal, KG = angka desimal, CONE = angka bulat, DISIMPAN = tanggal+jam. Aman dijalankan ulang.
function rapikanPlanHarian() {
  const sh = findSheet_(ss_(), SHEET_PLAN_HARIAN);
  if (!sh || sh.getLastRow() < 2) return 'Sheet Plan Harian kosong.';
  const n = sh.getLastRow() - 1, rng = sh.getRange(2, 1, n, PLAN_HARIAN_HEAD.length);
  const lock = lock_();
  try {
    const out = rng.getDisplayValues().map(function (r) {
      if (!str_(r[1]).trim() && !str_(r[0]).trim()) return r;
      const x = r.map(function (c) { return str_(c).trim(); });
      x[0] = dateCell_(x[0]); x[7] = kgCell_(x[7]); x[8] = coneCell_(x[8]); x[10] = dateCell_(x[10]); x[11] = stampCell_(x[11]);
      return x;
    });
    rng.setNumberFormats(planFmtRows_(n)).setValues(out);
    SpreadsheetApp.flush();
    try { CacheService.getScriptCache().remove('plan_dates'); } catch (e) { /* abaikan */ }
    return n + ' baris dirapikan.';
  } finally {
    unlock_(lock);
  }
}

// Jalankan SEKALI dari editor Apps Script (opsional): menyalin isi kolom Alokasi lama di sheet Plan ke sheet Alokasi.
// Tanpa menjalankan ini pun, penyalinan terjadi otomatis saat tab Plan pertama kali dimuat setelah kode ini dipasang.
function migrasiAlokasiLama() {
  const sp = findSheet_(ss_(), SHEET_PLAN);
  if (!sp) throw new Error('Sheet Plan tidak ditemukan.');
  const pc = planCols_(sp);
  if (pc.alokasi < 0) return 'Kolom Alokasi lama tidak ada di sheet Plan.';
  const last = sp.getLastRow();
  if (last < 2) return 'Sheet Plan kosong.';
  const kc = pc.pick[0] + PLAN_FIRST_COL, ac = pc.alokasi + PLAN_FIRST_COL;
  const kk = sp.getRange(2, kc, last - 1, 1).getDisplayValues(), aa = sp.getRange(2, ac, last - 1, 1).getDisplayValues();
  const saved = readAlokasi_().vals, pairs = [];
  for (let i = 0; i < kk.length; i++) {
    const k = normKikc_(kk[i][0]), v = str_(aa[i][0]).trim();
    if (k && v && !Object.prototype.hasOwnProperty.call(saved, k)) pairs.push([k, v]);
  }
  if (pairs.length) saveAlokasiBatch_(pairs);
  return pairs.length + ' alokasi disalin ke sheet Alokasi.';
}

// ================= 2c. Tanggal Pack (sheet PACK) dan lot Outstanding =================
// Tanggal Pack = kolom A sheet "PACK", dicocokkan dengan KIKC (judul "KIKC" di baris 1 sheet PACK; jika tidak ada: kolom B).
// Lot yang sudah punya Tanggal Pack dianggap FINISH, jadi tidak perlu dilacak lagi di tab Data / Outstanding.
// Peta {KIKC: 'dd/MM/yyyy'} disimpan di CacheService (PACK_TTL). Jika satu KIKC muncul beberapa kali di PACK, tanggal TERBARU yang dipakai.
function dmyToDate_(dmy) {
  const x = parseDmy_(dmy, false);
  return x ? new Date(x.y, x.m - 1, x.d) : '';
}

// Lot yang disebut di keterangan PACK dengan kata "EX" (mis. "EX.ZZN26J096/PKN KHUSUS STRIPAN (PRB)" di baris lot ZZT26J001) = lot asal yang sudah dipack ulang
// sebagai lot lain, jadi dianggap sudah Pack. Hasilnya hanya untuk tab Outstanding (peta .ex), tidak mengubah peta utama (.map) yang dipakai tab Delivery, WIP, dan sinkron kolom P.
function exLots_(ket) {
  const s = str_(ket).toUpperCase(), out = [];
  const re = /(?:^|[^A-Z])EX[\s.:\-]*/g, tk = /^\s*(?:[,\/&+]|DAN)?\s*([A-Z]{2,4}\d{2}[A-Z]\d{2,4})/;
  let m;
  while ((m = re.exec(s)) !== null) {
    let rest = s.slice(re.lastIndex), t;
    while ((t = tk.exec(rest)) !== null) { out.push(t[1]); rest = rest.slice(t[0].length); }
    if (re.lastIndex === m.index) re.lastIndex++;
  }
  return out;
}

const PAK_SS_ID = '13P3mfSqADUmRWdwspO6AKKKgpKGpycWY';   // spreadsheet "pak": cadangan Tanggal Pack bila KIKC tidak ada di PACK (METAPACK)
// Membaca semua sheet spreadsheet "pak": kolom KIKC dicari menurut judul baris 1 (jika tidak ada: kolom B), kolom tanggal menurut judul
// "tanggal / tgl / date" (jika tidak ada: kolom A). Hasil {KIKC: 'dd/MM/yyyy'}, tanggal TERBARU bila ada beberapa.
function pakExtraMap_() {
  const hitP = listCacheGet_('pakmap1'); if (hitP) return hitP;
  const id = PAK_SS_ID || PropertiesService.getScriptProperties().getProperty('PAK_SS_ID') || '';
  if (!id) return {};
  const out = {}, best = {};
  SpreadsheetApp.openById(id).getSheets().forEach(function (sh) {
    const last = sh.getLastRow(); if (last < 2) return;
    const nc = Math.min(sh.getLastColumn(), 30); if (nc < 1) return;
    const head = sh.getRange(1, 1, 1, nc).getDisplayValues()[0].map(function (x) { return str_(x).replace(/\s+/g, ' ').trim().toUpperCase(); });
    let kc = head.indexOf('KIKC') + 1; if (kc < 1) kc = 2;
    let dc = 0; for (let j = 0; j < head.length; j++) { if (/TANGGAL|TGL|DATE/.test(head[j])) { dc = j + 1; break; } }
    if (!dc) dc = 1;
    if (kc > nc || dc > nc) return;
    const kd = sh.getRange(2, kc, last - 1, 1).getDisplayValues(), disp = kd.map(function (r, i) { return []; }), dcd = sh.getRange(2, dc, last - 1, 1).getDisplayValues(), raw = sh.getRange(2, dc, last - 1, 1).getValues();
    for (let z = 0; z < disp.length; z++) { disp[z][kc - 1] = kd[z][0]; disp[z][dc - 1] = dcd[z][0]; }
    const tz = sh.getParent().getSpreadsheetTimeZone();
    for (let i = 0; i < disp.length; i++) {
      const k = normKikc_(disp[i][kc - 1]); if (!k || k === 'KIKC') continue;
      const key = sortKey_(raw[i][0], disp[i][dc - 1], false); if (!key) continue;
      if (best[k] === undefined || key > best[k]) { best[k] = key; out[k] = fmtDmy_(raw[i][0], disp[i][dc - 1], tz, false); }
    }
  });
  listCachePut_('pakmap1', out, 3600);
  return out;
}

// Tgl Pack dari sheet DETIL (spreadsheet METAPACK): satu baris per karung/hasil packing, dengan tanggal import. Lot yang punya baris di DETIL = sudah terpacking dan terkirim
// (boleh sebagian: beberapa tanggal import / beberapa karung). Kolom dicari menurut judul baris 1: KIKC; tanggal = judul berisi "import" (cadangan: tanggal/tgl/date); qty = qty/weight/berat/netto/kg.
// Hasil { KIKC: [tanggal import TERBARU dd/MM/yyyy, jumlah kg, jumlah baris, jumlah tanggal berbeda] }. Cache 10 menit.
function detilPackMap_() {
  const hit = listCacheGet_('detilmap4');
  if (hit && hit.m) return hit.m;
  const id = METAPACK_SS_ID || PropertiesService.getScriptProperties().getProperty('METAPACK_SS_ID') || '';
  if (!id) return {};
  const sh = findSheet_(SpreadsheetApp.openById(id), 'DETIL');
  const m = {};
  if (!sh || sh.getLastRow() < 2) { listCachePut_('detilmap4', { m: m }, 300); return m; }
  const nc = Math.min(sh.getLastColumn(), 60), last = sh.getLastRow(), tz = sh.getParent().getSpreadsheetTimeZone();
  const head = sh.getRange(1, 1, 1, nc).getDisplayValues()[0].map(function (x) { return str_(x).replace(/\s+/g, ' ').trim().toLowerCase(); });
  const find = function (re) { for (let i = 0; i < head.length; i++) { if (re.test(head[i])) return i; } return -1; };
  const ik = find(/^barcode/) >= 0 ? find(/^barcode/) : (find(/^kikc$/) >= 0 ? find(/^kikc$/) : find(/kikc|barcode/));   // kolom E "barcode (WOD/KIKC)" = kunci lot
  if (ik < 0) return m;
  const ipk = find(/^(tgl|tanggal)[ _.]?pack/);   // kolom B "tgl_pack" = tanggal pack utama
  let idt = find(/import/); if (idt < 0) idt = find(/^(tanggal|tgl|date)/); if (idt < 0) idt = find(/tanggal|tgl|date/);   // cadangan: kolom C "tgl_import" bila tgl_pack kosong
  let ic = -1; for (let i = 0; i < head.length; i++) { if (/cone/.test(head[i]) && !/type|desc|jenis/.test(head[i])) { ic = i; break; } }   // jumlah cone terpacking (bila ada kolomnya)
  let iq = find(/^(qty|weight|berat|netto|net\b|kg)/); if (iq < 0) iq = find(/qty|weight|berat|netto|jumlah/);
  const n = last - 1, col = function (c) { return sh.getRange(2, c + 1, n, 1); };
  const kd = col(ik).getDisplayValues(), pd = ipk >= 0 ? col(ipk).getDisplayValues() : null, pr = ipk >= 0 ? col(ipk).getValues() : null, cr = ic >= 0 ? col(ic).getValues() : null, dd = idt >= 0 ? col(idt).getDisplayValues() : null, dr = idt >= 0 ? col(idt).getValues() : null, qr = iq >= 0 ? col(iq).getValues() : null;
  const num = function (v) { if (typeof v === 'number') return v; const t = str_(v).trim(); if (!t) return 0; const x = parseFloat(t.indexOf(',') >= 0 ? t.replace(/\./g, '').replace(',', '.') : t); return isNaN(x) ? 0 : x; };
  const best = {}, ds = {};
  for (let i = 0; i < n; i++) {
    const k = normKikc_(kd[i][0]);
    if (!k || k === 'KIKC') continue;
    let dmy = '', key = 0;
    if (pd) { key = sortKey_(pr[i][0], pd[i][0], false); dmy = key ? fmtDmy_(pr[i][0], pd[i][0], tz, false) : ''; }
    if (!dmy && dd) { key = sortKey_(dr[i][0], dd[i][0], false); dmy = key ? fmtDmy_(dr[i][0], dd[i][0], tz, false) : ''; }
    const e = m[k] || (m[k] = ['', 0, 0, 0, 0]);
    e[2]++;
    if (qr) e[1] += num(qr[i][0]);
    if (cr) e[4] += num(cr[i][0]);
    if (dmy) {
      if (best[k] === undefined || key > best[k]) { best[k] = key; e[0] = dmy; }
      (ds[k] = ds[k] || {})[dmy] = 1;
    } else if (!e[0]) e[0] = '-';   // ada data DETIL tetapi tanggal import kosong: tetap dianggap sudah pack
  }
  Object.keys(m).forEach(function (k) { m[k][1] = Math.round(m[k][1] * 100) / 100; m[k][3] = ds[k] ? Object.keys(ds[k]).length : 0; });
  listCachePut_('detilmap4', { m: m }, 600);
  return m;
}

function getPackMap_(force, cacheOnly) {
  if (!force) {
    const hit = listCacheGet_('packmap');
    if (hit && hit.map && hit.ex && hit.det) return hit;   // cache lama (tanpa .ex / .det) diabaikan
  }
  if (cacheOnly) return null;
  const sh = findSheet_(ss_(), SHEET_PACK);
  if (!sh) { const r0 = { map: {}, ex: {}, det: {}, missing: true, n: 0 }; try { const dm1 = detilPackMap_(); Object.keys(dm1).forEach(function (x) { r0.map[x] = dm1[x][0]; r0.det[x] = dm1[x]; }); r0.n = Object.keys(r0.map).length; if (r0.n) r0.missing = false; } catch (eD1) { r0.detErr = String(eD1 && eD1.message || eD1); } return r0; }
  const last = sh.getLastRow();
  const res = { map: {}, ex: {}, det: {}, missing: false, n: 0 };
  if (last < 2) { try { const dm0 = detilPackMap_(); Object.keys(dm0).forEach(function (x) { res.map[x] = dm0[x][0]; res.det[x] = dm0[x]; }); } catch (eD0) { res.detErr = String(eD0 && eD0.message || eD0); } res.n = Object.keys(res.map).length; listCachePut_('packmap', res, PACK_TTL); return res; }
  const nHead = Math.max(1, Math.min(sh.getMaxColumns(), 30));
  const head = sh.getRange(1, 1, 1, nHead).getDisplayValues()[0].map(function (x) { return str_(x).replace(/\s+/g, ' ').trim().toUpperCase(); });
  let kc = head.indexOf('KIKC') + 1;
  if (kc < 1) kc = PACK_KIKC_DEFAULT;
  let ketc = -1;
  for (let j = 0; j < head.length; j++) { if (/^KET(ERANGAN)?\.?$/.test(head[j])) { ketc = j + 1; break; } }
  if (ketc < 0) { for (let j = 0; j < head.length; j++) { if (/KET|REMARK|CATATAN|NOTE|INFO/.test(head[j])) { ketc = j + 1; break; } } }   // judul lain (mis. KETERANGAN PACK, REMARK)
  const width = Math.max(PACK_DATE_COL, kc, ketc);
  const disp = sh.getRange(2, 1, last - 1, width).getDisplayValues();
  const raw = sh.getRange(2, PACK_DATE_COL, last - 1, 1).getValues();
  const tz = sh.getParent().getSpreadsheetTimeZone(), mdy = !!DATE_TEXT_MDY.pack;
  const best = {}, bestEx = {};
  for (let i = 0; i < disp.length; i++) {
    const k = normKikc_(disp[i][kc - 1]);
    if (!k || k === 'KIKC') continue;
    const key = sortKey_(raw[i][0], disp[i][PACK_DATE_COL - 1], mdy);
    if (!key) continue;   // tanggal kosong / bukan tanggal: belum dianggap Pack
    const dmy = fmtDmy_(raw[i][0], disp[i][PACK_DATE_COL - 1], tz, mdy);
    if (best[k] === undefined || key > best[k]) { best[k] = key; res.map[k] = dmy; }
    if (ketc > 0 || width > 0) {
      exLots_(ketc > 0 ? disp[i][ketc - 1] : disp[i].join(' ')).forEach(function (x) {
        x = normKikc_(x);
        if (x === k) return;
        if (bestEx[x] === undefined || key > bestEx[x]) { bestEx[x] = key; res.ex[x] = dmy; }
      });
    }
  }
  // Sumber utama Tgl Pack = sheet DETIL (METAPACK): tanggal import terbaru; lot yang punya data DETIL dianggap sudah pack (boleh sebagian)
  try {
    const dm = detilPackMap_();
    Object.keys(dm).forEach(function (x) { res.map[x] = dm[x][0]; res.det[x] = dm[x]; });
  } catch (eD) { res.detErr = String(eD && eD.message || eD); }
  // Cadangan: KIKC yang belum ada di PACK (METAPACK) dicari di spreadsheet "pak" (PAK_SS_ID); yang sudah ada di PACK tidak diubah
  try {
    const pk = pakExtraMap_();
    Object.keys(pk).forEach(function (x) { if (!res.map[x]) res.map[x] = pk[x]; });
  } catch (eK) { res.pakErr = String(eK && eK.message || eK); }
  res.n = Object.keys(res.map).length;
  listCachePut_('packmap', res, PACK_TTL);
  return res;
}

function isoShift_(iso, d) {
  const p = iso.split('-');
  return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + d)).toISOString().slice(0, 10);
}
const POSISI_URUT = ['CELUP', 'HDX', 'RF', 'WIP', 'KELOS', 'PACK'];

// Kontrol lot outstanding: lot yang pernah terdata dalam TERLEWAT_HARI hari sebelum tanggal iso, tetapi TIDAK terdata pada tanggal iso,
// kecuali lot yang sudah punya Tanggal Pack pada/ sebelum iso (KIKC ada di sheet PACK dengan tanggal terisi, atau kolom P di sheet Jawaban terisi).
// Sheet PACK hanya dipakai untuk kontrol ini; lot Pack tetap bisa diinput seperti biasa.
const TERLEWAT_HARI = 14;   // jendela pemeriksaan ke belakang (hari)
function getTerlewat(iso, force, mode) {
  try {
    if (str_(mode) !== MODE_ADMIN && str_(mode) !== 'miss') return { error: 'Daftar Outstanding hanya untuk mode Admin atau link yang membagikan tab Outstanding.' };   // 'miss' = Viewer terbatas yang diberi tab Outstanding
    iso = planIsoOk_(iso);
    const from = isoShift_(iso, -TERLEWAT_HARI);
    const out = { success: true, date: iso, from: from, days: TERLEWAT_HARI, rows: [], warn: '', counts: { prev: 0, today: 0, packed: 0, missing: 0 } };
    const sheet = getJawabanSheet_(false);
    if (!sheet || sheet.getLastRow() < 2) return out;
    const pack = getPackMap_(!!force);
    if (pack.missing) out.warn = 'Sheet "' + SHEET_PACK + '" tidak ditemukan, jadi hanya kolom Tanggal Pack di sheet Jawaban yang dipakai.';   // lot yang disebut "EX.<KIKC>" di keterangan PACK juga dianggap sudah Pack
    const tz = sheet.getParent().getSpreadsheetTimeZone();
    const last = sheet.getLastRow();
    const tsCol = sheet.getRange(2, 1, last - 1, 1).getValues();
    const keys = tsCol.map(function (r) { return dateKey_(r[0], tz); });
    let lo = -1, hi = -1;
    for (let i = 0; i < keys.length; i++) {
      if (keys[i] && keys[i] >= from && keys[i] <= iso) { if (lo < 0) lo = i; hi = i; }
    }
    if (lo < 0) return out;
    const nCols = Math.min(TOTAL_COLS, sheet.getMaxColumns());
    const block = sheet.getRange(2 + lo, 1, hi - lo + 1, nCols).getDisplayValues();
    const prev = {}, today = {};
    for (let i = lo; i <= hi; i++) {
      const key = keys[i];
      if (!key || key < from || key > iso) continue;   // baris di antara yang tanggalnya di luar jendela
      const r = padRow_(block[i - lo], TOTAL_COLS), k = normKikc_(r[2]);
      if (!k || !str_(r[1]).trim()) continue;
      if (key === iso) today[k] = 1;
      else if (!prev[k] || key >= prev[k].key) prev[k] = { r: r, key: key, ts: fmtTs_(tsCol[i][0], r[0], tz) };   // input terakhir sebelum iso
    }
    const refs = refMaps_();
    const dayMs = 86400000, isoMs = Date.parse(iso + 'T00:00:00Z');
    let supO = null;
    const list = [];
    Object.keys(prev).forEach(function (k) {
      out.counts.prev++;
      if (today[k]) { out.counts.today++; return; }
      const r = prev[k].r, stored = fmtDmy_(r[COL_PACK - 1], r[COL_PACK - 1], tz, false);
      const pd = pack.map[k] || (pack.ex && pack.ex[k]) || stored, pdIso = pd ? planIso_(pd) : '';
      if (pd && (!pdIso || pdIso <= iso)) { out.counts.packed++; return; }   // sudah Pack pada/ sebelum tanggal ini = Finish
      const cl = refs.clp[k] || {}, pl = refs.plan[k] || {};
      if (!supO) { try { supO = supplierMap_(); } catch (eS) { supO = {}; } }
      const pick = function (f, own) { return cl[f] || pl[f] || own; };
      list.push({
        kikc: str_(r[2]).trim(), supplier: supO[k] || pl.supplier || '', noBenang: pick('noBenang', r[3]), warna: pick('warna', r[4]), mesin: pick('mesin', r[5]),
        kg: pick('kg', r[6]), cone: pick('cone', r[7]), shift: pick('shift', r[8]), grup: pick('grup', r[9]),
        posisi: stripNum_(r[10]), qc: stripNum_(r[11]), keterangan: str_(r[13]).trim(), waktu: prev[k].ts,
        tglCelup: cl.tanggal || '', hari: Math.round((isoMs - Date.parse(prev[k].key + 'T00:00:00Z')) / dayMs), terakhir: prev[k].key.split('-').reverse().join('/')
      });
    });
    const rank = function (p) { const x = POSISI_URUT.indexOf(p); return x < 0 ? 99 : x; };
    list.sort(function (a, b) { return (b.hari - a.hari) || (rank(a.posisi) - rank(b.posisi)) || a.kikc.localeCompare(b.kikc); });
    out.rows = list;
    out.counts.missing = list.length;
    return out;
  } catch (e) {
    return { error: e.message };
  }
}

// Lot LEWAT BATAS: terakhir terdata lebih dari TERLEWAT_HARI hari sebelum tanggal iso (sudah keluar dari tab Outstanding), TIDAK pernah terdata lagi sesudahnya,
// dan belum punya Tanggal Pack (sheet PACK / kolom P Jawaban / EX.<KIKC>). Penelusuran sampai LEWAT_MAKS_HARI hari ke belakang agar data lama tidak memenuhi daftar.
const LEWAT_MAKS_HARI = 180;
function getTerlewatLewat(iso, force, mode) {
  try {
    if (str_(mode) !== MODE_ADMIN && str_(mode) !== 'miss') return { error: 'Daftar ini hanya untuk mode Admin atau link yang membagikan tab Outstanding.' };
    iso = planIsoOk_(iso);
    const from = isoShift_(iso, -TERLEWAT_HARI), minKey = isoShift_(iso, -LEWAT_MAKS_HARI);
    const out = { success: true, date: iso, batas: TERLEWAT_HARI, maks: LEWAT_MAKS_HARI, rows: [], warn: '', counts: { lots: 0, packed: 0, lewat: 0 } };
    const sheet = getJawabanSheet_(false);
    if (!sheet || sheet.getLastRow() < 2) return out;
    const pack = getPackMap_(!!force);
    if (pack.missing) out.warn = 'Sheet "' + SHEET_PACK + '" tidak ditemukan, jadi hanya kolom Tanggal Pack di sheet Jawaban yang dipakai.';
    const tz = sheet.getParent().getSpreadsheetTimeZone(), last = sheet.getLastRow(), n = last - 1;
    const tsCol = sheet.getRange(2, 1, n, 1).getValues(), kkCol = sheet.getRange(2, 3, n, 1).getDisplayValues();
    const latest = {};   // KIKC -> { i: indeks baris terakhir, key: tanggal terakhir (yyyy-MM-dd) } sampai tanggal iso
    for (let i = 0; i < n; i++) {
      const key = dateKey_(tsCol[i][0], tz), k = normKikc_(kkCol[i][0]);
      if (!key || !k || key > iso) continue;
      if (!latest[k] || key >= latest[k].key) latest[k] = { i: i, key: key };
    }
    const cand = [];
    Object.keys(latest).forEach(function (k) {
      const L = latest[k];
      if (L.key >= from || L.key < minKey) return;   // masih di jendela Outstanding, atau terlalu lama
      out.counts.lots++;
      const pd = pack.map[k] || (pack.ex && pack.ex[k]) || '', pdIso = pd ? planIso_(pd) : '';
      if (pd && (!pdIso || pdIso <= iso)) { out.counts.packed++; return; }
      cand.push(k);
    });
    if (!cand.length) return out;
    let lo = n, hi = -1;
    cand.forEach(function (k) { const i = latest[k].i; if (i < lo) lo = i; if (i > hi) hi = i; });
    const nCols = Math.min(TOTAL_COLS, sheet.getMaxColumns());
    const block = sheet.getRange(2 + lo, 1, hi - lo + 1, nCols).getDisplayValues();
    const refs = refMaps_(), isoMs = Date.parse(iso + 'T00:00:00Z');
    let supO = null;
    const list = [];
    cand.forEach(function (k) {
      const L = latest[k], r = padRow_(block[L.i - lo], TOTAL_COLS);
      if (!str_(r[1]).trim()) return;
      const cl = refs.clp[k] || {}, pl = refs.plan[k] || {};
      if (!supO) { try { supO = supplierMap_(); } catch (eS) { supO = {}; } }
      const pick = function (f, own) { return cl[f] || pl[f] || own; };
      list.push({
        kikc: str_(r[2]).trim(), supplier: supO[k] || pl.supplier || '', noBenang: pick('noBenang', r[3]), warna: pick('warna', r[4]), mesin: pick('mesin', r[5]),
        kg: pick('kg', r[6]), cone: pick('cone', r[7]), shift: pick('shift', r[8]), grup: pick('grup', r[9]),
        posisi: stripNum_(r[10]), qc: stripNum_(r[11]), keterangan: str_(r[13]).trim(), waktu: fmtTs_(tsCol[L.i][0], r[0], tz),
        tglCelup: cl.tanggal || '', hari: Math.round((isoMs - Date.parse(L.key + 'T00:00:00Z')) / 86400000), terakhir: L.key.split('-').reverse().join('/')
      });
    });
    const rank = function (p) { const x = POSISI_URUT.indexOf(p); return x < 0 ? 99 : x; };
    list.sort(function (a, b) { return (a.hari - b.hari) || (rank(a.posisi) - rank(b.posisi)) || a.kikc.localeCompare(b.kikc); });   // yang baru saja lewat batas di atas
    out.rows = list; out.counts.lewat = list.length;
    return out;
  } catch (e) {
    return { error: e.message };
  }
}

// Mengisi kolom P (Tanggal Pack) di sheet Jawaban dari sheet PACK. Hanya MENGISI / MEMPERBARUI bila PACK punya tanggal; isi lama tidak pernah dihapus.
// Jika kolom P berisi rumus sheet, tidak ditulis (rumus dibiarkan).
function syncTanggalPack(mode) {
  needAdmin_(mode);
  return syncPack_();
}
function syncPack_() {
  const lock = lock_();
  try {
    const sheet = getJawabanSheet_(false);
    if (!sheet || sheet.getLastRow() < 2) return { filled: 0, updated: 0, total: 0, formula: false };
    ensureColumns_(sheet);
    const pack = getPackMap_(true);
    if (pack.missing) throw new Error('Sheet "' + SHEET_PACK + '" tidak ditemukan di spreadsheet.');
    const n = sheet.getLastRow() - 1;
    const rng = sheet.getRange(2, COL_PACK, n, 1);
    if (rng.getFormulas().some(function (r) { return r[0]; })) return { filled: 0, updated: 0, total: n, formula: true };
    const kk = sheet.getRange(2, 3, n, 1).getDisplayValues();
    const raw = rng.getValues(), disp = rng.getDisplayValues();
    const tz = sheet.getParent().getSpreadsheetTimeZone();
    let filled = 0, updated = 0;
    const out = raw.map(function (c, i) {
      const k = normKikc_(kk[i][0]), want = k ? pack.map[k] : '';
      if (!want) return [c[0]];
      const cur = fmtDmy_(c[0], disp[i][0], tz, false);
      if (cur === want) return [c[0]];
      if (cur) updated++; else filled++;
      return [dmyToDate_(want)];
    });
    if (filled || updated) {
      rng.setNumberFormat('dd/MM/yyyy');
      rng.setValues(out);
      SpreadsheetApp.flush();
    }
    return { filled: filled, updated: updated, total: n, formula: false };
  } finally {
    unlock_(lock);
  }
}

// Opsional, jalankan SEKALI dari editor Apps Script: pemicu otomatis tiap jam untuk menyinkronkan kolom P (Tanggal Pack).
function pasangPemicuTanggalPack() {
  hapusPemicuTanggalPack();
  ScriptApp.newTrigger('sinkronTanggalPackOtomatis').timeBased().everyHours(1).create();
  return 'Pemicu sinkron Tanggal Pack dipasang (tiap 1 jam).';
}
function hapusPemicuTanggalPack() {
  let n = 0;
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'sinkronTanggalPackOtomatis') { ScriptApp.deleteTrigger(t); n++; } });
  return n + ' pemicu dihapus.';
}
function sinkronTanggalPackOtomatis() { return syncPack_(); }
// Uji dari editor: melihat hasil baca sheet PACK tanpa menulis apa pun.
function tesPack() {
  const r = getPackMap_(true);
  Logger.log(r.missing ? 'Sheet PACK tidak ditemukan.' : 'KIKC dengan Tanggal Pack: ' + r.n);
  Logger.log('Contoh: ' + JSON.stringify(Object.keys(r.map).slice(0, 5).map(function (k) { return [k, r.map[k]]; })));
}

// ================= 2d. Page 2: tab Pack (sheet PACK) dan RPH (sheet RPH) =================
// Isi sheet ditampilkan apa adanya menurut judul kolom baris 1 (maks. 40 kolom). Kolom tanggal (judul berisi TANGGAL/TGL/DATE, atau kolom A bila isinya tanggal)
// diformat DD/MM/YYYY dan dipakai mengurutkan dari terbaru; tanpa kolom tanggal, baris paling bawah di sheet tampil paling atas.
const METAPACK_SS_ID = '1_C1qJMj-wi_9S1-E0stXIk_H-nVfIyDoCCVhmGcxLo0';   // ISI dengan ID spreadsheet METAPACK (bagian antara /d/ dan /edit pada link), atau set Script Property METAPACK_SS_ID
const SHEET_LIST2 = { pack: SHEET_PACK, rph: SHEET_RPH, soft: 'SOFT', packdetil: 'METAPACK:DETIL' };   // 'SOFT' = SHEET_SOFT (ditulis langsung: const itu dideklarasikan di bagian bawah file)
function listSheet_(name) {
  if (name === SHEET_RPH) return rphSheet_(name);
  if (name === 'METAPACK:DETIL') {
    const id = METAPACK_SS_ID || PropertiesService.getScriptProperties().getProperty('METAPACK_SS_ID') || '';
    if (!id) throw new Error('ID spreadsheet METAPACK belum diisi. Isi METAPACK_SS_ID di Kode.gs.');
    return findSheet_(SpreadsheetApp.openById(id), 'DETIL');
  }
  return findSheet_(ss_(), name);
}
function buildSheetList_(name) {
  const sh = listSheet_(name);
  if (!sh) throw new Error(name === 'SOFT' ? 'Sheet "SOFT" belum ada. Isi dulu lewat Home > Input > SOFT.' : 'Tab "' + name + '" tidak ditemukan di spreadsheet.');
  const lastR = sh.getLastRow(), lastC = Math.min(sh.getLastColumn(), 40);
  if (lastR < 1 || lastC < 1) return { success: true, headers: [], rows: [], total: 0, name: name };
  const head = sh.getRange(1, 1, 1, lastC).getDisplayValues()[0].map(function (x, i) { const t = str_(x).replace(/\s+/g, ' ').trim(); return t || ('KOLOM ' + (i + 1)); });
  if (lastR < 2) return { success: true, headers: head, rows: [], total: 0, name: name };
  const rng = sh.getRange(2, 1, lastR - 1, lastC), disp = rng.getDisplayValues(), raw = rng.getValues();
  const tz = sh.getParent().getSpreadsheetTimeZone(), mdy = !!DATE_TEXT_MDY[name.toLowerCase()];
  let dc = -1;
  for (let j = 0; j < head.length; j++) { if (/tanggal|tgl|date/i.test(head[j])) { dc = j; break; } }
  if (dc < 0) {   // kolom A dianggap tanggal bila sebagian besar isinya tanggal asli
    let n = 0, d = 0;
    for (let i = 0; i < raw.length && n < 60; i++) { if (str_(disp[i][0]).trim()) { n++; if (Object.prototype.toString.call(raw[i][0]) === '[object Date]') d++; } }
    if (n && d / n >= 0.5) dc = 0;
  }
  const items = [];
  for (let i = 0; i < disp.length; i++) {
    const row = disp[i].map(function (v, j) {
      const x = raw[i][j];
      if (Object.prototype.toString.call(x) === '[object Date]' && !isNaN(x.getTime())) {
        const hm = Utilities.formatDate(x, tz, 'HH:mm');
        return Utilities.formatDate(x, tz, 'dd/MM/yyyy') + (hm !== '00:00' ? ' ' + hm : '');
      }
      return str_(v).trim();
    });
    if (!row.some(function (c) { return c; })) continue;
    let key = 0;
    if (dc >= 0) { key = sortKey_(raw[i][dc], disp[i][dc], mdy); if (Object.prototype.toString.call(raw[i][dc]) !== '[object Date]') row[dc] = fmtDmy_(raw[i][dc], disp[i][dc], tz, mdy); }
    items.push({ row: row, key: key, i: i });
  }
  items.sort(function (a, b) { return (b.key - a.key) || (b.i - a.i); });
  const outRows = items.map(function (x) { return x.row; });
  // Kolom virtual SUPPLIER (dari WOD menurut KIKC) di sheet PACK, setelah kolom benang (atau setelah KIKC)
  if (name === SHEET_PACK) {
    try {
      const iK = head.findIndex(function (h) { return /^KIKC$/i.test(h); });
      let iB = head.findIndex(function (h) { return /benang/i.test(h); });
      if (iK >= 0) {
        if (iB < 0) iB = iK;
        const sm = supplierMap_();
        head.splice(iB + 1, 0, 'SUPPLIER');
        outRows.forEach(function (r) { r.splice(iB + 1, 0, sm[normKikc_(r[iK])] || ''); });
        if (dc > iB) dc++;
      }
    } catch (eS) { /* tanpa supplier */ }
  }
  return { success: true, headers: head, rows: outRows, total: items.length, name: name, dc: dc };
}
// from/to (yyyy-MM-dd) = periode menurut kolom tanggal (dikosongkan = semua). query tidak kosong = cari di SEMUA tanggal (periode diabaikan), maks. 2000 hasil.
function getSheetList(which, force, from, to, query) {
  try {
    which = str_(which).toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(SHEET_LIST2, which)) throw new Error('Daftar tidak dikenal: ' + which);
    const ck = 'shl_' + which;
    let full = force ? null : listCacheGet_(ck);
    if (!full) { full = buildSheetList_(SHEET_LIST2[which]); listCachePut_(ck, full); }
    const dc = (full.dc === undefined || full.dc === null) ? -1 : full.dc, qn = normQ_(query).trim();
    const f = str_(from).trim(), t = str_(to).trim();
    let rows = full.rows || [], truncated = false;
    if (qn) {
      rows = rows.filter(function (r) { return normQ_(r.join(' ')).indexOf(qn) >= 0; });
      if (rows.length > 2000) { rows = rows.slice(0, 2000); truncated = true; }
    } else if (dc >= 0 && (f || t)) {
      rows = rows.filter(function (r) {
        const iso = planIso_(str_(r[dc]).slice(0, 10));
        return iso && (!f || iso >= f) && (!t || iso <= t);
      });
    }
    return { success: true, headers: full.headers, rows: rows, total: rows.length, all: full.total, dateCol: dc, name: full.name, truncated: truncated, from: f, to: t };
  } catch (e) {
    return { error: e.message };
  }
}

// ================= 2e. Page 2: tab Delivery (lama proses Celup -> Pack) =================
// Lama proses = Tanggal Pack (sheet PACK, kolom A) dikurangi Tanggal Celup (tab Celup / sheet CLP), dalam hari kalender (celup dan pack di hari yang sama = 0 hari).
//   Lama <= DELIVERY_BATAS_HARI                              -> TEPAT WAKTU
//   Lama > DELIVERY_BATAS_HARI dan <= DELIVERY_TELAT_HARI    -> TOLERANSI (lewat batas, belum dianggap telat)
//   Lama > DELIVERY_TELAT_HARI (lebih dari seminggu)         -> TERLAMBAT
// Lot yang dihitung = lot yang Tanggal Pack-nya jatuh di dalam periode. Jika satu KIKC celup lebih dari sekali, tanggal celup PERTAMA dipakai (awal proses);
// jika satu KIKC dipack beberapa kali, Tanggal Pack TERAKHIR yang dipakai (sama seperti peta PACK di tab WIP). Lot tanpa tanggal celup, atau pack lebih awal dari celup,
// diberi status "cek" dan tidak ikut dihitung persentase. Persentase dan ringkasan dihitung di halaman (mengikuti pencarian), server hanya mengirim barisnya.
const DELIVERY_BATAS_HARI = 5;
const DELIVERY_TELAT_HARI = 7;
const DELIVERY_MAX = 5000;
function kgNum_(v) {
  let s = str_(v).trim().replace(/[^\d.,\-]/g, '');
  if (!s) return 0;
  const c = s.lastIndexOf(','), d = s.lastIndexOf('.');
  if (c >= 0 && d >= 0) s = c > d ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
  else if (c >= 0) s = s.replace(/\./g, '').replace(/,(?=.*,)/g, '').replace(',', '.');
  else if (d >= 0 && /^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  const n = parseFloat(s);
  return isNaN(n) ? 0 : n;
}
function daysBetweenIso_(a, b) {
  const pa = a.split('-'), pb = b.split('-');
  return Math.round((Date.UTC(+pb[0], +pb[1] - 1, +pb[2]) - Date.UTC(+pa[0], +pa[1] - 1, +pa[2])) / 86400000);
}
function getDelivery(from, to, force) {
  try {
    const clp = getList('clp', !!force);
    if (!clp || clp.error) throw new Error((clp && clp.error) || 'Tab Celup tidak bisa dibaca.');
    const pack = getPackMap_(!!force);
    if (pack.missing) throw new Error('Sheet "' + SHEET_PACK + '" tidak ditemukan di spreadsheet.');
    let supM = {}; try { supM = supplierMap_(); } catch (eSu) { supM = {}; }
    const h = clp.headers, ix = function (n) { return h.indexOf(n); };
    const iK = ix('KIKC'), iT = ix('TANGGAL'), iB = ix('NO BENANG'), iW = ix('WARNA'), iM = ix('MESIN'), iG = ix('KG');
    if (iK < 0 || iT < 0) throw new Error('Kolom KIKC / TANGGAL tidak ditemukan di tab Celup.');
    const isoRe = /^\d{4}-\d{2}-\d{2}$/;
    const first = Object.create(null);   // KIKC -> data celup paling awal
    (clp.rows || []).forEach(function (r) {
      const k = normKikc_(r[iK]), dmy = str_(r[iT]).trim(), iso = planIso_(dmy);
      if (!k || !isoRe.test(iso)) return;
      const cur = first[k];
      if (!cur || iso < cur.iso) first[k] = { iso: iso, dmy: dmy, noBenang: str_(r[iB]).trim(), warna: str_(r[iW]).trim(), mesin: str_(r[iM]).trim(), kg: 0 };
      if (first[k].iso === iso) first[k].kg += kgNum_(r[iG]);   // beberapa baris celup pada hari yang sama dijumlahkan
    });
    const f = str_(from).trim(), t = str_(to).trim();
    const out = [];
    Object.keys(pack.map || {}).forEach(function (k) {
      const pdmy = pack.map[k], piso = planIso_(pdmy);
      if (!isoRe.test(piso)) return;
      if ((f && piso < f) || (t && piso > t)) return;
      const c = first[k];
      let hari = null, status = 'cek';
      if (c) {
        hari = daysBetweenIso_(c.iso, piso);
        if (hari >= 0) status = hari <= DELIVERY_BATAS_HARI ? 'tepat' : (hari <= DELIVERY_TELAT_HARI ? 'toleransi' : 'telat');
      }
      out.push({ kikc: k, supplier: supM[k] || '', noBenang: c ? c.noBenang : '', warna: c ? c.warna : '', mesin: c ? c.mesin : '', kg: c ? Math.round(c.kg * 100) / 100 : 0,
        celup: c ? c.dmy : '', pack: pdmy, packIso: piso, hari: hari, status: status });
    });
    out.sort(function (a, b) { return a.packIso < b.packIso ? 1 : (a.packIso > b.packIso ? -1 : (a.kikc < b.kikc ? -1 : 1)); });
    const truncated = out.length > DELIVERY_MAX;
    return { success: true, rows: truncated ? out.slice(0, DELIVERY_MAX) : out, total: out.length, truncated: truncated,
      batas: DELIVERY_BATAS_HARI, telat: DELIVERY_TELAT_HARI, from: f, to: t };
  } catch (e) {
    return { error: e.message };
  }
}

// ================= 2f. Input SOFT (stok WIP cone per benang di mesin SSM, FADIS, TAIHE) =================
// Referensi: sheet "SUP" (kolom A = daftar Benang, kolom B = daftar Supplier; DUA DAFTAR TERPISAH, bukan pasangan per baris; baris 1 = judul). Tujuan simpan: sheet "SOFT" (dibuat otomatis bila belum ada), SATU BARIS per baris isian:
//   A Timestamp | B ID UNIK | C TANGGAL | D BENANG | E SUPPLIER | F KETERANGAN | G BERAT (KG/CONE) | H SSM | I FADIS | J TAIHE | K SUM CONE | L SUM KG
// Timestamp sama untuk semua baris dalam satu pengiriman; ID UNIK berbeda per baris. SUM CONE = SSM + FADIS + TAIHE; SUM KG = SUM CONE x BERAT (dihitung ulang di server).
const SHEET_SUP = 'SUP';
const SHEET_SOFT = 'SOFT';
const SOFT_HEADERS = ['Timestamp', 'ID UNIK', 'TANGGAL', 'BENANG', 'SUPPLIER', 'KETERANGAN', 'BERAT (KG/CONE)', 'SSM', 'FADIS', 'TAIHE', '∑ CONE', '∑ KG'];
const SUP_TTL = 60;
function getSoftRef(force) {
  try {
    if (!force) { const hit = listCacheGet_('sup2'); if (hit && hit.benang) return hit; }
    const sh = findSheet_(ss_(), SHEET_SUP);
    if (!sh) throw new Error('Tab "' + SHEET_SUP + '" tidak ditemukan di spreadsheet.');
    const last = sh.getLastRow();
    const benang = [], suppliers = [], seenB = Object.create(null), seenS = Object.create(null);
    // Kolom A (Benang) dan kolom B (Supplier) adalah DUA DAFTAR TERPISAH (bukan pasangan per baris): semua supplier bisa dipakai untuk semua benang.
    if (last >= 2) {
      const v = sh.getRange(2, 1, last - 1, 2).getDisplayValues();
      for (let i = 0; i < v.length; i++) {
        const b = str_(v[i][0]).replace(/\s+/g, ' ').trim(), sp = str_(v[i][1]).replace(/\s+/g, ' ').trim();
        if (b && b.toUpperCase() !== 'BENANG' && !seenB[b.toLowerCase()]) { seenB[b.toLowerCase()] = true; benang.push(b); }
        if (sp && sp.toUpperCase() !== 'SUPPLIER' && !seenS[sp.toLowerCase()]) { seenS[sp.toLowerCase()] = true; suppliers.push(sp); }
      }
    }
    const cmp = function (x, y) { return x.localeCompare(y, 'id', { numeric: true, sensitivity: 'base' }); };
    benang.sort(cmp); suppliers.sort(cmp);
    const res = { success: true, benang: benang, suppliers: suppliers };
    listCachePut_('sup2', res, SUP_TTL);
    return res;
  } catch (e) {
    return { error: e.message };
  }
}
// Tambah satu nilai ke kolom daftar di sheet SUP (kolom 1 = Benang, kolom 2 = Supplier): ditulis tepat di bawah isi terakhir KOLOM ITU. Mengembalikan false bila sudah ada.
function supAppend_(sh, col, val) {
  const max = sh.getMaxRows();
  const v = sh.getRange(1, col, max, 1).getValues(), low = val.toLowerCase();
  let last = 1;
  for (let i = 0; i < v.length; i++) {
    const t = str_(v[i][0]).replace(/\s+/g, ' ').trim();
    if (!t) continue;
    last = i + 1;
    if (t.toLowerCase() === low) return false;
  }
  if (last + 1 > max) sh.insertRowsAfter(max, 1);
  const c = sh.getRange(last + 1, col);
  c.setNumberFormat('@');   // teks biasa: nama yang diawali = atau + tidak dibaca sebagai rumus
  c.setValue(val);
  return true;
}
function supName_(t, label, no) {
  if (!t) throw new Error(no + label + ' kosong.');
  if (t.length > 60) throw new Error(no + label + ' terlalu panjang (maksimal 60 huruf).');
  if (/[\u0000-\u001f]/.test(t)) throw new Error(no + label + ' mengandung karakter yang tidak diperbolehkan.');
  return t;
}
function softNum_(v, label, int) {
  const t = str_(v).trim().replace(',', '.');
  if (!t) return 0;
  const n = Number(t);
  if (!isFinite(n) || n < 0) throw new Error(label + ' harus berupa angka 0 atau lebih.');
  if (int && Math.floor(n) !== n) throw new Error(label + ' harus bilangan bulat.');
  return n;
}
function saveSoft(p) {
  p = p || {};
  needSoft_(p.mode);
  const tg = str_(p.tanggal).trim(), m = tg.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) throw new Error('Tanggal tidak valid.');
  const tanggal = new Date(+m[1], +m[2] - 1, +m[3]);
  const inRows = Array.isArray(p.rows) ? p.rows : [];
  if (!inRows.length) throw new Error('Belum ada baris yang diisi.');
  if (inRows.length > 200) throw new Error('Terlalu banyak baris sekaligus (maksimal 200).');
  const ref = getSoftRef(false);
  if (ref.error) throw new Error(ref.error);
  const knownB = Object.create(null), knownS = Object.create(null);
  ref.benang.forEach(function (x) { knownB[x.toLowerCase()] = x; });
  ref.suppliers.forEach(function (x) { knownS[x.toLowerCase()] = x; });
  const addB = [], addS = [];   // benang / supplier baru yang akan ditambahkan ke sheet SUP
  const cid = str_(p.cid).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);
  const out = [];
  inRows.forEach(function (r, i) {
    const no = 'Baris ' + (i + 1) + ': ';
    const b = str_(r.benang).replace(/\s+/g, ' ').trim();
    let canon = knownB[b.toLowerCase()];
    if (!canon) {
      if (r.baruBenang !== true) throw new Error(no + 'Benang "' + b + '" tidak ada di sheet ' + SHEET_SUP + '. Pilih dari daftar atau tambahkan sebagai benang baru.');
      canon = supName_(b, 'Benang', no); knownB[canon.toLowerCase()] = canon; addB.push(canon);
    }
    const sp = str_(r.supplier).replace(/\s+/g, ' ').trim();
    let spc = '';
    if (sp) {
      spc = knownS[sp.toLowerCase()];
      if (!spc) {
        if (r.baruSupplier !== true) throw new Error(no + 'Supplier "' + sp + '" tidak ada di sheet ' + SHEET_SUP + '. Pilih dari daftar atau tambahkan sebagai supplier baru.');
        spc = supName_(sp, 'Supplier', no); knownS[spc.toLowerCase()] = spc; addS.push(spc);
      }
    }
    let berat, ssm, fadis, taihe;
    try {
      berat = softNum_(r.berat, 'Berat (Kg/Cone)', false);
      ssm = softNum_(r.ssm, 'SSM', true); fadis = softNum_(r.fadis, 'FADIS', true); taihe = softNum_(r.taihe, 'TAIHE', true);
    } catch (e) { throw new Error(no + e.message); }
    const cone = ssm + fadis + taihe;
    out.push({ benang: canon, supplier: spc, ket: str_(r.keterangan).trim(), berat: berat, ssm: ssm, fadis: fadis, taihe: taihe, cone: cone, kg: Math.round(cone * berat * 100) / 100 });
  });
  const lock = lock_();
  try {
    if (cid && CacheService.getScriptCache().get('sf_' + cid)) return 'Data SOFT tersimpan (' + out.length + ' baris).';   // kiriman ulang: jangan simpan dua kali
    const ss = ss_();
    const baru = [];
    if (addB.length || addS.length) {
      const sup = findSheet_(ss, SHEET_SUP);
      if (!sup) throw new Error('Tab "' + SHEET_SUP + '" tidak ditemukan di spreadsheet.');
      addB.forEach(function (x) { if (supAppend_(sup, 1, x)) baru.push('benang ' + x); });
      addS.forEach(function (x) { if (supAppend_(sup, 2, x)) baru.push('supplier ' + x); });
      try { CacheService.getScriptCache().remove(LIST_PREFIX + 'sup2_n'); } catch (e) { /* abaikan */ }
    }
    let sh = findSheet_(ss, SHEET_SOFT);
    if (!sh) sh = ss.insertSheet(SHEET_SOFT);
    if (sh.getMaxColumns() < SOFT_HEADERS.length) sh.insertColumnsAfter(sh.getMaxColumns(), SOFT_HEADERS.length - sh.getMaxColumns());
    if (!str_(sh.getRange(1, 1).getDisplayValue()).trim()) {
      sh.getRange(1, 1, 1, SOFT_HEADERS.length).setValues([SOFT_HEADERS]).setFontWeight('bold').setBackground('#d9ead3');
      sh.setFrozenRows(1);
    }
    const ts = new Date(), base = newId_(ts).replace(/^YD-/, 'SF-');
    const vals = out.map(function (o, i) {
      return [ts, base + '-' + ('0' + (i + 1)).slice(-2), tanggal, o.benang, o.supplier, o.ket, o.berat, o.ssm, o.fadis, o.taihe, o.cone, o.kg];
    });
    const row = Math.max(sh.getLastRow(), 1) + 1;
    const rng = sh.getRange(row, 1, vals.length, SOFT_HEADERS.length);
    rng.setValues(vals);
    sh.getRange(row, 1, vals.length, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss');
    sh.getRange(row, 3, vals.length, 1).setNumberFormat('dd/MM/yyyy');
    sh.getRange(row, 4, vals.length, 3).setNumberFormat('@');
    sh.getRange(row, 7, vals.length, 1).setNumberFormat('0.0###');
    sh.getRange(row, 8, vals.length, 4).setNumberFormat('0');
    sh.getRange(row, 12, vals.length, 1).setNumberFormat('0.00');
    if (cid) { try { CacheService.getScriptCache().put('sf_' + cid, '1', 21600); } catch (e) { /* abaikan */ } }
    try { CacheService.getScriptCache().remove(LIST_PREFIX + 'shl_soft_n'); } catch (e) { /* abaikan */ }   // tabel SOFT di Page 2 langsung memuat baris baru
    return 'Data SOFT tersimpan (' + out.length + ' baris).' + (baru.length ? ' Ditambahkan ke SUP: ' + baru.join(', ') + '.' : '');
  } finally {
    unlock_(lock);
  }
}

// Cari baris sheet SOFT menurut ID UNIK (kolom B). Mengembalikan nomor baris, atau 0 bila tidak ada.
function softRowById_(sh, id) {
  const last = sh.getLastRow();
  if (last < 2 || !id) return 0;
  const v = sh.getRange(2, 2, last - 1, 1).getDisplayValues();
  for (let i = 0; i < v.length; i++) { if (str_(v[i][0]).trim() === id) return i + 2; }
  return 0;
}
function softIdOk_(v) {
  const id = str_(v).trim();
  if (!id || id.length > 80 || /[\u0000-\u001f]/.test(id)) throw new Error('ID baris SOFT tidak valid.');
  return id;
}
// Ubah satu baris SOFT (dicari lewat ID UNIK). Timestamp dan ID UNIK tidak berubah; ∑ Cone dan ∑ Kg dihitung ulang.
function updateSoft(p) {
  p = p || {};
  needSoft_(p.mode);
  const id = softIdOk_(p.id);
  const m = str_(p.tanggal).trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) throw new Error('Tanggal tidak valid.');
  const tanggal = new Date(+m[1], +m[2] - 1, +m[3]);
  const ref = getSoftRef(false);
  if (ref.error) throw new Error(ref.error);
  const knownB = Object.create(null), knownS = Object.create(null);
  ref.benang.forEach(function (x) { knownB[x.toLowerCase()] = x; });
  ref.suppliers.forEach(function (x) { knownS[x.toLowerCase()] = x; });
  const b = str_(p.benang).replace(/\s+/g, ' ').trim();
  let canon = knownB[b.toLowerCase()], newB = '', newS = '';
  if (!canon) {
    if (p.baruBenang !== true) throw new Error('Benang "' + b + '" tidak ada di sheet ' + SHEET_SUP + '. Pilih dari daftar atau tambahkan sebagai benang baru.');
    canon = supName_(b, 'Benang', ''); newB = canon;
  }
  const sp = str_(p.supplier).replace(/\s+/g, ' ').trim();
  let spc = '';
  if (sp) {
    spc = knownS[sp.toLowerCase()];
    if (!spc) {
      if (p.baruSupplier !== true) throw new Error('Supplier "' + sp + '" tidak ada di sheet ' + SHEET_SUP + '. Pilih dari daftar atau tambahkan sebagai supplier baru.');
      spc = supName_(sp, 'Supplier', ''); newS = spc;
    }
  }
  const berat = softNum_(p.berat, 'Berat (Kg/Cone)', false), ssm = softNum_(p.ssm, 'SSM', true), fadis = softNum_(p.fadis, 'FADIS', true), taihe = softNum_(p.taihe, 'TAIHE', true);
  const cone = ssm + fadis + taihe;
  if (cone > 0 && !(berat > 0)) throw new Error('Berat (Kg/Cone) wajib diisi jika ada cone.');
  const lock = lock_();
  try {
    const sh = findSheet_(ss_(), SHEET_SOFT);
    if (!sh) throw new Error('Sheet "' + SHEET_SOFT + '" tidak ditemukan.');
    const row = softRowById_(sh, id);
    if (!row) throw new Error('Baris SOFT tidak ditemukan (mungkin sudah dihapus). Muat ulang daftar.');
    if (newB || newS) {
      const sup = findSheet_(ss_(), SHEET_SUP);
      if (!sup) throw new Error('Tab "' + SHEET_SUP + '" tidak ditemukan di spreadsheet.');
      if (newB) supAppend_(sup, 1, newB);
      if (newS) supAppend_(sup, 2, newS);
      try { CacheService.getScriptCache().remove(LIST_PREFIX + 'sup2_n'); } catch (e) { /* abaikan */ }
    }
    const rng = sh.getRange(row, 3, 1, 10);   // C..L: TANGGAL, BENANG, SUPPLIER, KETERANGAN, BERAT, SSM, FADIS, TAIHE, ∑ CONE, ∑ KG
    rng.setValues([[tanggal, canon, spc, str_(p.keterangan).trim(), berat, ssm, fadis, taihe, cone, Math.round(cone * berat * 100) / 100]]);
    sh.getRange(row, 3).setNumberFormat('dd/MM/yyyy');
    sh.getRange(row, 4, 1, 3).setNumberFormat('@');
    sh.getRange(row, 7).setNumberFormat('0.0###');
    sh.getRange(row, 8, 1, 4).setNumberFormat('0');
    sh.getRange(row, 12).setNumberFormat('0.00');
    try { CacheService.getScriptCache().remove(LIST_PREFIX + 'shl_soft_n'); } catch (e) { /* abaikan */ }
    return 'Baris SOFT diperbarui.';
  } finally {
    unlock_(lock);
  }
}
// Hapus satu baris SOFT (dicari lewat ID UNIK). Baris di sheet benar-benar dihapus.
function deleteSoft(p) {
  p = p || {};
  needSoft_(p.mode);
  const id = softIdOk_(p.id);
  const lock = lock_();
  try {
    const sh = findSheet_(ss_(), SHEET_SOFT);
    if (!sh) throw new Error('Sheet "' + SHEET_SOFT + '" tidak ditemukan.');
    const row = softRowById_(sh, id);
    if (!row) throw new Error('Baris SOFT tidak ditemukan (mungkin sudah dihapus). Muat ulang daftar.');
    sh.deleteRow(row);
    try { CacheService.getScriptCache().remove(LIST_PREFIX + 'shl_soft_n'); } catch (e) { /* abaikan */ }
    return 'Baris SOFT dihapus.';
  } finally {
    unlock_(lock);
  }
}

// Laporan "STOCK WIP SOFT WINDING HARIAN" (Page 2 > tab SOFT): semua baris sheet SOFT yang TANGGAL-nya sama dengan iso (yyyy-MM-dd), urutan sesuai sheet.
// Jika tanggal itu diinput dalam beberapa kali simpan, semua barisnya tampil. ∑ Cone dan ∑ Kg dihitung dari SSM+FADIS+TAIHE dan Berat. "latest" = tanggal terbaru yang ada isinya.
function getSoftHari(iso) {
  try {
    const want = str_(iso).trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(want)) throw new Error('Tanggal tidak valid.');
    const sh = findSheet_(ss_(), SHEET_SOFT);
    if (!sh) return { success: true, rows: [], latest: '', tanggal: want, missing: true };
    if (sh.getLastRow() < 2) return { success: true, rows: [], latest: '', tanggal: want };
    const nCols = Math.min(SOFT_HEADERS.length, sh.getMaxColumns());
    const rng = sh.getRange(2, 1, sh.getLastRow() - 1, nCols), raw = rng.getValues(), disp = rng.getDisplayValues();
    const tz = sh.getParent().getSpreadsheetTimeZone();
    const num = function (x) { return typeof x === 'number' ? x : kgNum_(x); };
    const rows = []; let latest = '';
    for (let i = 0; i < raw.length; i++) {
      const v = raw[i][2];
      let d = '';
      if (Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v.getTime())) d = Utilities.formatDate(v, tz, 'yyyy-MM-dd');
      else { const x = parseDmy_(disp[i][2], false); if (x) d = x.y + '-' + ('0' + x.m).slice(-2) + '-' + ('0' + x.d).slice(-2); }
      if (!d) continue;
      if (d > latest) latest = d;
      if (d !== want) continue;
      const berat = num(raw[i][6]), ssm = num(raw[i][7]), fadis = num(raw[i][8]), taihe = num(raw[i][9]), cone = ssm + fadis + taihe;
      rows.push({ benang: str_(raw[i][3]).trim(), supplier: str_(raw[i][4]).trim(), ket: str_(raw[i][5]).trim(), berat: berat, ssm: ssm, fadis: fadis, taihe: taihe, cone: cone, kg: Math.round(cone * berat * 100) / 100 });
    }
    return { success: true, rows: rows, latest: latest, tanggal: want };
  } catch (e) {
    return { error: e.message };
  }
}

// ================= 3. Simpan data baru =================
// Pencarian KIKC dipercepat (TextFinder), spreadsheet dibuka sekali, pengecekan header dilewati, format sel digabung.
// Kunci hanya dipegang saat menulis ke sheet (pencarian KIKC dilakukan SEBELUM kunci), jadi antrean pengguna lain lebih pendek.
function saveData(p) {
  p = p || {};
  needAdmin_(p.mode);
  need_(p.kikc, 'KIKC');
  need_(p.posisi, 'Posisi');
  p.kikc = str_(p.kikc).replace(/\s+/g, ' ').trim();

  let ref = lookupKikc_(p.kikc);
  if (!ref) {
    // KIKC baru (tidak ada di WOD/GRM): hanya diterima jika form mengirim tanda "baru"; data referensi dikosongkan.
    if (p.baru !== true) throw new Error('KIKC "' + p.kikc + '" tidak ditemukan di sheet WOD maupun GRM. Gunakan "Tambah KIKC baru" untuk mengisi manual.');
    ref = baruRef_(str_(p.kikc).toUpperCase());
  }

  const mesin = (p.mesin === undefined || p.mesin === null) ? ref.mesin : str_(p.mesin).trim();
  const ket = str_(p.keterangan).trim();
  const posisi = stripNum_(p.posisi);
  const qc = stripNum_(p.qc);
  const cid = str_(p.cid).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);
  const lock = lock_();
  try {
    // Pengiriman ulang dari antrean HP (mis. balasan hilang saat sinyal jelek) tidak boleh menyimpan dua kali
    if (cid && CacheService.getScriptCache().get('cid_' + cid)) return 'Data tersimpan.';

    const sheet = getJawabanSheet_(true);
    ensureColumns_(sheet);
    const ts = new Date();
    const row = sheet.getLastRow() + 1;

    const vals = [
      ts, newId_(ts),
      ref.kikc, ref.noBenang, ref.warna, mesin, ref.kg, ref.cone,
      str_(p.shift), str_(p.grup), posisi, qc,
      str_(p.noteQc), ket,
      ref.ketKikc
    ];
    // Tanggal Pack: dari cache peta PACK (tanpa membuka sheet PACK agar simpan tetap cepat); jika belum ada di cache, diisi saat sinkron
    if (PropertiesService.getScriptProperties().getProperty('packFormula') !== '1') {
      const pk = getPackMap_(false, true);
      vals.push(pk && pk.map[normKikc_(ref.kikc)] ? dmyToDate_(pk.map[normKikc_(ref.kikc)]) : '');
    }
    sheet.getRange(row, 1, 1, vals.length).setValues([vals]);

    if (cid) { try { CacheService.getScriptCache().put('cid_' + cid, '1', 21600); } catch (e) { /* abaikan */ } }
    return 'Data tersimpan.';
  } finally {
    unlock_(lock);
  }
}

// ================= 4. Data untuk tabel =================
function normKikc_(s) { return str_(s).replace(/\s+/g, ' ').trim().toUpperCase(); }

// Peta referensi per KIKC untuk tampilan tab Data. Prioritas (per kolom, kolom kosong jatuh ke sumber berikutnya):
//   1. tab Celup (sheet CLP)  2. tab Plan (Mesin: kolom Alokasi dulu, jika kosong baru kolom Mesin)  3. data tersimpan di sheet Jawaban (berasal dari WOD/GRM saat input).
// Daftar Celup sudah urut tanggal terbaru dulu, jadi bila satu KIKC muncul beberapa kali, baris terbaru yang dipakai.
// Memakai cache daftar (LIST_TTL); jika salah satu daftar gagal dibaca, tab Data tetap tampil memakai sumber berikutnya.
function refMaps_() {
  const out = { clp: Object.create(null), plan: Object.create(null) };
  function fill(key, map, build) {
    try {
      const res = getList(key, false);
      if (!res || res.error || !res.rows) return;
      const h = res.headers.map(function (x) { return String(x).toUpperCase(); });
      const iK = h.indexOf('KIKC');
      if (iK < 0) return;
      const cell = function (r, name) { const i = h.indexOf(name); return i >= 0 ? str_(r[i]).trim() : ''; };
      res.rows.forEach(function (r) {
        const k = normKikc_(r[iK]);
        if (!k || map[k]) return;
        map[k] = build(r, cell);
      });
    } catch (e) { /* abaikan: pakai sumber berikutnya */ }
  }
  fill('clp', out.clp, function (r, c) {
    return { noBenang: c(r, 'NO BENANG'), warna: c(r, 'WARNA'), mesin: c(r, 'MESIN'), kg: c(r, 'KG'), cone: c(r, 'CONE'),
             shift: c(r, 'SHIFT'), grup: c(r, 'GRUP'), ketKikc: c(r, 'KET'), tanggal: c(r, 'TANGGAL') };
  });
  fill('plan', out.plan, function (r, c) {
    return { noBenang: c(r, 'NO BENANG'), warna: c(r, 'WARNA'), mesin: c(r, 'ALOKASI') || c(r, 'MESIN'), kg: c(r, 'KG'), cone: c(r, 'CONE'),
             ketKikc: c(r, 'KETERANGAN'), celup: c(r, 'CELUP'), supplier: c(r, 'SUPPLIER') };
  });
  return out;
}

// Peta turunan untuk tab Data disimpan di cache supaya getData tidak membaca banyak sheet (termasuk spreadsheet KIKCDB) di setiap panggilan.
// cpm (Plan Harian x input) dan alk (Alokasi) dihapus otomatis tiap ada penulisan (unlock_); clpfresh (KIKCDB) kedaluwarsa sendiri.
function cachedMap_(key, ttl, build) {
  const hit = listCacheGet_(key);
  if (hit && hit.m) return hit.m;
  const m = build() || {};
  listCachePut_(key, { m: m }, ttl);
  return m;
}
function celupPlanMapC_() { return cachedMap_('cpm', 300, celupPlanMap_); }
function alokasiValsC_() { return cachedMap_('alk', 300, function () { return readAlokasi_().vals || {}; }); }
function clpFreshMapC_() { return cachedMap_('clpfresh', 600, clpFreshMap_); }

function getData(dateStr) {
  try {
    const sheet = getJawabanSheet_(false);
    if (!sheet) return { success: true, data: [], total: 0 };

    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return { success: true, data: [], total: 0 };

    const tz = sheet.getParent().getSpreadsheetTimeZone();
    const want = /^\d{4}-\d{2}-\d{2}$/.test(str_(dateStr)) ? str_(dateStr) : '';

    let start, end, keys = null;
    if (want) {
      const tsCol = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      keys = tsCol.map(function (r) { return dateKey_(r[0], tz); });
      let first = -1, last = -1;
      for (let i = 0; i < keys.length; i++) {
        if (keys[i] === want) { if (first < 0) first = i; last = i; }
      }
      if (first < 0) return { success: true, data: [], total: lastRow - 1 };
      start = first + 2;
      end = last + 2;
    } else {
      start = Math.max(2, lastRow - MAX_ROWS + 1);
      end = lastRow;
    }
    return { success: true, data: jawabanRows_(sheet, start, end, tz, keys, want), total: lastRow - 1 };
  } catch (e) {
    return { error: e.message };
  }
}

// Membangun baris tampilan tab Data dari sheet Jawaban (baris start..end). keys/want (opsional) menyaring menurut tanggal.
// Mesin: alokasi mesin (sheet "Alokasi", hasil tab Plan atau ubah Mesin di tab Data) paling utama, lalu tab Celup, tab Plan, lalu isian sheet.
function jawabanRows_(sheet, start, end, tz, keys, want) {
  const nCols = Math.min(TOTAL_COLS, sheet.getMaxColumns());
  const values = sheet.getRange(start, 1, end - start + 1, nCols).getDisplayValues();
  const tsRaw = sheet.getRange(start, 1, end - start + 1, 1).getValues();
  const refs = refMaps_();   // referensi per KIKC: Celup, lalu Plan
  let cpm = {}; try { cpm = celupPlanMapC_(); } catch (eCp) { cpm = {}; }   // tanggal Plan terbaru yang sudah disusul input data (kolom CELUP Plan)
  let packMap = {}, packDet = {}; try { const pmx = getPackMap_(false); packMap = pmx.map || {}; packDet = pmx.det || {}; } catch (ePk) { packMap = {}; }   // Tanggal Pack dari sheet PACK (kosong bila sheet tidak ada)
  let clpC = null;   // peta tab Celup menurut KIKC tanpa spasi/tanda baca (dibuat sekali)
  let clpF = null;   // peta CLP langsung dari sheet, dibuat hanya bila ada lot yang tanggalnya belum ketemu
  let alk = {}; try { alk = alokasiValsC_(); } catch (eAl) { alk = {}; }
  let bulk = {}; try { bulk = bulkRefsC_(); } catch (eBk) { bulk = {}; }
  let supM = {}; try { supM = supplierMap_(); } catch (eSu) { supM = {}; }   // Supplier virtual menurut KIKC (sheet WOD)
  const kemarin = Utilities.formatDate(new Date(Date.now() - 86400000), tz, 'dd/MM/yyyy');   // TODAY()-1, dipakai untuk tanggal dari kolom Celup tab Plan
  const out = [];
  for (let i = 0; i < values.length; i++) {
    const rowNo = start + i;
    if (want && keys && keys[rowNo - 2] !== want) continue;
    const r = padRow_(values[i], TOTAL_COLS);
    const id = str_(r[1]).trim();
    if (!id) continue;
    const k = normKikc_(r[2]), pl = refs.plan[k] || {};
    // Tab Celup dicocokkan dulu menurut KIKC apa adanya, lalu tanpa spasi/tanda baca (ZZN26J215 = ZZN-26J215)
    if (!clpC) { clpC = Object.create(null); Object.keys(refs.clp).forEach(function (x) { const c = compactKikc_(x); if (c && !clpC[c]) clpC[c] = refs.clp[x]; }); }
    const cl = refs.clp[k] || clpC[compactKikc_(k)] || {};
    const wr = bulk[k] || {};   // cadangan terakhir: WOD / RPH / GRM menurut KIKC (untuk baris yang diinput saat sumber belum diperbarui)
    const pick = function (f, own) { return cl[f] || pl[f] || own || wr[f] || ''; };
    out.push({
      rowIndex: rowNo, tk: rowToken_(id), timestamp: fmtTs_(tsRaw[i][0], r[0], tz),
      kikc: str_(r[2]).toUpperCase(), supplier: supM[k] || pl.supplier || '', noBenang: pick('noBenang', r[3]), warna: pick('warna', r[4]), mesin: alk[k] || pick('mesin', r[5]),
      kg: pick('kg', r[6]), cone: pick('cone', r[7]),
      shift: pick('shift', r[8]), grup: pick('grup', r[9]),
      // Tgl Celup: 1) tab Celup (KIKCDB) begitu lot itu sudah tercatat di sana, 2) bila belum / kosong: tanggal dari Plan (kolom CELUP Plan yang sudah disusul input; atau isi tanggal di sheet Plan = TODAY()-1),
      // 3) cadangan terakhir: tab Celup dibaca langsung dari sheet (tanpa cache daftar). Shift dan Grup: tab Celup, lalu Plan, lalu isian input di sheet Jawaban (tidak dikosongkan).
      tglCelup: cl.tanggal || cpm[k] || ((pl.celup && !/sisa\s*order/i.test(pl.celup)) ? kemarin : '') || (k ? (clpF || (clpF = clpFreshMapC_()))[compactKikc_(k)] || '' : ''),
      tglPack: packMap[k] || fmtDmy_(r[COL_PACK - 1], r[COL_PACK - 1], tz, false),
      packKg: packDet[k] ? packDet[k][1] : '', packN: packDet[k] ? packDet[k][2] : '', packTgl: packDet[k] ? packDet[k][3] : '', packCone: packDet[k] && packDet[k][4] ? packDet[k][4] : '',   // dari DETIL: kg terpacking, jumlah baris (karung), jumlah tanggal import
      shiftIn: r[8], grupIn: r[9], mesinIn: r[5],   // isian asli di sheet (dipakai form Ubah)
      posisi: stripNum_(r[10]),
      qc: stripNum_(r[11]),
      noteQc: r[12], keterangan: r[13], ketKikc: pick('ketKikc', r[14])
    });
  }
  return out;
}

// Cadangan Tgl Celup: baca LANGSUNG sheet CLP (tanpa cache daftar) untuk KIKC yang tanggalnya belum ketemu lewat peta biasa.
// Kolom KIKC / TANGGAL dicari menurut judul baris 1 (cadangan: B dan A). Kunci dicocokkan tanpa spasi/tanda baca, jadi "ZZN26J215", "ZZN-26J215" dan "ZZN26J215 " dianggap sama.
// Baris terbaru (paling bawah) yang punya tanggal dipakai.
function compactKikc_(v) { return normKikc_(v).replace(/[^A-Z0-9]/g, ''); }
function clpFreshMap_() {
  const out = Object.create(null);
  try {
    // Sumber = tab Celup baru (KIKCDB Sheet1); kolom KIKC dan TANGGAL menurut CLP_SRC_PICK
    const sh = findSheet_(SpreadsheetApp.openById(CLP_SRC_SS_ID), CLP_SRC_SHEET);
    if (!sh || sh.getLastRow() < 2) return out;
    const ck = CLP_SRC_FIRST_COL + CLP_SRC_PICK[0] - 1, ct = CLP_SRC_FIRST_COL + CLP_SRC_PICK[1] - 1;   // nomor kolom sheet (1-based)
    const n = sh.getLastRow() - 1;
    const kv = sh.getRange(2, ck, n, 1).getDisplayValues(), dv = sh.getRange(2, ct, n, 1).getDisplayValues(), raw = sh.getRange(2, ct, n, 1).getValues();
    const tz = sh.getParent().getSpreadsheetTimeZone(), mdy = !!DATE_TEXT_MDY.clp;
    for (let i = 0; i < n; i++) {
      const k = compactKikc_(kv[i][0]);
      if (!k || k === 'KIKC') continue;
      const t = fmtDmy_(raw[i][0], dv[i][0], tz, mdy);
      if (t && parseDmy_(t, false)) out[k] = t;   // baris yang lebih bawah menimpa (lebih baru)
    }
  } catch (e) { /* abaikan: Tgl Celup tetap kosong */ }
  return out;
}

function normQ_(s) { return str_(s).toLowerCase().replace(/\./g, ''); }

// Peta SUPPLIER menurut KIKC dari sheet WOD (semua status), disimpan di cache. Tidak ditulis ke sheet.
function supplierMap_() {
  const hit = listCacheGet_('supmap');
  if (hit && hit.m) return hit.m;
  const m = Object.create(null);
  const sh = getWodSheet_(), last = sh.getLastRow();
  if (last >= 2) {
    const n = Math.min(WOD_LIST_WIDTH, sh.getMaxColumns());
    const v = sh.getRange(2, WOD_LIST_FIRST_COL, last - 1, n).getDisplayValues();
    for (let i = 0; i < v.length; i++) {
      const k = normKikc_(v[i][WOD_KIKC_IDX]), sp = str_(v[i][10]).trim();
      if (k && sp) m[k] = sp;
    }
  }
  listCachePut_('supmap', { m: m }, 900);
  return m;
}

// Pencarian tab WOD di SEMUA status (tab WOD biasa hanya status B dan tanpa mesin BAK-). Maksimal 500 hasil, baris terbaru dulu.
// Peta KIKC -> [NO DBB, STATUS BON] dari sheet WODMETA (kolom B = KIKC, J = no bon, L = status_bon). Bila satu KIKC punya beberapa bon, semuanya digabung (urut sheet).
function wodBonLists_() {
  const hit = listCacheGet_('wodbon4');
  if (hit && hit.m) return hit.m;
  const m = {};
  const stNorm = function (x) {   // status bon seragam: Confirmed / Canceled / Open
    const t = str_(x).trim().toLowerCase();
    if (!t) return '';
    if (/^confirm/.test(t)) return 'Confirmed';
    if (/^cancel/.test(t)) return 'Canceled';
    if (/^open/.test(t)) return 'Open';
    return str_(x).trim();
  };
  try {
    const src = SpreadsheetApp.openById(RSP_ID_WODMETA).getSheetByName('WODMETA');
    if (src && src.getLastRow() > 1) {
      const v = src.getRange(2, 1, src.getLastRow() - 1, 12).getDisplayValues(), seen = {};
      v.forEach(function (r) {
        const kk = normKikc_(r[1]), bon = str_(r[9]).trim(), st = stNorm(r[11]), wst = str_(r[0]).trim(), tb = str_(r[10]).trim();
        if (!kk || (!bon && !st && !wst)) return;
        const sk = kk + '|' + bon + '|' + st;
        if (seen[sk]) return;
        seen[sk] = 1;
        (m[kk] = m[kk] || []).push([bon, st, tb, wst, str_(r[8]).trim()]);   // [no bon, status bon, tgl bon (K tgl_bon), status WOD (A wod_status), kode resep (I dye_rec_no)] urut sheet
      });
    }
  } catch (e) { /* WODMETA tidak terbaca: kolom kosong */ }
  listCachePut_('wodbon4', { m: m }, 120);
  return m;
}
function wodBonMap_() {   // gabungan per KIKC (dipakai tab Plan): [no bon gabungan, status gabungan]
  const L = wodBonLists_(), m = {};
  Object.keys(L).forEach(function (x) { const l = L[x].filter(function (e) { return e[0]; }); if (l.length) m[x] = [l.map(function (e) { return e[0]; }).join(', '), l.map(function (e) { return e[1]; }).join(', ')]; });
  return m;
}
// Tab WOD: tiap NO DBB tampil di barisnya sendiri beserta Status Bon-nya (tidak digabung). Baris WOD ke-n dari satu KIKC memakai bon ke-n;
// bila bon lebih banyak daripada baris WOD, baris tambahan dibuat; bila lebih sedikit, bon terakhir dipakai. Kolom disisipkan di posisi insertAt.
function wodExpandBon_(rows, insertAt) {
  const L = wodBonLists_(), cnt = {}, seen = {}, out = [];
  rows.forEach(function (r) { const k = normKikc_(r[0]); cnt[k] = (cnt[k] || 0) + 1; });
  const put = function (r, e) { return r.slice(0, insertAt).concat(e ? [e[0], e[4] || '', e[2], e[1], e[3]] : ['', '', '', '', '']).concat(r.slice(insertAt)); };   // NO DBB, KODE RESEP, TANGGAL BON, STATUS BON, STATUS WOD
  rows.forEach(function (r) {
    const k = normKikc_(r[0]), list = L[k] || [], i = seen[k] || 0;
    seen[k] = i + 1;
    out.push(put(r, list.length ? list[Math.min(i, list.length - 1)] : null));
    if (seen[k] === cnt[k]) { for (let j = cnt[k]; j < list.length; j++) out.push(put(r, list[j])); }   // bon yang belum kebagian baris
  });
  return out;
}

// Kolom virtual NO DBB di tab Plan (dihitung di layar): daftar KIKC dari klien dicocokkan ke WODMETA lewat wodBonMap_
function getWodBon(kikcs) {
  try {
    const wb = wodBonMap_(), out = {};
    (kikcs || []).forEach(function (x) { const e = wb[normKikc_(x)]; if (e) out[normKikc_(x)] = e; });
    return { success: true, map: out };
  } catch (e) {
    return { error: e.message };
  }
}

// Lot (KIKC) dari daftar yang sudah terinput di sheet Jawaban (tab WIP). Dipakai tab Kritikal untuk memotong stok kimia lot Plan yang sudah jalan.
function getWipKikc(kikcs, sinceIso) {   // sinceIso (opsional, yyyy-mm-dd): hanya input pada atau sesudah tanggal itu (tanggal Plan) yang dihitung
  try {
    const want = {}; (kikcs || []).forEach(function (x) { const n = normKikc_(x); if (n) want[n] = 1; });
    const since = /^\d{4}-\d{2}-\d{2}$/.test(str_(sinceIso)) ? str_(sinceIso) : '';
    const sh = getJawabanSheet_(false), out = [];
    if (sh && sh.getLastRow() >= 2) {
      const seen = {}, n = Math.min(6000, sh.getLastRow() - 1), st = sh.getLastRow() - n + 1, jtz = sh.getParent().getSpreadsheetTimeZone();
      const ts = sh.getRange(st, 1, n, 1).getValues(), ks = sh.getRange(st, 3, n, 1).getValues();
      for (let i = 0; i < n; i++) {
        const k = normKikc_(ks[i][0]);
        if (!k || !want[k] || seen[k]) continue;
        if (since) { const d = ts[i][0]; if (d instanceof Date && !isNaN(d.getTime()) && Utilities.formatDate(d, jtz, 'yyyy-MM-dd') < since) continue; }   // input lama sebelum tanggal Plan tidak dihitung
        seen[k] = 1; out.push(k);
      }
    }
    return { success: true, list: out };
  } catch (e) {
    return { error: e.message };
  }
}

function cariWod(query) {
  try {
    const qn = normQ_(query).trim();
    const headers = ['KIKC', 'TANGGAL', 'NO BENANG', 'WARNA', 'KG', 'CONE', 'MESIN', 'SUPPLIER', 'KETERANGAN', 'NO DBB', 'KODE RESEP', 'TANGGAL BON', 'STATUS BON', 'STATUS WOD', 'STATUS'];
    const out = { success: true, headers: headers, rows: [], matches: 0, truncated: false };
    if (!qn) return out;
    const rows = readList_(getWodSheet_(), WOD_LIST_FIRST_COL, WOD_LIST_WIDTH, [2, 0, 3, 4, 5, 6, 8, 10, 11, 14], function (r) {
      const k = str_(r[WOD_KIKC_IDX]).trim().toUpperCase();
      if (!k || k === 'KIKC') return false;
      return normQ_(r.join(' ')).indexOf(qn) >= 0;
    }, 0, { mdy: !!DATE_TEXT_MDY.wod, noSort: true, asc: true });   // tab WOD mengikuti urutan sheet WOD
    out.matches = rows.length;
    out.truncated = rows.length > 500;
    out.rows = wodExpandBon_(rows.slice(0, 500), 9);   // setelah KETERANGAN, satu bon per baris
    return out;
  } catch (e) {
    return { error: e.message };
  }
}

// Pencarian tab Data di SEMUA tanggal (tidak terpaku pada satu hari). Maksimal 500 hasil terbaru.
function cariData(query, mode) {
  try {
    const qn = normQ_(query).trim();
    const out = { success: true, data: [], matches: 0, truncated: false };
    if (!qn) return out;
    const sheet = getJawabanSheet_(false);
    if (!sheet || sheet.getLastRow() < 2) return out;
    const tz = sheet.getParent().getSpreadsheetTimeZone(), admin = str_(mode) === MODE_ADMIN;
    const all = jawabanRows_(sheet, 2, sheet.getLastRow(), tz, null, '');
    const hits = all.filter(function (e) {
      return normQ_([e.kikc, e.supplier, e.warna, e.noBenang, e.mesin, e.ketKikc, e.tglCelup, admin ? e.noteQc : '', e.keterangan].join(' ')).indexOf(qn) >= 0;
    });
    hits.sort(function (a, b) { return b.rowIndex - a.rowIndex; });
    out.matches = hits.length;
    out.truncated = hits.length > 500;
    out.data = hits.slice(0, 500);
    return out;
  } catch (e) {
    return { error: e.message };
  }
}

// Pencarian tab Plan / Mesin di SEMUA tanggal Plan Harian. Baris: KIKC, TANGGAL, NO BENANG, SUPPLIER, WARNA, MESIN, ALOKASI, KG, CONE, KETERANGAN, CELUP.
function cariPlan(query) {
  try {
    const qn = normQ_(query).trim();
    const headers = ['KIKC', 'TANGGAL', 'NO BENANG', 'SUPPLIER', 'WARNA', 'MESIN', 'ALOKASI', 'KG', 'CONE', 'KETERANGAN', 'CELUP'];
    const out = { success: true, headers: headers, rows: [], matches: 0, truncated: false };
    if (!qn) return out;
    const sh = findSheet_(ss_(), SHEET_PLAN_HARIAN);
    if (!sh || sh.getLastRow() < 2) return out;
    const rng = sh.getRange(2, 1, sh.getLastRow() - 1, PLAN_HARIAN_HEAD.length);
    const disp = rng.getDisplayValues(), raw = rng.getValues();
    const live = livePlanMap_(false), clpd = clpDateMap_();
    const items = [];
    disp.forEach(function (r, i) {
      const dmy = str_(r[0]).trim(), kc = normKikc_(r[1]);
      if (!kc) return;
      const row = r.slice(1, 11).map(function (x) { return str_(x).trim(); });
      if (typeof raw[i][7] === 'number') row[6] = String(Math.round(raw[i][7] * 100) / 100).replace('.', ',');
      if (typeof raw[i][8] === 'number') row[7] = String(Math.round(raw[i][8]));
      fillPlanRow_(row, live);
      if (clpd[kc]) row[9] = clpd[kc];
      const line = [row[0], dmy].concat(row.slice(1));
      if (normQ_(line.join(' ')).indexOf(qn) < 0) return;
      items.push({ line: line, iso: planIso_(dmy), i: i });
    });
    items.sort(function (a, b) { return (a.iso < b.iso ? 1 : a.iso > b.iso ? -1 : 0) || (a.i - b.i); });
    out.matches = items.length;
    out.truncated = items.length > 500;
    out.rows = items.slice(0, 500).map(function (x) { return x.line; });
    return out;
  } catch (e) {
    return { error: e.message };
  }
}

// Isian yang KOSONG di salinan Plan Harian dilengkapi dari data terkini: sheet "Plan" (importrange), lalu tab WOD. Isian yang sudah ada tidak diganti.
const PLAN_FILL = [[1, 'NO BENANG'], [2, 'SUPPLIER'], [3, 'WARNA'], [4, 'MESIN'], [6, 'KG'], [7, 'CONE'], [8, 'KETERANGAN']];   // [indeks di baris Plan Harian (KIKC..CELUP), judul kolom]
function livePlanMap_(force) {
  const out = Object.create(null);
  ['plan', 'wod'].forEach(function (key) {
    try {
      const res = getList(key, !!force && key === 'plan');
      if (!res || res.error || !res.rows) return;
      const h = res.headers.map(function (x) { return String(x).toUpperCase(); }), ik = h.indexOf('KIKC');
      if (ik < 0) return;
      const idx = PLAN_FILL.map(function (f) { return h.indexOf(f[1]); });
      res.rows.forEach(function (r) {
        const k = normKikc_(r[ik]);
        if (!k) return;
        const o = out[k] || (out[k] = {});
        PLAN_FILL.forEach(function (f, j) {
          const v = idx[j] >= 0 ? str_(r[idx[j]]).trim() : '';
          if (v && !o[f[1]]) o[f[1]] = v;
        });
      });
    } catch (e) { /* sumber ini dilewati */ }
  });
  return out;
}
function fillPlanRow_(row, live) {
  const L = live && live[normKikc_(row[0])];
  if (!L) return;
  PLAN_FILL.forEach(function (f) { if (!str_(row[f[0]]).trim() && L[f[1]]) row[f[0]] = L[f[1]]; });
}

// Timestamp riwayat: DD/MM/YYYY HH:mm:ss (data lama berformat dd-MM-yyyy ikut diseragamkan)
function fmtTs_(v, disp, tz) {
  if (Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v.getTime())) return Utilities.formatDate(v, tz, 'dd/MM/yyyy HH:mm:ss');
  const t = str_(disp || v).trim();
  const x = parseDmy_(t);
  if (!x) return t;
  const tm = t.match(/\d{1,2}:\d{2}(:\d{2})?\s*$/);
  return ('0' + x.d).slice(-2) + '/' + ('0' + x.m).slice(-2) + '/' + x.y + (tm ? ' ' + tm[0].trim() : '');
}

function padRow_(arr, n) {
  const out = arr.slice();
  while (out.length < n) out.push('');
  return out;
}

function dateKey_(v, tz) {
  if (v instanceof Date) {
    return isNaN(v.getTime()) ? '' : Utilities.formatDate(v, tz, 'yyyy-MM-dd');
  }
  const s = str_(v).trim();
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return m[1] + '-' + m[2] + '-' + m[3];
  m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);
  if (m) return m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
  return '';
}

// ================= 5. Ubah data =================
// Ubah data (tab Data). Bila kolom Mesin diubah, nilainya juga dicatat sebagai alokasi mesin lot itu (satu sumber dengan tab Plan), supaya tab Mesin ikut dan tidak bentrok.
function updateRowData(p) {
  const ctx = {};
  const msg = updateRowCore_(p, ctx);
  if (ctx.mesin !== undefined) {
    try { syncMesinEdit_(ctx.kikc, ctx.mesin); } catch (e) { /* data tersimpan; sinkron alokasi dicoba lagi pada ubah berikutnya */ }
  }
  return msg;
}

function syncMesinEdit_(kikc, rawVal) {
  const k = normKikc_(kikc);
  if (!k) return;
  let v = str_(rawVal).replace(/\s+/g, '').toUpperCase();
  if (/^\d+$/.test(v)) v = 'A' + v;   // ketik 9 = A9
  if (v.length > 12) v = v.slice(0, 12);
  saveAlokasiBatch_([[k, v]]);   // sheet "Alokasi" (isian awal Get Plan + tampilan tab Data)
  const lock = lock_();
  try {
    const sh = findSheet_(ss_(), SHEET_PLAN_HARIAN);
    if (!sh || sh.getLastRow() < 2) return;
    const col = sh.getRange(2, 1, sh.getLastRow() - 1, 2).getDisplayValues();   // A TANGGAL, B KIKC
    let best = '';
    col.forEach(function (c) { if (normKikc_(c[1]) === k) { const d = planIso_(str_(c[0]).trim()); if (d && d > best) best = d; } });
    if (!best) return;
    const dmy = best.split('-').reverse().join('/');
    col.forEach(function (c, i) {
      if (str_(c[0]).trim() === dmy && normKikc_(c[1]) === k) sh.getRange(i + 2, 7).setValue(v);   // G = ALOKASI pada Plan terbaru yang memuat lot ini
    });
    SpreadsheetApp.flush();
  } finally {
    unlock_(lock);
  }
}

function updateRowCore_(p, ctx) {
  p = p || {};
  needAdmin_(p.mode);
  need_(p.kikc, 'KIKC');
  need_(p.posisi, 'Posisi');
  const newKikc = str_(p.kikc).replace(/\s+/g, ' ').trim();

  const lock = lock_();
  try {
    const sheet = getJawabanSheet_(false);
    if (!sheet) throw new Error('Sheet "' + SHEET_JAWABAN + '" belum ada.');
    const row = assertRow_(sheet, p.rowIndex, p.tk);

    ensureColumns_(sheet);
    const cur = sheet.getRange(row, 1, 1, TOTAL_COLS).getDisplayValues()[0];
    const want = {};
    if (newKikc.toUpperCase() !== str_(cur[2]).trim().toUpperCase()) {
      let ref = lookupKikc_(newKikc);
      if (!ref) {
        if (p.baru !== true) throw new Error('KIKC "' + newKikc + '" tidak ditemukan di sheet WOD maupun GRM. Gunakan "Tambah KIKC baru" untuk mengisi manual.');
        ref = baruRef_(newKikc.toUpperCase());
      }
      want[3] = ref.kikc; want[4] = ref.noBenang; want[5] = ref.warna; want[7] = ref.kg; want[8] = ref.cone;
      want[COL_KET_KIKC] = ref.ketKikc;
      if (PropertiesService.getScriptProperties().getProperty('packFormula') !== '1') want[COL_PACK] = '';   // KIKC diganti: Tanggal Pack lama dikosongkan, diisi ulang saat sinkron
    } else {
      // KIKC sama: lengkapi kolom yang masih kosong dari sumber (WOD/RPH/GRM) dan rapikan huruf KIKC; isi yang sudah ada tidak diubah
      let ref0 = null;
      try { ref0 = lookupKikc_(newKikc); } catch (e) { /* abaikan */ }
      const k0 = ref0 && ref0.kikc ? ref0.kikc : str_(cur[2]).trim().toUpperCase();
      if (k0 !== str_(cur[2]).trim()) want[3] = k0;
      if (ref0) {
        const fill = function (c, v) { if (v && !str_(cur[c - 1]).trim()) want[c] = v; };
        fill(4, ref0.noBenang); fill(5, ref0.warna); fill(7, ref0.kg); fill(8, ref0.cone); fill(COL_KET_KIKC, ref0.ketKikc);
      }
    }
    want[6] = str_(p.mesin).trim();
    want[9] = str_(p.shift);
    want[10] = str_(p.grup);
    want[11] = stripNum_(p.posisi);
    want[12] = stripNum_(p.qc);
    if (p.noteQc !== undefined && p.noteQc !== null) want[13] = str_(p.noteQc).trim();
    want[COL_KET] = str_(p.keterangan);

    const changed = [];
    for (let c = 3; c <= TOTAL_COLS; c++) {
      if (want[c] !== undefined && str_(want[c]).trim() !== str_(cur[c - 1]).trim()) changed.push(c);
    }
    if (!changed.length) return 'Tidak ada perubahan.';
    if (changed.indexOf(6) >= 0) { ctx.kikc = want[3] || cur[2]; ctx.mesin = str_(want[6]); }   // Mesin berubah: disinkronkan ke alokasi setelah kunci dilepas

    let i = 0;
    while (i < changed.length) {
      let j = i;
      while (j + 1 < changed.length && changed[j + 1] === changed[j] + 1) j++;
      const c1 = changed[i], n = j - i + 1, vals = [];
      for (let c = c1; c < c1 + n; c++) vals.push(want[c]);
      try {
        const rng = sheet.getRange(row, c1, 1, n);
        for (let c = c1; c < c1 + n; c++) {
          if (c === 7 || c === 8 || c === COL_PACK) continue;
          try { sheet.getRange(row, c).setNumberFormat('@'); } catch (e) { /* abaikan */ }
        }
        rng.setValues([vals]);
      } catch (e) {
        const names = [];
        for (let c = c1; c < c1 + n; c++) names.push(HEADERS[c - 1]);
        throw new Error('Sheet menolak perubahan pada kolom ' + names.join(', ') + ' (baris ' + row + '): ' + e.message +
          ' Cek proteksi sel atau validasi data di kolom itu.');
      }
      i = j + 1;
    }
    SpreadsheetApp.flush();
    return 'Data diperbarui.';
  } finally {
    unlock_(lock);
  }
}

// ================= 6. Hapus data =================
function deleteData(rowIndex, tk, mode) {
  needAdmin_(mode);
  const lock = lock_();
  try {
    const sheet = getJawabanSheet_(false);
    if (!sheet) throw new Error('Sheet "' + SHEET_JAWABAN + '" belum ada.');
    const row = assertRow_(sheet, rowIndex, tk);
    sheet.deleteRow(row);
    return 'Data dihapus.';
  } finally {
    unlock_(lock);
  }
}

// ================= Alat bantu (jalankan dari editor Apps Script) =================
// Jalankan SEKALI: membuang nomor urut pada data lama di kolom Posisi (K) dan QC (L) di sheet jawaban.
function hapusNomorUrutLama() {
  const sheet = getJawabanSheet_(false);
  if (!sheet || sheet.getLastRow() < 2) { Logger.log('Tidak ada data.'); return; }
  const n = sheet.getLastRow() - 1;
  const rng = sheet.getRange(2, 11, n, 2);
  const vals = rng.getDisplayValues();
  let changed = 0;
  const out = vals.map(function (r) {
    const a = stripNum_(r[0]), b = stripNum_(r[1]);
    if (a !== r[0] || b !== r[1]) changed++;
    return [a, b];
  });
  rng.setNumberFormat('@');
  rng.setValues(out);
  Logger.log('Selesai. Baris yang diperbaiki: ' + changed + ' dari ' + n);
}

// Opsional, jalankan SEKALI dari editor Apps Script: membuat sheet "Plan" beserta judul kolomnya jika belum ada.
// Jika sheet "Plan" sudah ada, tidak ada yang diubah (isinya aman).
function siapkanSheetPlan() {
  const ss = ss_();
  if (findSheet_(ss, SHEET_PLAN)) { Logger.log('Sheet "' + SHEET_PLAN + '" sudah ada, tidak diubah.'); return; }
  const sh = ss.insertSheet(SHEET_PLAN);
  const heads = ['KIKC', 'No Benang', 'Supplier', 'Warna', 'Mesin', 'Kg', 'Cone', 'Keterangan', 'Celup'];
  sh.getRange(1, 1, 1, heads.length).setValues([heads]).setFontWeight('bold').setBackground('#d9ead3');
  sh.setFrozenRows(1);
  Logger.log('Sheet "' + SHEET_PLAN + '" dibuat dengan judul kolom: ' + heads.join(' | '));
}

function tesKikc() {
  const ss = ss_();
  Logger.log('Spreadsheet: ' + ss.getName());
  Logger.log('Tab: ' + ss.getSheets().map(function (s) { return s.getName(); }).join(' | '));
  const r = getKikcData();
  if (r.counts) Logger.log('Dari WOD: ' + r.counts.wod + ' | Dari GRM (tambahan): ' + r.counts.grm + (r.warn ? ' | PERINGATAN: ' + r.warn : ''));
  if (r.error) {
    Logger.log('ERROR: ' + r.error);
  } else {
    Logger.log('Jumlah KIKC: ' + r.data.length);
    Logger.log('Contoh: ' + JSON.stringify(r.data.slice(0, 3)));
  }
}

// Ukur waktu simpan tanpa menyimpan: jalankan dari editor, lihat Log.
function tesKecepatanCariKikc() {
  const r = getKikcData();
  if (r.error || !r.data.length) { Logger.log('Tidak ada data KIKC.'); return; }
  const t0 = Date.now();
  const ref = lookupKikc_(r.data[r.data.length - 1].kikc);
  Logger.log('Cari KIKC terakhir: ' + (Date.now() - t0) + ' ms, ketemu: ' + !!ref);
}

// ================= Page 3: Kimia (RESEPDB) =================
// Membaca sheet hasil sinkron resep.gs di spreadsheet RESEPDB (konstanta RSP_ID_DB dari resep.gs, satu project yang sama). Hanya baca.
//   resep = sheet RESEP | conf = sheet C.dbb (lot Confirmed) | kamus = sheet Kamus. Baris 1 = judul kolom; kolom pertama = KIKC.
const KIMIA_SHEETS = { bon: 'WODMETA', resep: 'RESEP', conf: 'C.dbb', kamus: 'Kamus', booking: 'Booking', open: 'WODMETA', mutasi: 'MUTASI', kritikal: 'Kritikal', cek: 'WODMETA', erp: 'StockBalance', fin: 'WODMETA' };   // open = langsung dari WODMETA (status_bon = OPEN), bukan sheet RESEPDB
function getKimia(which, force) {
  try {
    which = str_(which).toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(KIMIA_SHEETS, which)) throw new Error('Daftar Kimia tidak dikenal: ' + which);
    if (typeof RSP_ID_DB === 'undefined') throw new Error('File resep.gs belum ada di project Apps Script ini (konstanta RSP_ID_DB tidak ditemukan).');
    const ck = 'kim_' + which + (which === 'mutasi' ? '4' : (which === 'resep' || which === 'conf' || which === 'open' || which === 'booking') ? 'c' : '');
    if (!force) { const hit = listCacheGet_(ck); if (hit) return hit; }
    if (which === 'open' || which === 'conf') {   // Lot Opened / Lot Confirmed dibaca langsung dari WODMETA (tanpa menunggu sinkron C.dbb)
      let ro = null;
      try { ro = which === 'open' ? kimiaOpen_() : kimiaConf_(); } catch (eW) { if (which === 'open') throw eW; ro = null; }
      if (ro) { listCachePut_(ck, ro, 90); return ro; }
    }
    if (which === 'bon') { const rb = kimiaBon_(); listCachePut_(ck, rb, 90); return rb; }
    if (which === 'fin') { const rf = kimiaFin_(); listCachePut_(ck, rf, 90); return rf; }
    if (which === 'erp') { const re = kimiaErp_(); listCachePut_(ck, re, 300); return re; }
    if (which === 'cek') { const rc = kimiaCekLots_(); listCachePut_(ck, rc, 120); return rc; }
    if (which === 'kritikal') { const rk = kimiaKritikal_(); listCachePut_(ck, rk, 120); return rk; }
    if (which === 'mutasi') { const rm = kimiaMutasi_(); listCachePut_(ck, rm, 300); return rm; }
    const sh = SpreadsheetApp.openById(RSP_ID_DB).getSheetByName(KIMIA_SHEETS[which]);
    if (!sh) throw new Error('Sheet "' + KIMIA_SHEETS[which] + '" tidak ditemukan di RESEPDB.');
    const v = sh.getLastRow() ? sh.getDataRange().getDisplayValues() : [];
    const headers = v.length ? v[0].map(function (x, i) { return str_(x).replace(/\s+/g, ' ').trim() || ('KOLOM ' + (i + 1)); }) : [];
    const rows = v.slice(1).map(function (r) { return r.map(function (x) { return str_(x).trim(); }); }).filter(function (r) { return r.some(function (x) { return x; }); });
    const res = { success: true, headers: headers, rows: rows, total: rows.length, name: KIMIA_SHEETS[which] };
    try { res.syncAt = PropertiesService.getScriptProperties().getProperty('rspSyncAt') || ''; } catch (eP) { res.syncAt = ''; }
    if (which === 'booking') kimiaBookingVirtual_(res);
    if (which === 'conf') kimiaTanggalWod_(res);
    if (which === 'resep') {
      // Kode Resep lengkap: sheet "Query result" (kolom Dye Rec No), dicocokkan lewat no bon atau awalan unik; RESEP hasil sinkron lama masih terpotong
      try {
        if (typeof rspQueryKode_ === 'function') {
          const qk = rspQueryKode_(SpreadsheetApp.openById(RSP_ID_DB));
          if (qk.semua.length) res.rows = res.rows.map(function (r) { const k = rspPilihKode_(qk, r[1], r[2]); if (k === r[2]) return r; const c = r.slice(); c[2] = k; return c; });
        }
      } catch (eQ) { /* kode apa adanya */ }
      // Color dibaca dari kode resep: AH08AH10A011 -> A.H.10.A (huruf 5-6 = kode warna, 7-8 = angka, 9 = huruf); jika kode tidak sesuai pola, dipakai Color dari WODMETA
      let clw = {}; try { clw = kimiaWodmeta_().clr || {}; } catch (eC0) { clw = {}; }
      res.headers = res.headers.concat(['Color']);
      res.rows = res.rows.map(function (r) {
        const m = String(r[2]).toUpperCase().replace(/[^A-Z0-9]/g, '').match(/^[A-Z]{2}\d{2}([A-Z])([A-Z])(\d{2})([A-Z])/);
        const col = m ? m[1] + '.' + m[2] + '.' + m[3] + '.' + m[4] : (clw[String(r[0]).toUpperCase().replace(/[^A-Z0-9]/g, '')] || '');
        return r.concat([col]);
      });

      try { const tg = kimiaRspTgl_(), kcz = function (x) { return String(x).toUpperCase().replace(/[^A-Z0-9]/g, ''); }; res.headers = res.headers.concat(['Tgl Entry']); res.rows = res.rows.map(function (r) { return r.concat([tg[kcz(r[0]) + '|' + kcz(r[1])] || tg[kcz(r[0])] || '']); }); } catch (eT) { /* tanpa Tgl Entry */ } }
    listCachePut_(ck, res, 120);
    return res;
  } catch (e) {
    return { error: e.message };
  }
}

// Tanggal entry resep: sheet RSP (RESEPDB) kolom J "ENTRYDATE,D". Peta 'KIKC|NO BON' -> dd/MM/yyyy (dan 'KIKC' saja sebagai cadangan). Cache 10 menit.
function kimiaRspTgl_() {
  const hit = listCacheGet_('rsptgl1');
  if (hit && hit.m) return hit.m;
  let sh = null;
  [RSP_ID_DB, typeof RSP_ID_WODMETA !== 'undefined' ? RSP_ID_WODMETA : '', typeof RSP_ID_KAMUS !== 'undefined' ? RSP_ID_KAMUS : ''].forEach(function (id) {   // sheet RSP: RESEPDB dulu, lalu spreadsheet lain di project
    if (sh || !id) return;
    try { sh = SpreadsheetApp.openById(id).getSheetByName('RSP'); } catch (e) { sh = null; }
  });
  const m = {};
  if (sh && sh.getLastRow() > 1) {
    const n = sh.getLastRow() - 1, tz = sh.getParent().getSpreadsheetTimeZone();
    const v = sh.getRange(2, 2, n, 9).getDisplayValues(), raw = sh.getRange(2, 10, n, 1).getValues();   // kolom B..J; J = ENTRYDATE,D
    const kcz = function (x) { return String(x).toUpperCase().replace(/[^A-Z0-9]/g, ''); };
    for (let i = 0; i < n; i++) {
      const k = kcz(v[i][0]);
      if (!k) continue;
      const d = fmtDmy_(raw[i][0], v[i][8], tz, false);
      if (!d) continue;
      const kb = k + '|' + kcz(v[i][4]);   // kolom F = no bon
      if (!m[kb]) m[kb] = d;
      if (!m[k]) m[k] = d;
    }
  }
  listCachePut_('rsptgl1', { m: m }, 600);
  return m;
}

// WODMETA (spreadsheet RPH, kolom B = KIKC, C = Tanggal WOD, I/J = recipe/no bon, L = status_bon). Dibaca langsung; hasil di-cache 10 menit.
// Hasil: { tgl: {KIKC ringkas: tanggal}, headers, open: [baris OPEN] }. Tanggal hanya disimpan untuk baris Confirmed / Open.
function kimiaWodmeta_() {
  const hit = listCacheGet_('kimwm');
  if (hit && hit.tgl && hit.conf && hit.clr && hit.cn && hit.fin && hit.bons) return hit;
  const src = SpreadsheetApp.openById(RSP_ID_WODMETA).getSheetByName('WODMETA');
  if (!src) throw new Error('Sheet "WODMETA" tidak ditemukan.');
  const v = src.getLastRow() ? src.getDataRange().getDisplayValues() : [];
  const kc = function (x) { return String(x).toUpperCase().replace(/[^A-Z0-9]/g, ''); };
  const cols = [1, 8, 9, 11];
  const headers = v.length ? cols.map(function (i) { return str_(v[0][i]).replace(/\s+/g, ' ').trim(); }).concat(['Tanggal WOD', 'Color']) : [];
  const tgl = {}, open = [], conf = [], clr = {}, cn = [], fin = [], bons = [];
  let iCone = 5;   // kolom F "cone_type_desc"
  if (v.length) { const hh = v[0].map(function (x) { return str_(x).toLowerCase().replace(/[^a-z0-9]/g, ''); }).indexOf('conetypedesc'); if (hh >= 0) iCone = hh; }
  v.slice(1).forEach(function (r) {
    const st = str_(r[11]).trim().toLowerCase();
    if (st === 'canceled' || st === 'cancelled') { const cb = str_(r[9]).trim(); if (cb) cn.push(cb); if (str_(r[1]).trim() && cb) bons.push([str_(r[1]).trim(), str_(r[8]).trim(), cb, 'Canceled']); return; }   // bon Canceled: dipakai untuk mengecualikan resepnya di Rencana
    if (/^fin/.test(st)) {   // status bon Finish: sementara hanya cone_type_desc selain PIDANG (lot Pidang punya perlakuan khusus: satu lot bisa lebih dari satu warna / bon)
      if (str_(r[1]).trim() === '') return;
      const ct = str_(r[iCone]).trim();
      if (ct.toUpperCase().indexOf('PIDANG') >= 0) return;
      fin.push(cols.map(function (i) { return str_(r[i]).trim(); }).concat([str_(r[2]).trim(), str_(r[4]).trim(), ct]));
      return;
    }
    if (str_(r[1]).trim() === '' || (st !== 'confirmed' && st !== 'open')) return;
    const k = kc(r[1]), d = str_(r[2]).trim();
    if (d && !tgl[k]) tgl[k] = d;
    const cc = str_(r[4]).trim();   // kolom E = color_code
    if (cc && !clr[k]) clr[k] = cc;
    const rowX = cols.map(function (i) { return str_(r[i]).trim(); }).concat([d, cc]);
    if (st === 'open') open.push(rowX); else { conf.push(rowX); if (str_(r[9]).trim()) bons.push([str_(r[1]).trim(), str_(r[8]).trim(), str_(r[9]).trim(), 'Confirmed']); }
  });
  const res = { tgl: tgl, headers: headers, open: open, conf: conf, clr: clr, cn: cn, fin: fin, bons: bons };
  listCachePut_('kimwm', res, 90);
  return res;
}
// Tab Lot Confirmed: kolom VIRTUAL Tanggal WOD (WODMETA kolom C, dicocokkan lewat KIKC)
function kimiaTanggalWod_(res) {
  let w = null;
  try { w = kimiaWodmeta_(); } catch (e) { w = null; }
  const kc = function (x) { return String(x).toUpperCase().replace(/[^A-Z0-9]/g, ''); };
  res.headers = res.headers.slice(0, 4).concat(['Tanggal WOD']);
  res.rows = res.rows.map(function (r) { return r.slice(0, 4).concat([w && w.tgl[kc(r[0])] ? w.tgl[kc(r[0])] : '']); });
}
// Tab Lot Confirmed: baris WODMETA dengan status_bon (kolom L) = Confirmed (urutan sheet WODMETA), kolom sama seperti C.dbb + Tanggal WOD
function kimiaConf_() {
  const w = kimiaWodmeta_();
  return { success: true, headers: w.headers, rows: w.conf, total: w.conf.length, name: 'WODMETA (Confirmed)', cancel: w.cn || [] };
}
// Tab Lot Finish: bon berstatus Finish (kolom L), cone_type_desc (kolom F) bukan PIDANG; kolom sama seperti Lot Opened + Cone Type
// Input Kimia: semua bon Confirmed dan Canceled per KIKC (KIKC, kode resep, no bon, status)
function kimiaBon_() {
  const w = kimiaWodmeta_();
  return { success: true, headers: ['KIKC', 'RECIPE', 'NO DBB', 'STATUS'], rows: w.bons, total: w.bons.length, name: 'WODMETA (Bon)' };
}
function kimiaFin_() {
  const w = kimiaWodmeta_();
  return { success: true, headers: w.headers.concat(['Cone Type']), rows: w.fin, total: w.fin.length, name: 'WODMETA (Finish)' };
}
// Tab Lot Opened: lot di WODMETA dengan status_bon (kolom L) = OPEN; kolom sama seperti Lot Confirmed
function kimiaOpen_() {
  const w = kimiaWodmeta_();
  return { success: true, headers: w.headers, rows: w.open, total: w.open.length, name: 'WODMETA (OPEN)' };
}

// Nama item yang sama tetapi ditulis beda antar sumber (Kritikal, Booking, Booked, Mutasi, Kamus). Pasangan [varian, nama baku]; huruf besar/kecil, spasi dan tanda baca diabaikan.
const KIMIA_ALIAS = [['LABS', 'ECONAT LABS'], ['DISPANYL RED WR', 'DISPANYL RED W-R'], ['ERANAFTOL ASG', 'ERANAFTOL AS-G']];
const KIMIA_ALIAS_SIG_ = (function () { const m = {}; KIMIA_ALIAS.forEach(function (p) { const c = String(p[1]).toUpperCase().replace(/[^A-Z0-9]/g, ''); m[String(p[0]).toUpperCase().replace(/[^A-Z0-9]/g, '')] = c; m[c] = c; }); return m; })();
function kimiaSig_(x) { const s = String(x == null ? '' : x).toUpperCase().replace(/[^A-Z0-9]/g, ''); return KIMIA_ALIAS_SIG_[s] || s; }
// Tab Booking: tambah kolom VIRTUAL (tidak ada di sheet): Kode Entry = sheet Kamus kolom A, Kode Kimia = Kamus kolom B (dicocokkan menurut nama kimia = Kamus kolom C),
// Lot = jumlah KIKC per item (dihitung resep.gs saat Hitung Booking, disimpan di Script Properties 'bookingLot').
function kimiaBookingVirtual_(res) {
  const norm = function (v) { return kimiaSig_(v); };
  const cut = res.headers.findIndex(function (h) { return /^booking \(kg\)$/i.test(h); });
  if (cut >= 0) { res.headers = res.headers.slice(0, cut + 1); res.rows = res.rows.map(function (r) { return r.slice(0, cut + 1); }); }   // kolom tambahan lama di sheet diabaikan
  const iItem = res.headers.findIndex(function (h) { return /^item$/i.test(h); });
  // Item yang ada di resep tetapi tidak terdaftar di kolom Item sheet Booking (hasil Hitung Booking, Script Properties 'bookingExtra') ikut ditampilkan
  try {
    const ex = JSON.parse(PropertiesService.getScriptProperties().getProperty('bookingExtra') || '{}');
    const iB = res.headers.findIndex(function (h) { return /^booking$/i.test(h); }), iK = res.headers.findIndex(function (h) { return /^booking \(kg\)$/i.test(h); });
    if (iItem >= 0 && iB >= 0) {
      const ada = {}; res.rows.forEach(function (r) { ada[norm(r[iItem])] = 1; });
      const w = res.headers.length;
      Object.keys(ex).forEach(function (k) {
        if (ada[k]) return;
        const r = []; for (let i = 0; i < w; i++) r.push('');
        r[iItem] = k; r[iB] = String(ex[k]).replace('.', ','); if (iK >= 0) r[iK] = String(Math.round(ex[k] * 10) / 10000).replace('.', ',');
        res.rows.push(r);
      });
    }
  } catch (eX) { /* abaikan */ }
  // Satu item satu baris: nama item sama (tanpa membedakan huruf/spasi) digabung, baris yang paling lengkap isinya yang dipertahankan
  if (iItem >= 0) {
    const best = {}, order = [];
    res.rows.forEach(function (r) {
      const k = norm(r[iItem]);
      if (!k) { order.push(r); return; }
      const fill = r.filter(function (c) { return String(c).trim() !== ''; }).length;
      if (!best[k]) { best[k] = { r: r, n: fill }; order.push(best[k]); }
      else if (fill > best[k].n) { best[k].r = r; best[k].n = fill; }
    });
    res.rows = order.map(function (o) { return Array.isArray(o) ? o : o.r; });
  }
  const ka = {}, kb = {};
  try {
    const ks = SpreadsheetApp.openById(RSP_ID_DB).getSheetByName('Kamus');
    if (ks && ks.getLastRow() > 1) ks.getDataRange().getValues().slice(1).forEach(function (r) {
      const n = norm(r[2]); if (!n) return;
      const a = String(r[0]).trim(), b = String(r[1]).trim();
      if (a) { ka[n] = ka[n] || []; if (ka[n].indexOf(a) < 0) ka[n].push(a); }
      if (b) { kb[n] = kb[n] || []; if (kb[n].indexOf(b) < 0) kb[n].push(b); }
    });
  } catch (e) { /* tanpa kode: kolom kosong */ }
  let lot = {}, lotN = {};
  try { lot = kimiaLotMap_(); lotN = kimiaLotMap_.lot || {}; } catch (e2) { lot = {}; }
  if (!Object.keys(lot).length) { try { lot = JSON.parse(PropertiesService.getScriptProperties().getProperty('bookingLot') || '{}'); } catch (e3) { lot = {}; } }
  res.headers = res.headers.concat(['Kode Entry', 'Kode Kimia', 'Lot', 'Jumlah Lot']);
  res.rows = res.rows.map(function (r) {
    const n = iItem >= 0 ? norm(r[iItem]) : '';
    return r.concat([(ka[n] || []).slice(0, 3).join(', '), (kb[n] || []).slice(0, 3).join(', '), lot[n] ? String(lot[n]) : '', lotN[n] ? String(lotN[n]) : '']);
  });
  // Sumber angka Booking: sheet "Booked" (RESEPDB). Jumlah Bon <- kolom jumlah bon, Jumlah Lot <- kolom jumlah lot, Booking (gram) = kolom BOOKED_KOLOM_BOOKING x 1000, Booking (kg) = kolom itu.
  // Item yang tidak ada di Booked dibiarkan; item Booked dengan nilai > 0 yang belum ada di sheet Booking ditambahkan. Kolom lain tidak berubah.
  try {
    const sb = SpreadsheetApp.openById(RSP_ID_DB).getSheets().filter(function (s) { return s.getName().trim().toLowerCase() === 'booked'; })[0];
    if (sb) {
      const bv = bookedRows_(sb);
      const bh = bv[0].map(bookedNorm_);
      const cI = bookedCol_(bh, 'item desc', /^item ?desc/, 2), cV = bookedCol_(bh, BOOKED_KOLOM_BOOKING, null, BOOKED_KOLOM_BOOKING === 'booking' ? 8 : 6);
      const pilih = function (re) { const c = bh.map(function (h, i) { return re.test(h) ? i : -1; }).filter(function (i) { return i >= 0; }); const j = c.filter(function (i) { return /jumlah|jml|\u2211/.test(bh[i]); }); return j.length ? j[0] : (c.length ? c[0] : -1); };
      const cBon = pilih(/bon/), cLot = pilih(/\blot\b/);
      const hI = res.headers.findIndex(function (h) { return /^item$/i.test(h); }), hB = res.headers.findIndex(function (h) { return /^booking$/i.test(h); }),
        hK = res.headers.findIndex(function (h) { return /^booking \(kg\)$/i.test(h); }), hL = res.headers.findIndex(function (h) { return /^lot$/i.test(h); }), hJ = res.headers.findIndex(function (h) { return /^jumlah lot$/i.test(h); }),
        hE = res.headers.findIndex(function (h) { return /^kode entry$/i.test(h); }), hC = res.headers.findIndex(function (h) { return /^kode kimia$/i.test(h); });
      if (cI >= 0 && cV >= 0 && hI >= 0 && hB >= 0) {
        const sk = function (x) { return kimiaSig_(x); };
        const nm = function (x) { if (typeof x === 'number') return x; const s = String(x == null ? '' : x).trim(); if (!s) return NaN; const n = parseFloat(s.replace(/[^\d.,\-]/g, '').replace(/\./g, '').replace(',', '.')); return isNaN(n) ? NaN : n; };
        const map = {}; for (let r = 1; r < bv.length; r++) { const kk = sk(bv[r][cI]); if (kk && !(kk in map)) map[kk] = { row: bv[r], nama: String(bv[r][cI]).replace(/\s+/g, ' ').trim() }; }
        const ada = {}, put = function (r, src) {
          const v = nm(src[cV]); if (isNaN(v)) return;
          r[hB] = String(Math.round(v * 1000 * 10) / 10).replace('.', ','); if (hK >= 0) r[hK] = String(Math.round(v * 10000) / 10000).replace('.', ',');
          if (hL >= 0 && cBon >= 0 && !isNaN(nm(src[cBon]))) r[hL] = String(Math.round(nm(src[cBon])));
          if (hJ >= 0 && cLot >= 0 && !isNaN(nm(src[cLot]))) r[hJ] = String(Math.round(nm(src[cLot])));
        };
        res.rows.forEach(function (r) { const kk = sk(r[hI]); ada[kk] = 1; if (map[kk]) put(r, map[kk].row); });
        Object.keys(map).forEach(function (kk) {
          if (ada[kk] || /^TOTAL/.test(kk)) return;
          const v = nm(map[kk].row[cV]); if (!(v > 0)) return;
          const r = []; for (let i = 0; i < res.headers.length; i++) r.push('');
          r[hI] = map[kk].nama; const n = norm(map[kk].nama);
          if (hE >= 0) r[hE] = (ka[n] || []).slice(0, 3).join(', '); if (hC >= 0) r[hC] = (kb[n] || []).slice(0, 3).join(', ');
          put(r, map[kk].row); res.rows.push(r);
        });
        res.bookedOn = true;
      }
    }
  } catch (eBkd) { res.bookedErr = eBkd.message; }
}
// Sheet "Booked": lewati baris judul/kosong di atas, header = baris (dalam 10 baris pertama) yang paling banyak cocok dengan nama kolom yang dikenal
function bookedRows_(sb) {
  const bv = sb.getDataRange().getValues(), want = ['itemdesc', 'itemcode', 'qoh1', 'booking', 'realisasitoday', 'afs1'];
  let best = 0, bs = -1;
  for (let i = 0; i < Math.min(10, bv.length); i++) {
    const sc = bv[i].filter(function (x) { return want.indexOf(String(x).toLowerCase().replace(/[^a-z0-9]/g, '')) >= 0; }).length;
    if (sc > bs) { bs = sc; best = i; }
  }
  return bv.slice(best);
}
function bookedNorm_(x) { return String(x).replace(/[_\s]+/g, ' ').trim().toLowerCase(); }
function bookedCol_(bh, name, re, letter) {   // kolom menurut judul (spasi diabaikan), cadangan: pola, lalu posisi huruf kolom
  const cp = function (h) { return String(h).replace(/ /g, ''); }, w = cp(name);
  let i = bh.findIndex(function (h) { return cp(h) === w; });
  if (i < 0 && re) i = bh.findIndex(function (h) { return re.test(h); });
  return i >= 0 ? i : (letter >= 0 && letter < bh.length ? letter : -1);
}
// Kolom sheet "Booked" untuk angka BOOKING di tab Booking. Dipakai 'booking' (kolom Booking). Bila memang harus kolom Qoh 1, ubah menjadi 'qoh 1'.
const BOOKED_KOLOM_BOOKING = 'booking';

// Jumlah BON per item kimia (bukan KIKC): banyaknya bon (NO DBB) BERBEDA di sheet C.dbb (lot Confirmed) yang resepnya (sheet RESEP) memakai item itu.
// Lot C.dbb dicocokkan ke RESEP lewat KIKC + kode resep (awalan boleh beda panjang) + no bon; bila no bon tidak cocok cukup KIKC + kode resep. Hasil di-cache 10 menit.
function kimiaLotMap_() {
  const hit = listCacheGet_('kimlot');
  if (hit && hit.m && hit.l) { kimiaLotMap_.lot = hit.l; return hit.m; }
  const ss = SpreadsheetApp.openById(RSP_ID_DB);
  const kc = function (v) { return String(v).toUpperCase().replace(/[^A-Z0-9]/g, ''); };
  const nm = function (v) { return kimiaSig_(v); };
  const sama = function (x, y) { return x !== '' && y !== '' && (x === y || x.indexOf(y) === 0 || y.indexOf(x) === 0); };
  let cdbb = [];
  try { cdbb = kimiaWodmeta_().conf.map(function (r) { return [r[0], r[1], r[2]]; }).filter(function (r) { return String(r[0]).trim() !== ''; }); } catch (eW) { cdbb = []; }
  if (!cdbb.length) cdbb = ss.getSheetByName('C.dbb').getDataRange().getValues().slice(1).filter(function (r) { return String(r[0]).trim() !== ''; });
  const resep = ss.getSheetByName('RESEP').getDataRange().getValues().slice(1);
  const byK = {};
  resep.forEach(function (r, i) { const k = kc(r[0]); (byK[k] = byK[k] || []).push(i); });
  const pakai = {}, seen = {};
  cdbb.forEach(function (r) {
    const a = kc(r[0]), c = kc(r[1]), b = kc(r[2]), key = a + '|' + c + '|' + b;
    if (seen[key]) return;
    seen[key] = 1;
    const kand = (byK[a] || []).filter(function (i) { return sama(kc(resep[i][2]), c); });
    const tepat = kand.filter(function (i) { return kc(resep[i][1]) === b; });
    (tepat.length ? tepat : kand).forEach(function (i) { if (!pakai[i]) pakai[i] = a + '|' + c + '|' + b; });   // nilai = kunci bon (KIKC|recipe|no bon)
  });
  const per = {};
  Object.keys(pakai).forEach(function (i) {
    const item = nm(resep[i][4]);
    if (!item) return;
    (per[item] = per[item] || {})[pakai[i]] = 1;   // hitung BON (NO DBB) berbeda, bukan KIKC: satu KIKC bisa punya beberapa bon Confirmed
  });
  const m = {}, l = {};
  Object.keys(per).forEach(function (k) { const ks = Object.keys(per[k]); m[k] = ks.length; const u = {}; ks.forEach(function (x) { u[x.split('|')[0]] = 1; }); l[k] = Object.keys(u).length; });   // m = jumlah BON, l = jumlah LOT (KIKC)
  kimiaLotMap_.lot = l;
  listCachePut_('kimlot', { m: m, l: l }, 120);
  return m;
}

// Tombol di Page 3 (hanya Admin): semua = true menjalankan sinkron lengkap (Kamus, C.dbb, RESEP, Booking), selain itu hanya hitung Booking.
function hitungBooking(mode, semua) {
  needAdmin_(mode);
  if (typeof rspSyncBooking !== 'function') throw new Error('File resep.gs belum ada di project Apps Script ini.');
  if (!bgLock_('rsp', 15000, 330000)) throw new Error('Server sedang sibuk melayani pengguna lain. Coba lagi beberapa detik lagi.');
  let res = null;
  try {
    if (semua === true || semua === 'true') { rspSyncAll(); res = { semua: true }; }
    else { if (typeof rspSyncWodmeta === 'function') rspSyncWodmeta(); res = rspSyncBooking() || {}; }   // C.dbb (kecil) disegarkan dulu agar Booking memakai lot Confirmed terbaru
  } finally {
    bgUnlock_('rsp');
  }
  Object.keys(KIMIA_SHEETS).forEach(function (k) { try { CacheService.getScriptCache().remove(LIST_PREFIX + 'kim_' + k + '_n'); } catch (e) { /* abaikan */ } });
  try { CacheService.getScriptCache().remove(LIST_PREFIX + 'kimlot_n'); } catch (e) { /* abaikan */ }
  try { CacheService.getScriptCache().remove(LIST_PREFIX + 'kimwm_n'); } catch (e) { /* abaikan */ }
  return { success: true, item: res.item, terisi: res.terisi, lot: res.lot, lotCocok: res.lotCocok, baris: res.baris, tanpaItem: res.tanpaItem || [], contoh: res.contoh || '', versi: res.versi || '', semua: !!res.semua };
}



// ---- Melengkapi data WIP yang diinput saat sumber (WOD/RPH/GRM) belum diperbarui ----
// Baris di sheet Jawaban yang NO BENANG / WARNA / MESIN / KG / CONE / KET KIKC-nya masih kosong (atau KIKC-nya bukan huruf besar) dicocokkan lagi
// ke WOD, lalu RPH, lalu GRM (tanpa membedakan huruf besar/kecil). Hanya sel KOSONG yang diisi (isi yang sudah ada tidak diubah);
// KIKC yang ditemukan di sumber ditulis ulang persis seperti di sumber (mis. Oon26L071 -> OON26L071).
// Dipanggil otomatis setelah sinkron WOD/RPH, atau jalankan lengkapiWip() dari editor Apps Script. Pasang pemicu berkala: pasangPemicuLengkapiWip().

// Peta referensi per KIKC (kunci = huruf besar) dari WOD -> RPH -> GRM. want (opsional) = {KIKC: 1} membatasi isi peta.
// WOD/GRM: baris pertama yang cocok dipakai; RPH: baris paling bawah. Sumber yang lebih awal tidak ditimpa sumber berikutnya.
function bulkRefs_(want) {
  const refs = Object.create(null);
  const grab = function (rows, mapFn, src, lastWins) {
    rows.forEach(function (r) {
      const it = mapFn(r), k = normKikc_(it.kikc);
      if (!k || (want && !want[k])) return;
      if (refs[k] && !(refs[k].src === src && lastWins)) return;
      it.src = src; refs[k] = it;
    });
  };
  try {
    const w = getWodSheet_(), wl = w.getLastRow();
    if (wl >= 2) grab(w.getRange(2, WOD_FIRST_COL, wl - 1, WOD_WIDTH).getDisplayValues(), mapWod_, 'WOD', false);
  } catch (e1) { /* WOD gagal dibaca: lanjut */ }
  try {
    const rp = rphSheet_(SHEET_RPH);
    if (rp && rp.getLastRow() >= 2) {
      const c = rphCols_(rp);
      if (c) grab(rp.getRange(2, 1, rp.getLastRow() - 1, c.n).getDisplayValues(), function (r) { return mapRph_(r, c); }, 'RPH', true);
    }
  } catch (e2) { /* abaikan */ }
  try {
    const g = getGrmSheet_();
    if (g && g.getLastRow() >= 2) grab(g.getRange(2, GRM_FIRST_COL, g.getLastRow() - 1, GRM_WIDTH).getDisplayValues(), mapGrm_, 'GRM', false);
  } catch (e3) { /* abaikan */ }
  return refs;
}
function bulkRefsC_() { return cachedMap_('bulkref', 300, function () { return bulkRefs_(null); }); }   // dipakai tampilan tab Data sebagai cadangan kolom kosong
const LENGKAP_MAKS_BARIS = 4000;   // hanya baris paling baru yang diperiksa
function lengkapiWip(force) {
  try {
    const props = PropertiesService.getScriptProperties();
    const last = parseInt(props.getProperty('lengkapWipMs') || '0', 10);
    if (!force && Date.now() - last < 90000) return { success: true, skipped: true, diisi: 0 };
    const sheet = getJawabanSheet_(false);
    if (!sheet || sheet.getLastRow() < 2) return { success: true, diisi: 0, baris: 0 };
    const lastRow = sheet.getLastRow(), start = Math.max(2, lastRow - LENGKAP_MAKS_BARIS + 1), n = lastRow - start + 1;
    const need = function (blk) {   // indeks baris (0-based dalam blok) yang perlu diperiksa
      const out = [];
      for (let i = 0; i < blk.length; i++) {
        const k = str_(blk[i][0]).trim();
        if (!k) continue;
        const kosong = !str_(blk[i][1]).trim() || !str_(blk[i][2]).trim() || !str_(blk[i][3]).trim() || !str_(blk[i][4]).trim() || !str_(blk[i][5]).trim() || !str_(blk[i][12]).trim();
        if (kosong || k !== k.toUpperCase().replace(/\s+/g, ' ')) out.push(i);
      }
      return out;
    };
    // KIKC (C) .. CONE (H) = kolom 3..8; KET KIKC = kolom 15; dibaca sebagai blok C..O (13 kolom) agar satu kali baca
    let blk = sheet.getRange(start, 3, n, 13).getDisplayValues();
    let cand = need(blk);
    if (!cand.length) { props.setProperty('lengkapWipMs', String(Date.now())); return { success: true, diisi: 0, baris: 0 }; }
    const want = {};
    cand.forEach(function (i) { want[normKikc_(blk[i][0])] = 1; });
    const refs = bulkRefs_(want);
    // Tulis di dalam kunci, dengan membaca ulang blok agar tidak menimpa input yang baru masuk
    const lock = lock_();
    let diisi = 0, baris = 0;
    try {
      const lr2 = sheet.getLastRow(), st2 = Math.max(2, lr2 - LENGKAP_MAKS_BARIS + 1);
      blk = sheet.getRange(st2, 3, lr2 - st2 + 1, 13).getValues();
      cand = need(blk);
      cand.forEach(function (i) {
        const r = blk[i], ref = refs[normKikc_(r[0])];
        if (!ref) return;
        const row = st2 + i, vals = [r[0], r[1], r[2], r[3], r[4], r[5]];   // KIKC, NO BENANG, WARNA, MESIN, KG, CONE (nilai asli)
        let ch = false;
        if (ref.kikc && str_(r[0]) !== ref.kikc) { vals[0] = ref.kikc; ch = true; }
        const isi = function (j, v) { if (v && !str_(vals[j]).trim()) { vals[j] = v; diisi++; ch = true; } };
        isi(1, ref.noBenang); isi(2, ref.warna); isi(3, ref.mesin); isi(4, ref.kg); isi(5, ref.cone);
        if (ch) sheet.getRange(row, 3, 1, 6).setValues([vals]);
        if (ref.ketKikc && !str_(r[12]).trim()) { sheet.getRange(row, 15).setValue(ref.ketKikc); diisi++; ch = true; }
        if (ch) baris++;
      });
    } finally { unlock_(lock); }
    props.setProperty('lengkapWipMs', String(Date.now()));
    return { success: true, diisi: diisi, baris: baris };
  } catch (e) { return { success: false, error: String(e && e.message || e) }; }
}
// Pemicu berkala (tiap 10 menit) supaya data WIP otomatis dilengkapi walau aplikasi tidak sedang dibuka. Jalankan sekali dari editor.
function pasangPemicuLengkapiWip() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'lengkapiWipOtomatis') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('lengkapiWipOtomatis').timeBased().everyMinutes(10).create();
  return 'Pemicu terpasang: data WIP dilengkapi tiap 10 menit.';
}
function lengkapiWipOtomatis() { return lengkapiWip(true); }

// Dipanggil aplikasi saat dibuka dan saat tombol refresh ditekan: menyalin WOD dan RPH dari spreadsheet RPH (syncWodRph di resep.gs).
// Tanpa force, dilewati bila sinkron terakhir kurang dari 3 menit lalu atau sedang berjalan.
function sinkronWodRph(force) {
  try {
    const props = PropertiesService.getScriptProperties();
    const last = parseInt(props.getProperty('wodRphSyncMs') || '0', 10);
    if (!force && Date.now() - last < 180000) return { success: true, skipped: true };
    if (!bgLock_('rsp', force ? 20000 : 1500, 330000)) return { success: true, skipped: true };   // sinkron lain / Hitung Booking sedang berjalan
    let hasil;
    try {
      hasil = syncWodRph(force ? 270000 : 200000);
      props.setProperty('wodRphSyncMs', String(Date.now()));
    } finally { bgUnlock_('rsp'); }
    let lw = null;
    try { lw = lengkapiWip(true); } catch (eL) { /* abaikan */ }
    try {
      const keys = ['wod', 'shl_rph', 'supmap', 'sup2'].map(function (x) { return LIST_PREFIX + x + '_n'; });
      CacheService.getScriptCache().removeAll(keys);
    } catch (e) { /* abaikan */ }
    const gagal = Object.keys(hasil).filter(function (n) { return String(hasil[n]).indexOf('GAGAL') === 0 || String(hasil[n]).indexOf('SEBAGIAN') === 0; }).map(function (n) { return n + ' ' + hasil[n]; });
    return { success: true, skipped: false, hasil: hasil, gagal: gagal.join('; '), lengkap: lw && lw.baris ? lw.baris : 0 };
  } catch (e) { return { success: false, error: String(e && e.message || e) }; }
}


// Booking ERP: spreadsheet StockBalance, kolom F "Booking". Sheet dipilih yang kolom F-nya berjudul Booking (cadangan: sheet pertama).
// Baris dicocokkan ke item lewat teks di kolom A..E (kode atau nama kimia, tanpa membedakan huruf besar/kecil); beberapa baris dengan kunci sama dijumlahkan.
// Hasil { idx: {KUNCI: angka}, unit: 'kg' | 'g' (menurut judul kolom F), n, sheet, hdr }.
const STOCKBAL_SS_ID = '1g4E5qDRWASNkHoGIfq1Ds2DIWq-VAMYSUfS_lEDSN_Q';   // spreadsheet "StockBalance"
function kimiaErp_() {
  const ss = SpreadsheetApp.openById(STOCKBAL_SS_ID);
  let sh = null, hr = 0, hdr = '';
  const sheets = ss.getSheets();
  for (let a = 0; a < sheets.length && !sh; a++) {
    const t = sheets[a];
    if (t.getLastRow() < 2 || t.getLastColumn() < 6) continue;
    const top = t.getRange(1, 1, Math.min(10, t.getLastRow()), 6).getDisplayValues();
    for (let i = 0; i < top.length; i++) { if (/booking/i.test(top[i][5])) { sh = t; hr = i + 1; hdr = str_(top[i][5]).trim(); break; } }
  }
  if (!sh) { sh = sheets[0]; hr = 1; hdr = sh && sh.getLastColumn() >= 6 ? str_(sh.getRange(1, 6).getDisplayValue()).trim() : ''; }
  const idx = {}, res = { success: true, headers: [], rows: [], idx: idx, unit: /\b(gram|gr)\b|\(g\)/i.test(hdr) ? 'g' : 'kg', n: 0, sheet: sh ? sh.getName() : '', hdr: hdr };
  const ERP_MAX_ROW = 315;   // hanya baris 1 sampai 315 StockBalance yang dibaca
  const lastRow = sh ? Math.min(sh.getLastRow(), ERP_MAX_ROW) : 0;
  if (!sh || lastRow <= hr) return res;
  const n = lastRow - hr;
  const txt = sh.getRange(hr + 1, 1, n, 5).getDisplayValues(), val = sh.getRange(hr + 1, 6, n, 1).getValues();
  const num = function (v) { if (typeof v === 'number') return v; const t = str_(v).trim(); if (!t) return 0; const x = parseFloat(t.indexOf(',') >= 0 ? t.replace(/\./g, '').replace(',', '.') : t); return isNaN(x) ? 0 : x; };
  res.det = [];   // rincian baris sumber (untuk klik sel Booking ERP): [nomor baris sheet, A..E, nilai kolom F]
  for (let i = 0; i < n; i++) {
    const v = num(val[i][0]);
    const seen = {};
    const lbl = txt[i].map(function (x) { return str_(x).replace(/\s+/g, ' ').trim(); }).join(' ');
    if (/^\s*(grand\s*)?(sub\s*)?total\b|\bjumlah\b\s*$/i.test(lbl) || /\btotal\b/i.test(str_(txt[i][0]) + ' ' + str_(txt[i][1]))) continue;   // baris total / subtotal tidak ikut dijumlahkan (menggandakan angka)
    if (res.det.length < 8000 && (v !== 0 || lbl)) res.det.push([hr + 1 + i].concat(txt[i].map(function (x) { return str_(x).replace(/\s+/g, ' ').trim(); })).concat([v]));
    for (let j = 0; j < 5; j++) {
      const k = str_(txt[i][j]).replace(/\s+/g, ' ').trim().toUpperCase();
      if (!k || k.length < 3 || /^[\d.,\-\s]+$/.test(k) || seen[k]) continue;
      seen[k] = 1;
      idx[k] = Math.round(((idx[k] || 0) + v) * 1000) / 1000;
    }
    res.n++;
  }
  return res;
}

// Tab Stock Mutasi Kimia (Page 3): sheet MUTASI di spreadsheet Kamus (RSP_ID_KAMUS). Stok Akhir = Awal + Pemasukan - Pemakaian - Return (gram).
// Angka sheet berformat Indonesia (titik ribuan, koma desimal). SELISIH = Akhir - rumus; BEDA = Awal bulan ini - Akhir bulan lalu (item sama).
function mutasiNum_(v) {
  if (typeof v === 'number') return v;
  let s = String(v == null ? '' : v).replace(/[^\d.,-]/g, '');
  if (!s) return 0;
  if (s.indexOf(',') > -1) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  const n = parseFloat(s);
  return isNaN(n) ? 0 : n;
}
function mutasiFmt_(n) {
  const neg = n < 0, a = Math.abs(Math.round(n * 100) / 100);
  const p = String(a).split('.');
  return (neg ? '-' : '') + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (p[1] ? ',' + p[1] : '');
}
function kimiaMutasi_() {
  const sh = SpreadsheetApp.openById(RSP_ID_KAMUS).getSheetByName('MUTASI');
  if (!sh) throw new Error('Sheet "MUTASI" tidak ditemukan di spreadsheet Kamus.');
  const v = sh.getDataRange().getValues();
  if (v.length < 2) return { success: true, headers: [], rows: [], total: 0, name: 'MUTASI' };
  const h = v[0].map(function (x) { return String(x).trim().toLowerCase(); });
  const c = function (n) { const i = h.indexOf(n); if (i < 0) throw new Error('Kolom "' + n + '" tidak ada di sheet MUTASI'); return i; };
  const I = { entry: c('kode.entry'), kode: c('kode.kimia'), nama: c('nama'), jenis: c('jenis'), awal: c('stock awal'), masuk: c('pemasukan'),
    pakai: c('pemakaian'), ret: c('return'), akhir: c('stock akhir'), per: c('periode'), cat: c('catatan') };
  const pKey = function (per) { const m = String(per).match(/(\d{1,2})-(\d{1,2})-(\d{4})/); return m ? m[3] + '-' + ('0' + m[2]).slice(-2) : ''; };
  const map = {};
  for (let r = 1; r < v.length; r++) {
    const x = v[r], nama = String(x[I.nama] || '').trim(), jn = String(x[I.jenis] || '').trim();
    if (!nama || /grand total/i.test(jn)) continue;
    const per = String(x[I.per] || '').trim(), p = pKey(per);
    if (!p) continue;
    const o = { idx: r, p: p, per: per, kode: String(x[I.kode] || '').trim(), entry: String(x[I.entry] || '').trim(), nama: nama, jenis: jn,
      awal: mutasiNum_(x[I.awal]), masuk: mutasiNum_(x[I.masuk]), pakai: mutasiNum_(x[I.pakai]), ret: mutasiNum_(x[I.ret]), akhir: mutasiNum_(x[I.akhir]),
      cat: String(x[I.cat] || '').trim() };
    o.act = o.awal + o.masuk + o.pakai + o.ret + o.akhir;
    const k = p + '|' + nama.toUpperCase();
    if (!map[k] || o.act > map[k].act) map[k] = o;   // salinan periode lama: simpan yang berisi data
  }
  const rows = Object.keys(map).map(function (k) { return map[k]; });
  const vote = function (f) {
    const t = {}, best = {};
    rows.forEach(function (o) { const n = o.nama.toUpperCase(); t[n] = t[n] || {}; if (o[f]) t[n][o[f]] = (t[n][o[f]] || 0) + 1; });
    Object.keys(t).forEach(function (n) { best[n] = Object.keys(t[n]).sort(function (a, b) { return t[n][b] - t[n][a]; })[0] || ''; });
    return best;
  };
  const bj = vote('jenis'), bk = vote('kode');
  rows.forEach(function (o) { const n = o.nama.toUpperCase(); o.jenis = bj[n] || o.jenis; o.kode = bk[n] || o.kode; });
  rows.sort(function (a, b) { return a.p < b.p ? -1 : a.p > b.p ? 1 : 0; });
  const prev = {};
  rows.forEach(function (o) {
    const n = o.nama.toUpperCase();
    o.sel = Math.round((o.akhir - (o.awal + o.masuk - o.pakai - o.ret)) * 100) / 100;
    o.beda = prev[n] === undefined ? null : Math.round((o.awal - prev[n]) * 100) / 100;
    prev[n] = o.akhir;
  });
  // urutan: periode terbaru di atas; di dalam periode dikelompokkan per JENIS (AUXILLIRIES dulu, lalu jenis lain menurut urutan pertama muncul di sheet), urutan baris sheet dipertahankan
  const base = function (o) { return o.jenis.toUpperCase().replace(/\s*\(.*$/, '').trim(); };   // "REACTIVE DYES (MCT)" dan "REACTIVE DYES (VS)" satu kelompok
  const jb = {}, js = {}; let nb = 1, ns = 1;
  rows.slice().sort(function (a, b) { return a.idx - b.idx; }).forEach(function (o) {
    const bs = base(o), j = o.jenis.toUpperCase();
    if (!(bs in jb)) jb[bs] = /^AUX/.test(bs) ? 0 : nb++;
    if (!(j in js)) js[j] = ns++;
  });
  rows.sort(function (a, b) {
    if (a.p !== b.p) return a.p < b.p ? 1 : -1;
    return (jb[base(a)] - jb[base(b)]) || (js[a.jenis.toUpperCase()] - js[b.jenis.toUpperCase()]) || (a.idx - b.idx);
  });
  const headers = ['PERIODE', 'KODE ENTRY', 'KODE KIMIA', 'NAMA', 'JENIS', 'UOM', 'STOCK AWAL', 'PEMASUKAN', 'PEMAKAIAN', 'RETURN', 'STOCK AKHIR'];
  const out = rows.map(function (o) {
    return [o.per, o.entry, o.kode, o.nama, o.jenis, 'gram', mutasiFmt_(o.awal), mutasiFmt_(o.masuk), mutasiFmt_(o.pakai), mutasiFmt_(o.ret), mutasiFmt_(o.akhir)];
  });
  return { success: true, headers: headers, rows: out, total: out.length, name: 'MUTASI', syncAt: '' };
}


// Tab Kritikal (Page 3): sheet "Kritikal" kolom A sampai K di spreadsheet MUTKIMYD. Baris 1 = judul kolom, baris 2 = tanggal + total (ditampilkan sebagai keterangan), data mulai baris 3.
// ID ditulis seperti yang diketik pengguna; huruf I besar / l kecil mudah tertukar, jadi beberapa kemungkinan dicoba. Bisa juga diisi lewat Script Property KRITIKAL_SS_ID.
const KRITIKAL_SS_IDS = ['1aNoqY6Iu5-9xWIj3DpRfTEQ-ilWn5DrAE5ScV_hYPdc', '1aNoqY6lu5-9xWIj3DpRfTEQ-iIWn5DrAE5ScV_hYPdc', '1aNoqY6Iu5-9xWIj3DpRfTEQ-iIWn5DrAE5ScV_hYPdc', '1aNoqY6lu5-9xWIj3DpRfTEQ-ilWn5DrAE5ScV_hYPdc'];
function kimiaKritikal_() {
  let ids = KRITIKAL_SS_IDS.slice();
  try { const p = PropertiesService.getScriptProperties().getProperty('KRITIKAL_SS_ID'); if (p) ids.unshift(p); } catch (e) { /* abaikan */ }
  let ss = null, err = '';
  for (let i = 0; i < ids.length && !ss; i++) { try { ss = SpreadsheetApp.openById(ids[i]); } catch (e) { err = e.message; } }
  if (!ss) throw new Error('Spreadsheet Kritikal tidak bisa dibuka (cek ID dan izin akses): ' + err);
  const sh = findSheet_(ss, 'Kritikal');
  if (!sh) throw new Error('Sheet "Kritikal" tidak ditemukan di spreadsheet ' + ss.getName() + '.');
  const clean = function (x) { return String(x == null ? '' : x).replace(/\s+/g, ' ').trim(); };
  const baca = function () {
    const lr = sh.getLastRow();
    if (lr < 1) return null;
    const v = sh.getRange(1, 1, lr, 11).getDisplayValues();
    const headers = v[0].map(function (x, i) { return clean(x) || ('KOLOM ' + (i + 1)); });
    const info = lr >= 2 ? [clean(v[1][0]), clean(v[1][1]) ? 'TOTAL ' + clean(v[1][1]) + ' ' + headers[1] : ''].filter(function (x) { return x; }).join(' \u00b7 ') : '';
    const rows = v.slice(2).map(function (r) { return r.map(clean); }).filter(function (r) { return r[0] !== ''; });
    return { v: v, headers: headers, info: info, rows: rows };
  };
  let d = baca();
  if (!d) return { success: true, headers: [], rows: [], total: 0, name: 'Kritikal', info: '' };
  // Item baru otomatis: item yang punya Booking (sheet Booking RESEPDB) tetapi namanya belum ada di kolom A sheet Kritikal ditambahkan di baris paling bawah.
  // Nama ditulis ke sheet bila diizinkan (rumus sheet yang ikut terisi akan terbaca); bila gagal menulis, baris tetap ditampilkan (virtual) dengan Booking dari tab Booking.
  let baru = [], tambahan = 0;
  try {
    const nk = function (x) { return kimiaSig_(x); };
    const bs = SpreadsheetApp.openById(RSP_ID_DB).getSheetByName('Booking');
    if (bs && bs.getLastRow() >= 2) {
      const bv = bs.getRange(2, 3, bs.getLastRow() - 1, 2).getValues();
      const bk = {}, nama = {};
      bv.forEach(function (r) {
        const k = nk(r[0]); if (!k) return;
        const g = typeof r[1] === 'number' ? r[1] : parseFloat(String(r[1]).replace(/\./g, '').replace(',', '.'));
        if (g > 0) { bk[k] = (bk[k] || 0) + g; nama[k] = clean(r[0]); }
      });
      const ada = {}; d.rows.forEach(function (r) { ada[nk(r[0])] = 1; });
      Object.keys(bk).forEach(function (k) { if (!ada[k] && !/^TOTAL/.test(k) && k !== nk(d.headers[0])) baru.push({ k: k, nama: nama[k], kg: bk[k] / 1000 }); });
      if (baru.length) {
        let lastA = 0; d.v.forEach(function (r, i) { if (clean(r[0]) !== '') lastA = i + 1; });
        try {
          sh.getRange(lastA + 1, 1, baru.length, 1).setValues(baru.map(function (x) { return [x.nama]; }));
          SpreadsheetApp.flush();
          const d2 = baca(); if (d2) { d = d2; tambahan = baru.length; }
        } catch (eW) { /* tidak boleh menulis: tampilkan virtual */ }
        const ada2 = {}; d.rows.forEach(function (r) { ada2[nk(r[0])] = 1; });
        const fi = function (re) { return d.headers.findIndex(function (h) { return re.test(h); }); };
        let idx = fi(/^BOOKING KIMIA DI ERP/i); if (idx < 0) idx = fi(/^BOOKING$/i);
        const iKg = fi(/^KG$/i), iAfs = fi(/^STOK GKD DIKURANGI BOOKING/i), iSisa = fi(/^SISA STOK/i), iGki = fi(/^STOK GKI/i);
        const kosong = function (x) { return /^[\s\-\u2013.,0]*$/.test(String(x == null ? '' : x)); };   // "", "-", "0", "0,00"
        const num = function (x) { const n = parseFloat(String(x).replace(/[^\d.,\-]/g, '').replace(/\./g, '').replace(',', '.')); return isNaN(n) ? 0 : n; };
        const fmt = function (n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); };
        // stok GKD item baru: STOCK AKHIR periode terbaru di sheet MUTASI (gram -> kg)
        const stok = {};
        try { kimiaMutasi_().rows.forEach(function (r) { const k = nk(r[3]); if (!(k in stok)) stok[k] = mutasiNum_(r[10]) / 1000; }); } catch (eM) { /* tanpa stok */ }
        baru.forEach(function (x) {
          let row = null;
          if (!ada2[x.k]) { row = []; for (let i = 0; i < 11; i++) row.push(''); row[0] = x.nama; d.rows.push(row); }
          else d.rows.forEach(function (r) { if (nk(r[0]) === x.k) row = r; });
          if (!row) return;
          if (idx >= 0 && kosong(row[idx])) row[idx] = fmt(x.kg);   // rumus sheet belum terisi: pakai Booking dari tab Booking
          if (iKg >= 0 && kosong(row[iKg]) && stok[x.k] > 0) row[iKg] = fmt(stok[x.k]);
          if (iAfs >= 0 && kosong(row[iAfs]) && iKg >= 0 && idx >= 0 && !kosong(row[iKg])) row[iAfs] = fmt(num(row[iKg]) - num(row[idx]));
          if (iSisa >= 0 && kosong(row[iSisa]) && iAfs >= 0 && !kosong(row[iAfs])) row[iSisa] = fmt(num(row[iAfs]) + (iGki >= 0 ? num(row[iGki]) : 0));
        });
      }
    }
  } catch (eB) { baru = []; }
  // KG (stok tersedia di GKD) mengacu pada STOCK AKHIR periode terbaru di tab Mutasi: sel KG yang kosong / "-" / 0 diisi dari sana (gram -> kg).
  // AFS (KG - Booking) dan Sisa Stok GKD+GKI ikut dihitung hanya bila selnya juga kosong; isi rumus sheet yang sudah ada tidak diubah.
  let dariMutasi = 0;
  try {
    const nk2 = function (x) { return kimiaSig_(x); };
    const fi2 = function (re) { return d.headers.findIndex(function (h) { return re.test(h); }); };
    const iKg = fi2(/^KG$/i), iAfs = fi2(/^STOK GKD DIKURANGI BOOKING/i), iSisa = fi2(/^SISA STOK/i), iGki = fi2(/^STOK GKI/i);
    let iBk = fi2(/^BOOKING KIMIA DI ERP/i); if (iBk < 0) iBk = fi2(/^BOOKING$/i);
    const kosong = function (x) { return /^[\s\-\u2013.,0]*$/.test(String(x == null ? '' : x)); };
    const num = function (x) { const n = parseFloat(String(x).replace(/[^\d.,\-]/g, '').replace(/\./g, '').replace(',', '.')); return isNaN(n) ? 0 : n; };
    const fmt = function (n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); };
    if (iKg >= 0) {
      const stok = {};
      kimiaMutasi_().rows.forEach(function (r) { const k = nk2(r[3]); if (!(k in stok)) stok[k] = mutasiNum_(r[10]) / 1000; });   // baris pertama per nama = periode terbaru
      const tot = nk2(d.headers[0]);
      d.rows.forEach(function (row) {
        const k = nk2(row[0]);
        if (!k || k === tot || /^TOTAL/.test(k) || !(stok[k] > 0) || !kosong(row[iKg])) return;
        row[iKg] = fmt(stok[k]); dariMutasi++;
        if (iAfs >= 0 && kosong(row[iAfs]) && iBk >= 0) row[iAfs] = fmt(stok[k] - num(row[iBk]));
        if (iSisa >= 0 && iAfs >= 0 && kosong(row[iSisa]) && !kosong(row[iAfs])) row[iSisa] = fmt(num(row[iAfs]) + (iGki >= 0 ? num(row[iGki]) : 0));
      });
    }
  } catch (eK) { /* tanpa pengisian dari Mutasi */ }
  // 1) Baris ganda (nama sama setelah spasi / tanda baca diabaikan, mis. "DESMOL P-100" dan "DESMOL P 100") digabung jadi satu: yang isinya paling lengkap dipakai, sel kosongnya dilengkapi dari baris lain.
  let gandaN = 0;
  try {
    const sk = function (x) { return kimiaSig_(x); };
    const totK = sk(d.headers[0]);
    const kosongG = function (x) { return /^[\s\-\u2013.,0]*$/.test(String(x == null ? '' : x)); };
    const isi = function (r) { return r.filter(function (c) { return !kosongG(c); }).length; };
    const seen = {}, out = [];
    d.rows.forEach(function (r) {
      const kk = sk(r[0]);
      if (!kk || kk === totK || /^TOTAL/.test(kk)) { out.push(r); return; }
      if (!(kk in seen)) { seen[kk] = out.length; out.push(r); return; }
      gandaN++;
      const cur = out[seen[kk]], pakai = isi(r) > isi(cur) ? r : cur, lain = pakai === r ? cur : r;
      pakai.forEach(function (c, i) { if (kosongG(c) && !kosongG(lain[i])) pakai[i] = lain[i]; });
      out[seen[kk]] = pakai;
    });
    d.rows = out;
  } catch (eG) { gandaN = 0; }
  // 2) Kolom BOOKING di sheet Kritikal masih kosong / "-" / 0 padahal item itu punya Booking di tab Booking: isi dari tab Booking (gram -> kg).
  let bkIsi = 0;
  try {
    const sk2 = function (x) { return kimiaSig_(x); };
    const fi4 = function (re) { return d.headers.findIndex(function (h) { return re.test(h); }); };
    let iBk4 = fi4(/^BOOKING KIMIA DI ERP/i); if (iBk4 < 0) iBk4 = fi4(/^BOOKING$/i);
    const iKg4 = fi4(/^KG$/i), iAfs4 = fi4(/^STOK GKD DIKURANGI BOOKING/i), iSisa4 = fi4(/^SISA STOK/i);
    const kosong4 = function (x) { return /^[\s\-\u2013.,0]*$/.test(String(x == null ? '' : x)); };
    const num4 = function (x) { const n = parseFloat(String(x).replace(/[^\d.,\-]/g, '').replace(/\./g, '').replace(',', '.')); return isNaN(n) ? 0 : n; };
    const fmt4 = function (n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); };
    const bs4 = SpreadsheetApp.openById(RSP_ID_DB).getSheetByName('Booking');
    if (iBk4 >= 0 && bs4 && bs4.getLastRow() >= 2) {
      const gm = {};
      bs4.getRange(2, 3, bs4.getLastRow() - 1, 2).getValues().forEach(function (r) {
        const kk = sk2(r[0]); if (!kk || /^TOTAL/.test(kk)) return;
        const g = typeof r[1] === 'number' ? r[1] : parseFloat(String(r[1]).replace(/\./g, '').replace(',', '.'));
        if (g > 0) gm[kk] = (gm[kk] || 0) + g;
      });
      const totK4 = sk2(d.headers[0]);
      d.rows.forEach(function (r) {
        const kk = sk2(r[0]);
        if (!kk || kk === totK4 || /^TOTAL/.test(kk) || !(gm[kk] > 0) || !kosong4(r[iBk4])) return;
        const bk = gm[kk] / 1000; r[iBk4] = fmt4(bk); bkIsi++;
        if (iKg4 >= 0 && !kosong4(r[iKg4])) {   // AFS (KG - Booking) dan Sisa Stok ikut dihitung ulang dengan Booking yang baru
          const kg = num4(r[iKg4]);
          if (iAfs4 >= 0) { const lama = num4(r[iAfs4]), baruA = kg - bk; r[iAfs4] = fmt4(baruA); if (iSisa4 >= 0 && !kosong4(r[iSisa4])) r[iSisa4] = fmt4(num4(r[iSisa4]) + (baruA - lama)); }
        }
      });
    }
  } catch (eBk4) { bkIsi = 0; }
  // Item yang ada di Mutasi (periode terbaru) tetapi belum ada di sheet Kritikal ikut ditampilkan (tanpa menulis ke sheet), supaya jumlah item sama dengan Mutasi.
  let dariMut = [];
  try {
    const nk3 = function (x) { return kimiaSig_(x); };
    const fi3 = function (re) { return d.headers.findIndex(function (h) { return re.test(h); }); };
    const iKg3 = fi3(/^KG$/i), iAfs3 = fi3(/^STOK GKD DIKURANGI BOOKING/i);
    let iBk3 = fi3(/^BOOKING KIMIA DI ERP/i); if (iBk3 < 0) iBk3 = fi3(/^BOOKING$/i);
    const fmt3 = function (n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); };
    const mut = kimiaMutasi_().rows, per0 = mut.length ? mut[0][0] : '', ada3 = {}, tot3 = nk3(d.headers[0]);
    const sk3 = function (x) { return kimiaSig_(x); };
    d.rows.forEach(function (r) { ada3[sk3(r[0])] = 1; });
    mut.forEach(function (r) {
      if (r[0] !== per0) return;
      const nm = String(r[3] || '').replace(/\s+/g, ' ').trim(), kk = sk3(nm);
      if (!kk || ada3[kk] || kk === sk3(d.headers[0]) || /^TOTAL/.test(kk)) return;
      ada3[kk] = 1;
      const row = []; for (let i = 0; i < d.headers.length; i++) row.push('');
      row[0] = nm;
      const kg = mutasiNum_(r[10]) / 1000;
      if (iKg3 >= 0) row[iKg3] = fmt3(kg);
      if (iBk3 >= 0) row[iBk3] = fmt3(0);
      if (iAfs3 >= 0) row[iAfs3] = fmt3(kg);
      d.rows.push(row); dariMut.push(nm);
    });
  } catch (eM3) { dariMut = []; }
  // Sumber utama angka Kritikal: sheet "Booked" (spreadsheet RESEPDB). KG <- Qoh 1, BOOKING <- Booking, AFS <- AFS 1, STOK GKI <- Stock GKI, SISA STOK <- GKD+GKI, REALISASI <- Realisasi Today.
  // Item yang tidak ada di Booked tetap memakai angka lama. Baris total dihitung ulang dari jumlah item.
  let booked = null, bookedN = 0, bookedErr = '', bookedNoCol = [];
  try {
    const sb = SpreadsheetApp.openById(RSP_ID_DB).getSheets().filter(function (s) { return s.getName().trim().toLowerCase() === 'booked'; })[0];
    if (!sb) throw new Error('sheet "Booked" tidak ditemukan');
    const bv = bookedRows_(sb);
    if (bv.length >= 2) {
      const bh = bv[0].map(bookedNorm_);
      // Kolom sheet Booked: C Item Desc, G Qoh 1, I Booking, J Realisasi Today, K AFS 1 (dicari menurut judul, cadangan posisi huruf kolom)
      const cI = bookedCol_(bh, 'item desc', /^item ?desc/, 2), cQ = bookedCol_(bh, 'qoh 1', /^qoh ?1/, 6), cB = bookedCol_(bh, 'booking', null, 8), cR = bookedCol_(bh, 'realisasi today', /^realisasi/, 9), cA = bookedCol_(bh, 'afs 1', /^afs ?1/, 10);
      const cG = bookedCol_(bh, 'stock gki', /^(stock|stok) ?gki/, -1), cS = bookedCol_(bh, 'gkd+gki', /^(gkd ?\+ ?gki|sisa)/, -1);
      if (cI < 0) throw new Error('kolom "Item Desc" tidak ada di sheet Booked');
      const sk = function (x) { return kimiaSig_(x); };
      const nm = function (x) { if (typeof x === 'number') return x; const s = String(x == null ? '' : x).trim(); if (!s) return NaN; const n = parseFloat(s.replace(/[^\d.,\-]/g, '').replace(/\./g, '').replace(',', '.')); return isNaN(n) ? NaN : n; };
      const fm = function (n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); };
      const map = {};
      for (let r = 1; r < bv.length; r++) { const kk = sk(bv[r][cI]); if (kk && !(kk in map)) map[kk] = bv[r]; }
      const fi5 = function (re) { return d.headers.findIndex(function (h) { return re.test(h); }); };
      let iBk5 = fi5(/^BOOKING KIMIA DI ERP/i); if (iBk5 < 0) iBk5 = fi5(/^BOOKING$/i);
      const tgt = [[fi5(/^KG$/i), cQ], [iBk5, cB], [fi5(/^STOK GKD DIKURANGI BOOKING/i), cA], [fi5(/^STOK GKI/i), cG], [fi5(/^SISA STOK/i), cS]].filter(function (z) { return z[0] >= 0 && z[1] >= 0; });
      // Kolom Status Stok, Booking Indikator, DoH GKI dan DoH GKD ikut diambil dari sheet Booked (dicari menurut judul kolom)
      const hfind = function (re, not) { for (let i = 0; i < bh.length; i++) { if (re.test(bh[i]) && !(not && not.test(bh[i]))) return i; } return -1; };
      const txt = [[fi5(/^Status Stok/i), hfind(/status/), 'Status Stok'], [fi5(/^Booking Indikator/i), hfind(/indikator/), 'Booking Indikator'],
        [fi5(/^DoH GKD/i), hfind(/doh.*gkd/), 'DoH GKD'], [fi5(/^DoH \(\+GKI\)/i), hfind(/doh.*(gki|\+)/, /gkd/), 'DoH GKI']];
      const txtOk = txt.filter(function (z) { return z[0] >= 0 && z[1] >= 0; }), txtNo = txt.filter(function (z) { return z[1] < 0; }).map(function (z) { return z[2]; });
      bookedNoCol = txtNo;
      const isDoh = function (z) { return /^DoH/.test(z[2]); };
      booked = {}; const sum = {};
      const totK = sk(d.headers[0]);
      d.rows.forEach(function (row) {
        const kk = sk(row[0]);
        if (!kk || kk === totK || /^TOTAL/.test(kk)) return;
        const src = map[kk]; if (!src) return;
        tgt.forEach(function (z) { const n = nm(src[z[1]]); if (!isNaN(n)) row[z[0]] = fm(n); });
        txtOk.forEach(function (z) { const v = src[z[1]]; if (v === '' || v === null || v === undefined) return; if (isDoh(z)) { const n = nm(v); row[z[0]] = isNaN(n) ? String(v) : (Math.round(n * 1000) / 1000).toFixed(3).replace('.', ','); } else row[z[0]] = String(v); });
        const rl = cR >= 0 ? nm(src[cR]) : NaN;
        booked[String(row[0])] = isNaN(rl) ? 0 : rl; bookedN++;
      });
      d.rows.forEach(function (row) { const kk = sk(row[0]); if (!kk || kk === totK || /^TOTAL/.test(kk)) return; tgt.forEach(function (z) { sum[z[0]] = (sum[z[0]] || 0) + (parseFloat(String(row[z[0]]).replace(/\./g, '').replace(',', '.')) || 0); }); });
      d.rows.forEach(function (row) { const kk = sk(row[0]); if (kk === totK || /^TOTAL/.test(kk)) tgt.forEach(function (z) { row[z[0]] = fm(sum[z[0]] || 0); }); });
    }
  } catch (eBd) { booked = null; bookedErr = eBd.message; }
  // Realisasi (Realisasi Today) hanya berlaku di hari data itu diperbarui: bila sudah berganti hari dan isi kolom di sheet Booked belum berubah sejak kemarin, Realisasi ditampilkan 0.
  let realStale = '';
  if (booked) {
    try {
      const props = PropertiesService.getScriptProperties(), today = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd');
      let tot = 0, nz = 0; Object.keys(booked).forEach(function (n) { const v = Math.round(booked[n] * 1000); tot += v; if (v) nz++; });
      const h = tot + '|' + nz, hOld = props.getProperty('bookedRealHash'); let dOld = props.getProperty('bookedRealDate') || '';
      if (hOld !== h || !dOld) { props.setProperty('bookedRealHash', h); props.setProperty('bookedRealDate', today); dOld = today; }
      if (dOld !== today) { Object.keys(booked).forEach(function (n) { booked[n] = 0; }); realStale = dOld.split('-').reverse().join('/'); }
    } catch (eRs) { /* tanpa pengecekan hari */ }
  }
  const ket = [gandaN ? gandaN + ' baris ganda digabung' : '', (bookedN && bookedNoCol.length) ? 'kolom tidak ditemukan di sheet Booked (angka lama dipakai): ' + bookedNoCol.join(', ') : '', bookedN ? 'angka dari sheet Booked (' + bookedN + ' item)' + (realStale ? ' · Realisasi 0: data Realisasi Today belum diperbarui hari ini (terakhir ' + realStale + ')' : '') : (bookedErr ? 'sheet Booked tidak terbaca: ' + bookedErr : ''), bkIsi ? bkIsi + ' booking diisi dari tab Booking' : ''].filter(function (x) { return x; }).join(' \u00b7 ');
  d.info = d.info + (ket ? (d.info ? ' \u00b7 ' : '') + ket : '');
  const info = d.info + (baru.length ? (d.info ? ' \u00b7 ' : '') + baru.length + ' item baru dari Booking' : '') +
    (dariMut.length ? (d.info || baru.length ? ' \u00b7 ' : '') + dariMut.length + ' item dari Mutasi (belum ada di sheet Kritikal): ' + dariMut.join(', ') : '');
  return { success: true, headers: d.headers, rows: d.rows, total: d.rows.length, name: 'Kritikal', info: info, booked: booked, bookedErr: bookedErr };
}


// Tab Cek Lots (Page 3): lot (KIKC) yang punya LEBIH DARI SATU no DBB (bon) berbeda di WODMETA, apa pun statusnya (Confirmed / Canceled / Open),
// KECUALI bon berstatus Finish (tidak ikut dihitung). WODMETA: kolom B = KIKC, C = Tanggal WOD, I = recipe, J = no bon, L = status_bon.
function kimiaCekLots_() {
  const src = SpreadsheetApp.openById(RSP_ID_WODMETA).getSheetByName('WODMETA');
  if (!src) throw new Error('Sheet "WODMETA" tidak ditemukan.');
  const v = src.getLastRow() ? src.getDataRange().getDisplayValues() : [];
  const kc = function (x) { return String(x).toUpperCase().replace(/[^A-Z0-9]/g, ''); };
  const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, mei: 5, jun: 6, jul: 7, aug: 8, agu: 8, ags: 8, sep: 9, oct: 10, okt: 10, nov: 11, dec: 12, des: 12 };
  const dkey = function (s) {   // "Nov 16, 2026" / "Mei 20, 2026" / "16/11/2026" -> yyyymmdd
    s = String(s).trim();
    let m = s.match(/([A-Za-z]{3})[A-Za-z]*\.?\s+(\d{1,2}),?\s+(\d{4})/);
    if (m && MON[m[1].toLowerCase()]) return +m[3] * 10000 + MON[m[1].toLowerCase()] * 100 + +m[2];
    m = s.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);
    if (m) return +m[3] * 10000 + +m[2] * 100 + +m[1];
    m = s.match(/(\d{4})-(\d{2})-(\d{2})/);
    return m ? +m[1] * 10000 + +m[2] * 100 + +m[3] : 0;
  };
  const grp = {}, order = [], seen = {};
  v.slice(1).forEach(function (r, idx) {
    const kikc = str_(r[1]).trim(), bon = str_(r[9]).trim(), st = str_(r[11]).trim();
    if (!kikc || !bon || /^finish/i.test(st)) return;
    const gk = kc(kikc), rk = gk + '|' + kc(r[8]) + '|' + kc(bon) + '|' + st.toLowerCase();
    if (seen[rk]) return;
    seen[rk] = 1;
    if (!grp[gk]) { grp[gk] = { rows: [], bons: {}, d: 0, last: 0 }; order.push(gk); }
    const g = grp[gk], d = dkey(r[2]);
    g.rows.push({ x: [kikc, str_(r[2]).trim(), str_(r[8]).trim(), bon, st], i: idx });
    g.bons[kc(bon)] = 1;
    if (d > g.d) g.d = d;
    g.last = idx;
  });
  // terbaru di atas: tanggal WOD terbaru, lalu baris paling akhir di sheet; di dalam lot, bon terbaru (baris paling bawah) di atas
  const keep = order.filter(function (gk) { return Object.keys(grp[gk].bons).length > 1; });
  keep.sort(function (a, b) { return (grp[b].d - grp[a].d) || (grp[b].last - grp[a].last); });
  const rows = [];
  keep.forEach(function (gk) {
    const g = grp[gk], n = String(Object.keys(g.bons).length);
    g.rows.sort(function (a, b) { return b.i - a.i; }).forEach(function (o) { rows.push(o.x.concat([n])); });
  });
  return { success: true, headers: ['KIKC', 'TANGGAL WOD', 'RECIPE', 'NO DBB', 'STATUS', 'JUMLAH BON'], rows: rows, total: rows.length, name: 'Cek Lots' };
}


/* ===== Page 4 > Tab PIDANG: spreadsheet GRM, Sheet1, hanya baris Customer = "CORAK - ATBM" ===== */
const PIDANG_SS_ID = '1XSB-V8VngTAuXifFFfVk0N3zrhNTvDLz52eMCYfo-Z4';
function getPidang(force) {
  try {
    if (!force) { const hit = listCacheGet_('pidang5'); if (hit) return hit; }
    const ss = SpreadsheetApp.openById(PIDANG_SS_ID);
    const sh = ss.getSheetByName('Sheet1') || ss.getSheets()[0];
    const last = sh.getLastRow();
    if (last < 2) return { success: true, headers: [], rows: [], total: 0 };
    const n = last - 1;
    const cA = sh.getRange(2, 1, n, 1).getDisplayValues(), dv = sh.getRange(2, 5, n, 1).getValues(), dd = sh.getRange(2, 5, n, 1).getDisplayValues();
    const hit = [];   // baris CORAK - ATBM tahun 2026
    for (let i = 0; i < n; i++) {
      if (str_(cA[i][0]).replace(/\s+/g, ' ').trim().toUpperCase() !== 'CORAK - ATBM') continue;
      let d = dv[i][0], ts = 0, yr = 0;
      if (d instanceof Date && !isNaN(d.getTime())) { ts = d.getTime(); yr = d.getFullYear(); }
      else {
        const m = str_(dd[i][0]).match(/^\s*(\d{1,4})\D+(\d{1,2})\D+(\d{2,4})\s*$/);
        if (m) { yr = +m[3]; if (yr < 100) yr += 2000; ts = new Date(yr, (+m[2]) - 1, +m[1]).getTime(); }
      }
      if (yr === 2026) hit.push({ i: i, ts: ts });
    }
    const headers = ['TANGGAL', 'KIKC', 'BENANG', 'WRN1', 'WRN2', 'WRN3', 'MC', 'PDG', 'KG', 'MOTIF'];
    if (!hit.length) { const e0 = { success: true, headers: headers, rows: [], total: 0 }; listCachePut_('pidang5', e0, 120); return e0; }
    const lo = hit.reduce(function (m, x) { return Math.min(m, x.i); }, n), m = n - lo;   // kolom lain hanya dibaca dari baris 2026 pertama sampai akhir
    const cols = [25, 16, 17, 18, 19, 30, 39, 33, 48].map(function (c) { return sh.getRange(2 + lo, c, m, 1).getDisplayValues(); });   // Y, P, Q, R, S, AD, AM, AG, AV
    hit.sort(function (a, b) { return (b.ts - a.ts) || (b.i - a.i); });   // terbaru di atas
    const rows = hit.map(function (x) {
      const g = function (c) { return str_(cols[c][x.i - lo][0]).trim(); };
      return [str_(dd[x.i][0]).trim(), g(0), g(1), g(2), g(3), g(4), g(5), g(6), g(7), g(8)];
    });
    const res = { success: true, headers: headers, rows: rows, total: rows.length };
    listCachePut_('pidang5', res, 900);
    return res;
  } catch (e) {
    return { error: e.message };
  }
}
// Status packing dihitung terpisah (agar tabel Pidang tampil cepat): daftar KIKC dari klien dicocokkan dengan peta PACK (METAPACK) + cadangan spreadsheet "pak".
function getPidangPack(kikcs, force) {
  try {
    const pm = getPackMap_(!!force).map || {}, out = {};
    (kikcs || []).forEach(function (x) { const d = pm[normKikc_(x)]; if (d) out[x] = d; });
    return { success: true, map: out };
  } catch (e) {
    return { error: e.message };
  }
}

/* ===== Page 4 > Tab HANK: sub-tab AMAK, GOYOR, Masterpiece (baris sheet WODMETA) ===== */
// AMAK = cust_desc "AMAK" (tidak berubah). GOYOR dan Masterpiece = machine berisi "WOO JIN", kecuali baris yang cust_desc-nya "AMAK",
// dipisah menurut HURUF TERAKHIR kode warna (color_code): "G" = GOYOR (mis. E.H.10.G), "P" = Masterpiece (mis. C.H.01.P).
// Urutan baris = urutan sheet WODMETA (seperti tab WOD). Nama lama "hank" dianggap GOYOR agar link lama tetap jalan.
const WODCUST_SUFFIX = { goyor: 'G', master: 'P' };
function getWodCust(which, force) {
  try {
    which = str_(which).toLowerCase();
    if (which === 'hank') which = 'goyor';
    if (which !== 'amak' && !WODCUST_SUFFIX[which]) throw new Error('Daftar tidak dikenal: ' + which);
    const ck = 'wmc4_' + which;
    if (!force) { const hit = listCacheGet_(ck); if (hit) return hit; }
    const src = SpreadsheetApp.openById(RSP_ID_WODMETA).getSheetByName('WODMETA');
    if (!src) throw new Error('Sheet "WODMETA" tidak ditemukan.');
    const v = src.getLastRow() ? src.getDataRange().getDisplayValues() : [];
    if (!v.length) return { success: true, headers: [], rows: [], total: 0 };
    const nh = function (x) { return str_(x).toLowerCase().replace(/[^a-z0-9]/g, ''); };
    const hd = v[0].map(nh);
    const ic = hd.indexOf('custdesc'), im = hd.indexOf('machine');
    if (ic < 0) throw new Error('Kolom "cust_desc" tidak ditemukan di baris 1 sheet WODMETA.');
    if (which !== 'amak' && im < 0) throw new Error('Kolom "machine" tidak ditemukan di baris 1 sheet WODMETA.');
    // Kolom tetap menurut huruf kolom WODMETA: B wod_no (KIKC), C wod_date, Y JNS, E color_code, G qty, V Total Cone, H machine, O supp_alias, R keterangan
    const spec = [['KIKC', 1], ['TANGGAL', 2], ['NO BENANG', 24], ['WARNA', 4], ['KG', 6], ['CONE', 21], ['MESIN', 7], ['SUPPLIER', 14], ['KETERANGAN', 17]];
    const missing = [];
    const headers = spec.map(function (s) { return s[0]; });
    const up = function (x) { return str_(x).replace(/\s+/g, ' ').trim().toUpperCase(); };
    const sfx = WODCUST_SUFFIX[which] || '';
    const rows = []; let lain = 0;
    for (let r = 1; r < v.length; r++) {
      const row = v[r], cust = up(row[ic]);
      if (which === 'amak') { if (cust !== 'AMAK') continue; }
      else {
        if (cust === 'AMAK' || up(row[im]).indexOf('WOO JIN') < 0) continue;
        const w = up(row[4]);
        if (w.charAt(w.length - 1) !== sfx) { lain++; continue; }
      }
      rows.push(spec.map(function (s) { return str_(row[s[1]]).trim(); }));
    }
    const res = { success: true, headers: headers, rows: rows, total: rows.length, missing: missing, lain: lain, src: v[0].map(function (h) { return str_(h).trim(); }).filter(String) };
    listCachePut_(ck, res, 120);
    return res;
  } catch (e) {
    return { error: e.message };
  }
}


// ===== Input Kimia (Page 3 > Input Kimia): pemakaian kimia per transaksi =====
// ID: Aktif = DYG-OUT/YYMM/00001, Manual = DBM/YYMM/00001 (nomor urut per bulan, per jenis).
// Tersimpan di dua tempat: (1) sheet "Input Kimia" di spreadsheet ini (riwayat aplikasi) dan (2) sheet "mutasi" di spreadsheet RESEPDB
// (kolom sama seperti sheet RESEP + entrydate + tanggal, lalu id, jenis, kebutuhan). Satu baris per item kimia.
const KIMOUT_SHEET = 'Input Kimia';
const KIMOUT_HEAD = ['ID', 'EntryDate', 'Jenis', 'KIKC', 'NO DBB', 'Kode Resep', 'Kebutuhan', 'Item Kimia', 'Qty (gram)', 'Input', 'Tanggal'];
const KIMMUT_SHEET = 'mutasi';
function kimiaOutSheet_() {
  const ss = ss_();
  let sh = findSheet_(ss, KIMOUT_SHEET);
  if (!sh) {
    sh = ss.insertSheet(KIMOUT_SHEET);
    sh.getRange('A:H').setNumberFormat('@');
    sh.getRange(1, 1, 1, KIMOUT_HEAD.length).setValues([KIMOUT_HEAD]).setFontWeight('bold');
    sh.setFrozenRows(1);
  } else if (str_(sh.getRange(1, 11).getValue()) !== 'Tanggal') {
    sh.getRange(1, 1, 1, KIMOUT_HEAD.length).setValues([KIMOUT_HEAD]).setFontWeight('bold');   // sheet versi awal: tambah kolom Tanggal di K, EntryDate menggantikan Tanggal di B
  }
  return sh;
}
// Sheet "mutasi" di RESEPDB: kolom A..F = judul yang sama dengan sheet RESEP (dibaca dari sana), G = entrydate, H = tanggal, I..K = id, jenis, kebutuhan
function kimiaMutSheet_() {
  if (typeof RSP_ID_DB === 'undefined') throw new Error('File resep.gs belum ada di project Apps Script ini.');
  const ss = SpreadsheetApp.openById(RSP_ID_DB);
  let sh = ss.getSheetByName(KIMMUT_SHEET);
  if (!sh) {
    let h = ['wod_no', 'no_bon', 'kode resep', 'nama bahan', 'Item (Kamus)', 'jml bahan'];
    try { const rs = ss.getSheetByName('RESEP'); if (rs && rs.getLastRow() >= 1) h = rs.getRange(1, 1, 1, 6).getValues()[0].map(function (x, i) { return str_(x) || h[i]; }); } catch (e) { /* judul bawaan */ }
    sh = ss.insertSheet(KIMMUT_SHEET);
    sh.getRange('A:E').setNumberFormat('@');
    sh.getRange(1, 1, 1, 11).setValues([h.concat(['entrydate', 'tanggal', 'id', 'jenis', 'kebutuhan'])]).setFontWeight('bold');
    sh.getRange('G:G').setNumberFormat('dd/mm/yyyy hh:mm');
    sh.getRange('H:H').setNumberFormat('dd/mm/yyyy');
    sh.setFrozenRows(1);
  }
  return sh;
}
function kimiaOutPrefix_(jenis) {
  return (str_(jenis).toUpperCase() === 'MANUAL' ? 'DBM' : 'DYG-OUT') + '/' + Utilities.formatDate(new Date(), planTz_(), 'yyMM') + '/';
}
function kimiaOutNextId_(sh, jenis) {
  const pre = kimiaOutPrefix_(jenis);
  let mx = 0;
  const last = sh.getLastRow();
  if (last >= 2) sh.getRange(2, 1, last - 1, 1).getDisplayValues().forEach(function (r) {
    const x = str_(r[0]);
    if (x.indexOf(pre) === 0) { const n = parseInt(x.slice(pre.length), 10); if (n > mx) mx = n; }
  });
  return pre + ('00000' + (mx + 1)).slice(-5);
}
function kimiaOutNext(jenis) {
  try { return { success: true, id: kimiaOutNextId_(kimiaOutSheet_(), jenis) }; } catch (e) { return { error: e.message }; }
}
// p = { jenis, kikc, dbb, resep, kebutuhan, tanggal (yyyy-mm-dd, tanggal celup), items: [[item Kamus, gram, nama bahan asli], ...] }
function saveKimiaOut(p, mode) {
  needAdmin_(mode);
  p = p || {};
  const jenis = str_(p.jenis).toUpperCase() === 'MANUAL' ? 'MANUAL' : 'AKTIF';
  const kikc = str_(p.kikc).trim(), dbb = str_(p.dbb).trim(), resep = str_(p.resep).trim(), keb = str_(p.kebutuhan).trim(), tg = str_(p.tanggal).trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tg)) throw new Error('Tanggal wajib diisi.');
  if (jenis === 'AKTIF' && (!kikc || !dbb || !resep)) throw new Error('KIKC, No DBB, dan Kode Resep wajib terisi.');
  if (jenis === 'MANUAL' && !keb) throw new Error('Kebutuhan wajib diisi.');
  const items = (p.items || []).map(function (x) { return [str_(x[0]).trim(), Number(x[1]), str_(x[2]).trim() || str_(x[0]).trim()]; }).filter(function (x) { return x[0] && isFinite(x[1]) && x[1] > 0; });
  if (!items.length) throw new Error('Belum ada item kimia dengan qty lebih dari 0.');
  if (items.length > 300) throw new Error('Item terlalu banyak.');
  const tz = planTz_(), now = new Date(), tgDate = Utilities.parseDate(tg, tz, 'yyyy-MM-dd');
  const lock = lock_();
  try {
    const sh = kimiaOutSheet_(), id = kimiaOutNextId_(sh, jenis);
    const entry = Utilities.formatDate(now, tz, 'dd/MM/yyyy HH:mm'), tgl = Utilities.formatDate(tgDate, tz, 'dd/MM/yyyy');
    const data = items.map(function (x) { return [id, entry, jenis, kikc, dbb, resep, keb, x[0], x[1], '', tgl]; });
    const r0 = Math.max(sh.getLastRow(), 1) + 1;
    sh.getRange(r0, 1, data.length, KIMOUT_HEAD.length).setNumberFormats(data.map(function () { return ['@', '@', '@', '@', '@', '@', '@', '@', '0.##', '@', '@']; })).setValues(data);
    let warn = '';
    try {   // salinan ke RESEPDB > mutasi
      const ms = kimiaMutSheet_(), m0 = Math.max(ms.getLastRow(), 1) + 1;
      const md = items.map(function (x) { return [kikc, dbb, resep, x[2], x[0], x[1], now, tgDate, id, jenis, keb]; });
      ms.getRange(m0, 1, md.length, 11).setNumberFormats(md.map(function () { return ['@', '@', '@', '@', '@', '0.##', 'dd/mm/yyyy hh:mm', 'dd/mm/yyyy', '@', '@', '@']; })).setValues(md);
    } catch (eM) { warn = 'Tersimpan di sheet Input Kimia, tetapi gagal menyalin ke RESEPDB > mutasi: ' + eM.message; }
    SpreadsheetApp.flush();
    return { success: true, id: id, rows: data.length, warn: warn };
  } finally { unlock_(lock); }
}
// Riwayat transaksi terakhir (maks. 60 transaksi): [id, entrydate, jenis, kikc, dbb, resep, kebutuhan, [[item, gram], ...], tanggal]
function getKimiaOut(jenis) {
  try {
    const sh = kimiaOutSheet_(), last = sh.getLastRow();
    if (last < 2) return { success: true, rows: [] };
    const from = Math.max(2, last - 1999);
    const v = sh.getRange(from, 1, last - from + 1, 11).getDisplayValues();
    const jj = jenis ? str_(jenis).toUpperCase() : '', map = {}, order = [];
    v.forEach(function (r) {
      if (jj && r[2] !== jj) return;
      let t = map[r[0]];
      if (!t) { t = map[r[0]] = [r[0], r[1], r[2], r[3], r[4], r[5], r[6], [], r[10]]; order.push(r[0]); }
      t[7].push([r[7], r[8]]);
    });
    return { success: true, rows: order.reverse().slice(0, 60).map(function (k) { return map[k]; }) };
  } catch (e) { return { error: e.message }; }
}

// ===== Pembersih Input Kimia (jalankan MANUAL dari editor Apps Script: pilih fungsi resetInputKimia lalu Run) =====
// Menghapus SEMUA baris data (judul kolom tetap) di sheet "Input Kimia" (spreadsheet ini) dan sheet "mutasi" (RESEPDB).
// Nomor ID otomatis kembali ke 00001 karena nomor urut dihitung dari isi sheet. Tidak bisa dibatalkan.
// Dari aplikasi (tombol Hapus semua riwayat di Input Kimia, hanya Admin)
function clearKimiaOut(mode) {
  needAdmin_(mode);
  return { success: true, info: resetInputKimia() };
}
function resetInputKimia() {
  const out = [];
  const lock = lock_();
  try {
    const sh = kimiaOutSheet_();
    const n1 = Math.max(sh.getLastRow() - 1, 0);
    if (n1 > 0) sh.getRange(2, 1, n1, sh.getLastColumn()).clearContent();
    out.push('Input Kimia: ' + n1 + ' baris dihapus');
    const ms = kimiaMutSheet_();
    const n2 = Math.max(ms.getLastRow() - 1, 0);
    if (n2 > 0) ms.getRange(2, 1, n2, ms.getLastColumn()).clearContent();
    out.push('mutasi (RESEPDB): ' + n2 + ' baris dihapus');
    SpreadsheetApp.flush();
  } finally { unlock_(lock); }
  try { Logger.log(out.join(' | ')); } catch (e) { /* abaikan */ }
  return out.join(' | ');
}

// ===== Kalkulator Kimia (Page 3): resep sebuah lot dibaca LANGSUNG dari RESEPDB > sheet RSP =====
// Kolom RSP yang dipakai (sama dengan sinkron RESEP di resep.gs): B = wod_no (KIKC), F = no bon, G = kode resep, N = nama bahan, U = jumlah (gram).
// Item Kamus dicocokkan lewat sheet Kamus (kolom A atau B -> kolom C). Berat lot, mesin, warna, benang diambil dari tab WOD bila ada.
function kalkLot(kikc, bon, rec) {
  try {
    if (typeof RSP_ID_DB === 'undefined') throw new Error('File resep.gs belum ada di project Apps Script ini.');
    const kk = normKikc_(kikc);
    if (!kk) throw new Error('KIKC kosong.');
    const kc = function (x) { return String(x).toUpperCase().replace(/[^A-Z0-9]/g, ''); };
    const nm = function (x) { return String(x).replace(/\s+/g, ' ').trim().toUpperCase(); };
    const bb = kc(bon), rr = kc(rec);
    const ss = SpreadsheetApp.openById(RSP_ID_DB), sh = ss.getSheetByName('RSP');
    if (!sh) throw new Error('Sheet "RSP" tidak ditemukan di RESEPDB.');
    const last = sh.getLastRow();
    const v = last >= 2 ? sh.getRange(2, 1, last - 1, Math.max(21, sh.getLastColumn())).getValues() : [];
    const peta = {};
    try {
      const ks = ss.getSheetByName('Kamus');
      if (ks && ks.getLastRow() > 1) ks.getDataRange().getValues().slice(1).forEach(function (r) { [r[0], r[1]].forEach(function (x) { const n = nm(x); if (n && !(n in peta)) peta[n] = String(r[2]).trim(); }); });
    } catch (eK) { /* tanpa Kamus: nama asli */ }
    const cand = v.filter(function (r) {
      if (normKikc_(r[1]) !== kk) return false;
      const c = kc(r[6]);
      return !rr || !c || c === rr || c.indexOf(rr) === 0 || rr.indexOf(c) === 0;
    });
    const exact = cand.filter(function (r) { return kc(r[5]) === bb; });
    const use = exact.length ? exact : cand;
    const items = use.map(function (r) { const raw = String(r[13]).trim(), it = peta[nm(raw)]; return { item: it || raw, raw: raw, gram: mutasiNum_(r[20]) }; }).filter(function (x) { return x.raw || x.item; });
    const out = { success: true, items: items, kg: 0, mesin: '', warna: '', benang: '', supplier: '', kap: MESIN_KAPASITAS, rows: cand.length };
    try {
      const w = getList('wod', false);
      if (w && w.rows && w.headers) {
        const H = w.headers, ix = function (n) { return H.indexOf(n); };
        let kg = 0, mesin = '';
        w.rows.forEach(function (r) {
          if (normKikc_(r[0]) !== kk) return;
          if (!out.warna) { out.warna = str_(r[ix('WARNA')]); out.benang = str_(r[ix('NO BENANG')]); out.supplier = str_(r[ix('SUPPLIER')]); }
          if (!kg) kg = mutasiNum_(r[ix('KG')]);
          if (!mesin) mesin = str_(r[ix('MESIN')]);
        });
        out.kg = kg; out.mesin = mesin;
      }
    } catch (eW) { /* berat diisi manual */ }
    return out;
  } catch (e) { return { error: e.message }; }
}


// ===== Diagnosa sumber tab Celup (KIKCDB > Sheet1) =====
// Jalankan MANUAL dari editor Apps Script: pilih diagnosaCelup lalu Run, buka Execution log.
// Tab Celup, kolom TGL CELUP di tab GRM, dan tab Delivery SEMUANYA membaca spreadsheet KIKCDB (CLP_SRC_SS_ID) Sheet1 lewat CLP_SRC_PICK.
// Fungsi ini mencetak: judul kolom B..CD, isi 3 baris terakhir untuk kolom yang dipakai sekarang, dan tebakan kolom menurut ISI data
// (pola KIKC, tanggal, mesin, angka) supaya CLP_SRC_PICK bisa dicocokkan.
function diagnosaCelup() {
  const sh = findSheet_(SpreadsheetApp.openById(CLP_SRC_SS_ID), CLP_SRC_SHEET);
  if (!sh) throw new Error('Sheet "' + CLP_SRC_SHEET + '" tidak ditemukan di KIKCDB.');
  const last = sh.getLastRow(), w = CLP_SRC_WIDTH, c0 = CLP_SRC_FIRST_COL;
  const letter = function (n) { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
  const out = ['Sheet ' + CLP_SRC_SHEET + ': ' + last + ' baris, dibaca kolom ' + letter(c0) + '..' + letter(c0 + w - 1)];
  const head = sh.getRange(1, c0, 1, w).getDisplayValues()[0];
  out.push('--- Judul kolom (nomor dalam blok = B:1) ---');
  head.forEach(function (h, i) { if (str_(h).trim()) out.push((i + 1) + ' = ' + letter(c0 + i) + ': ' + str_(h).trim()); });
  const n = Math.min(300, Math.max(last - 1, 0));
  if (!n) return out.join('\n');
  const v = sh.getRange(last - n + 1, c0, n, w).getDisplayValues();
  out.push('--- Dipakai sekarang (CLP_SRC_PICK), 3 baris terakhir ---');
  CLP_SRC_PICK.forEach(function (p, j) {
    const name = j < CLP_SRC_HEADS.length ? CLP_SRC_HEADS[j] : 'KOLOM ' + (j + 1);
    out.push(name + ' <- ' + p + ' (' + letter(c0 + p - 1) + ', judul "' + str_(head[p - 1]).trim() + '"): ' + v.slice(-3).map(function (r) { return '[' + str_(r[p - 1]).trim() + ']'; }).join(' '));
  });
  const tests = {
    KIKC: function (x) { return /^[A-Z]{2,4}-?\d{2}[A-Z]-?\d{3,4}$/i.test(x); },
    TANGGAL: function (x) { return /^\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4}$/.test(x) || /^\d{4}-\d{2}-\d{2}/.test(x); },
    MESIN: function (x) { return /^[A-Z]{1,2}\d{1,3}$/i.test(x); },
    'NO BENANG': function (x) { return /(Ne|TR|TM|CVC|CD|CM|OE)\b/i.test(x) && /\d/.test(x); },
    KG: function (x) { return /^\d+([.,]\d+)?$/.test(x) && parseFloat(x.replace(',', '.')) > 0 && parseFloat(x.replace(',', '.')) < 1500; },
    SHIFT: function (x) { return /^(P|S|M|N|Shift\s*\d)$/i.test(x); }
  };
  out.push('--- Tebakan kolom menurut ISI (300 baris terakhir; kolom dengan kecocokan tertinggi) ---');
  Object.keys(tests).forEach(function (f) {
    const sc = [];
    for (let j = 0; j < w; j++) {
      let ok = 0, tot = 0;
      for (let i = 0; i < n; i++) { const x = str_(v[i][j]).trim(); if (!x) continue; tot++; if (tests[f](x)) ok++; }
      if (tot >= 5 && ok / tot >= 0.5) sc.push({ j: j, p: ok / tot, tot: tot });
    }
    sc.sort(function (a, b) { return b.p - a.p || b.tot - a.tot; });
    out.push(f + ': ' + (sc.slice(0, 4).map(function (s) { return (s.j + 1) + ' (' + letter(c0 + s.j) + ' "' + str_(head[s.j]).trim() + '" ' + Math.round(s.p * 100) + '%)'; }).join(', ') || 'tidak ada yang cocok'));
  });
  const txt = out.join('\n');
  try { Logger.log(txt); } catch (e) { /* abaikan */ }
  return txt;
}


// ===== Page 5 SPK: login + data karyawan dari spreadsheet "SPK" =====
// Sheet "user" = akun login (kolom judul: User / Username dan Password; kolom Nama opsional). Sheet "Employee" = data sub tab Employee.
// User dan password dicocokkan TANPA membedakan huruf besar/kecil. Password tidak pernah dikirim ke aplikasi.
const SPK_SS_ID = '1ArcRs3cjNV5PX-kdNBixJlgHf3rl_IoUh_d-L4i5p5k';
const SPK_SESI_DETIK = 21600;   // sesi login 6 jam

function spkSheet_(name) {
  const ss = SpreadsheetApp.openById(SPK_SS_ID);
  const want = String(name).toLowerCase();
  const cari = function (w) { return ss.getSheets().filter(function (s) { return s.getName().trim().toLowerCase() === w; })[0]; };
  const sh = (want === 'employe' && cari('employee')) || cari(want);   // data karyawan dibaca dari sheet "Employee"; sheet lama "Employe" hanya cadangan
  if (!sh) throw new Error('Sheet "' + (want === 'employe' ? 'Employee' : name) + '" tidak ditemukan di spreadsheet SPK.');
  return sh;
}
function spkNorm_(v) { return str_(v).replace(/\s+/g, ' ').trim().toLowerCase(); }

function spkUserCols_(h) {
  const find = function (re, dflt) { const i = h.findIndex(function (x) { return re.test(x); }); return i >= 0 ? i : dflt; };
  const role = find(/^(role|roles|jabatan|hak akses|akses|level)$/, 1);
  return {
    u: find(/^(user|username|user name|userid|user id|akun|login)$/, role),   // tanpa kolom User: nama akun = kolom Role
    p: find(/^(password|pass|kata sandi|sandi|pw)$/, 2),
    n: find(/^(nama|name|nama lengkap)$/, -1),
    r: role,
    k: find(/^(rules?|aturan|keterangan)$/, -1)
  };
}
// Kunci role untuk pencocokan: huruf kecil tanpa spasi ("Kss A" -> "kssa")
function spkKey_(v) { return spkNorm_(v).replace(/\s+/g, ''); }
function spkAdmin_(role, rule) { return spkKey_(role) === 'admin' || /semua\s*akses|^all$/.test(spkNorm_(rule)); }
// Daftar akun untuk dropdown User (hanya nama akun, tanpa password dan tanpa role)
function spkUsers() {
  const v = spkSheet_('user').getDataRange().getDisplayValues();
  if (v.length < 2) return [];
  const c = spkUserCols_(v[0].map(spkNorm_)), out = [], seen = {};
  for (let r = 1; r < v.length; r++) {
    const u = str_(v[r][c.u]).trim(), k = spkNorm_(u);
    if (u && !seen[k]) { seen[k] = 1; out.push(u); }
  }
  return out;
}
function spkLogin(user, pass) {
  const u = spkNorm_(user), p = spkNorm_(pass);
  if (!u || !p) throw new Error('User dan password wajib diisi.');
  const sh = spkSheet_('user'), v = sh.getDataRange().getDisplayValues();
  if (v.length < 2) throw new Error('Sheet "user" masih kosong.');
  const c = spkUserCols_(v[0].map(spkNorm_));
  for (let r = 1; r < v.length; r++) {
    if (spkNorm_(v[r][c.u]) === u && spkNorm_(v[r][c.p]) === p) {
      const nama = (c.n >= 0 && str_(v[r][c.n]).trim()) ? str_(v[r][c.n]).trim() : str_(v[r][c.u]).trim();
      const roleRaw = c.r >= 0 ? str_(v[r][c.r]).trim() : '', rule = c.k >= 0 ? str_(v[r][c.k]) : '';
      const tok = Utilities.getUuid();
      CacheService.getScriptCache().put('spk_' + tok, JSON.stringify({ name: nama, role: roleRaw, key: spkKey_(roleRaw), admin: spkAdmin_(roleRaw, rule) }), SPK_SESI_DETIK);
      return { ok: true, name: nama, role: roleRaw, token: tok };
    }
  }
  throw new Error('User atau password salah.');
}
function spkCek_(token) {
  const s = token ? CacheService.getScriptCache().get('spk_' + str_(token)) : '';
  if (!s) { const e = new Error('Sesi login habis. Silakan login lagi.'); e.spk = 'SESI'; throw e; }
  return JSON.parse(s);
}
function spkLogout(token) { try { CacheService.getScriptCache().remove('spk_' + str_(token)); } catch (e) { /* abaikan */ } return true; }

function spkTruthy_(v) { return v === true || /^(true|1|ya|y|x|v|yes|✓|✔|☑)$/i.test(str_(v).trim()); }
function spkEmpSheet_() {
  const sh = spkSheet_('Employe'), v = sh.getDataRange().getDisplayValues();
  if (!v.length) return { sh: sh, v: v, n: 0, hn: [], headers: [] };
  let n = v[0].length;   // buang kolom kosong di kanan
  while (n > 0 && !str_(v[0][n - 1]).trim()) n--;
  const hn = v[0].slice(0, n).map(spkNorm_);
  return { sh: sh, v: v, n: n, hn: hn, headers: v[0].slice(0, n).map(function (x) { return str_(x).trim(); }),
    iA: hn.findIndex(function (x) { return x === 'aktif'; }), iN: hn.findIndex(function (x) { return x === 'non aktif' || x === 'nonaktif'; }),
    iR: hn.findIndex(function (x) { return /^(role|roles)$/.test(x); }), iG: hn.findIndex(function (x) { return /^(grup kss|kss grup|role 2|role2|role kss|grup rekomendasi)$/.test(x); }), iNo: hn.indexOf('no'), iId: hn.indexOf('id unik'), iReg: hn.indexOf('no.reg') };
}
// Daftar karyawan menurut role akun. Non-admin: hanya role sendiri dan TANPA karyawan Non Aktif. Admin: semua (dengan tanda Non Aktif).
function spkEmpRows_(ses, E, hanyaAktif) {
  const out = [];
  if (!ses.admin && E.iR < 0) throw new Error('Kolom Role tidak ditemukan di sheet Employee, jadi data tidak bisa dibatasi per role.');
  for (let r = 1; r < E.v.length; r++) {
    const row = E.v[r].slice(0, E.n);
    if (!row.some(function (c) { return str_(c).trim(); })) continue;
    const non = E.iN >= 0 && spkTruthy_(row[E.iN]);
    if (!ses.admin && non) continue;
    if (!ses.admin && spkKey_(row[E.iR]) !== ses.key) {   // Kss MTC juga melihat operator MTC yang tercatat di grup/shift (Role Kss A/B/C, jabatan OPT. MTC ...)
      const iJb = E.hn.findIndex(function (x) { return /^jab/.test(x); });
      if (!(ses.key === 'mtc' && iJb >= 0 && /^kss[abc]$/.test(spkKey_(row[E.iR])) && /\bmtc\b/i.test(str_(row[iJb])))) continue;
    }
    if (hanyaAktif && non) continue;
    out.push({ r: r + 1, row: row });
  }
  return out;
}
// Sub tab Employee Data: sheet "Employee Data" (non-admin hanya baris karyawan role-nya bila ada kolom NO.REG); belum ada sheet -> data Employee seperti sekarang.
function spkDept(token) {
  const ses = spkCek_(token);
  if (!ses.key) throw new Error('Role akun ini kosong di sheet "User". Hubungi admin.');
  const ss = SpreadsheetApp.openById(SPK_SS_ID);
  const sh = ss.getSheets().filter(function (s) { return s.getName().trim().toLowerCase() === 'employee data'; })[0];
  if (!sh || sh.getLastRow() < 1) { const e = spkEmploye(token); e.sumber = 'Employee'; return e; }
  // Hanya kolom A sampai J. Baris judul laporan (mis. "Report Employee Details") dilewati:
  // baris header = baris pertama yang terisi minimal 3 sel di kolom A-J.
  const lr = sh.getLastRow(), N = 10;
  const v = sh.getRange(1, 1, lr, N).getDisplayValues();
  let h0 = 0;
  for (let i = 0; i < Math.min(v.length, 30); i++) { if (v[i].filter(function (c) { return str_(c).trim(); }).length >= 3) { h0 = i; break; } }
  let n = N; while (n > 0 && !str_(v[h0][n - 1]).trim()) n--;
  if (n < 1) n = N;
  const hn = v[h0].slice(0, n).map(spkNorm_), headers = v[h0].slice(0, n).map(function (x) { return str_(x).trim(); });
  let rows = v.slice(h0 + 1).map(function (r) { return r.slice(0, n); }).filter(function (r) { return r.some(function (c) { return str_(c).trim(); }); });
  if (!ses.admin) {
    const iReg = hn.findIndex(function (x) { return /^no\.?\s?reg$/.test(x); });
    if (iReg >= 0) { const ok = {}; spkNilaiEmp_(ses.key).forEach(function (e) { ok[spkReg_(e.noReg)] = 1; }); rows = rows.filter(function (r) { return ok[spkReg_(r[iReg])]; }); }
  }
  return { headers: headers, rows: rows, sumber: 'Employee Data', admin: !!ses.admin };
}
function spkEmploye(token) {
  const ses = spkCek_(token);
  if (!ses.key) throw new Error('Role akun ini kosong di sheet "User". Hubungi admin.');
  const E = spkEmpSheet_();
  if (!E.n) return { headers: [], rows: [], nums: [], role: ses.role, admin: !!ses.admin };
  const list = spkEmpRows_(ses, E, false);
  return { headers: E.headers, rows: list.map(function (x) { return x.row; }), nums: list.map(function (x) { return x.r; }), role: ses.role, admin: !!ses.admin };
}
// Karyawan yang boleh DINILAI (dipakai form Input Nilai): hanya yang Aktif (bukan Non Aktif), sesuai role akun, termasuk untuk admin.
function spkNilaiKaryawan(token) {
  const ses = spkCek_(token), E = spkEmpSheet_();
  if (!E.n) return { headers: [], rows: [] };
  const list = spkEmpRows_(ses, E, true);
  return { headers: E.headers, rows: list.map(function (x) { return x.row; }) };
}
function spkAdminCek_(token) {
  const ses = spkCek_(token);
  if (!ses.admin) throw new Error('Hanya admin yang boleh mengubah data karyawan.');
  return ses;
}
function spkEmpCek_(E, rowNo, idKey) {   // baris harus masih sama dengan yang dilihat pengguna
  rowNo = Number(rowNo);
  const ic = E.iId >= 0 ? E.iId : E.iReg;
  if (!(rowNo >= 2) || rowNo > E.v.length || (ic >= 0 && spkNorm_(E.v[rowNo - 1][ic]) !== spkNorm_(idKey))) throw new Error('Data karyawan sudah berubah. Muat ulang lalu coba lagi.');
  return rowNo;
}
function spkEmpApply_(E, rowNo, obj) {   // tulis hanya kolom yang dikirim (NO dan ID UNIK otomatis, tidak ditimpa)
  const sh = E.sh;
  Object.keys(obj || {}).forEach(function (h) {
    const i = E.hn.indexOf(spkNorm_(h));
    if (i < 0 || i === E.iNo || i === E.iId) return;
    let val = obj[h];
    if (i === E.iA || i === E.iN) val = (val === true || val === 'true') ? true : '';
    sh.getRange(rowNo, i + 1).setValue(val);
  });
  if (E.iA >= 0 && E.iN >= 0 && obj) {   // Aktif dan Non Aktif saling meniadakan: Non Aktif dicentang = Aktif dikosongkan
    const key = function (h) { return spkNorm_(h); }, ks = Object.keys(obj);
    const kN = ks.filter(function (h) { return key(h) === 'non aktif' || key(h) === 'nonaktif'; })[0];
    if (kN !== undefined && (obj[kN] === true || obj[kN] === 'true')) sh.getRange(rowNo, E.iA + 1).setValue('');
  }
}
function spkEmpAdd(token, obj) {
  spkAdminCek_(token);
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const E = spkEmpSheet_();
    if (!E.n) throw new Error('Sheet Employee belum punya judul kolom.');
    obj = obj || {};
    const nm = Object.keys(obj).filter(function (h) { return spkNorm_(h) === 'nama'; })[0];
    if (!nm || !spkNorm_(obj[nm])) throw new Error('Nama karyawan wajib diisi.');
    const last = E.v.length, dst = last + 1;
    if (last >= 2) { E.sh.getRange(last, 1, 1, E.n).copyTo(E.sh.getRange(dst, 1, 1, E.n)); E.sh.getRange(dst, 1, 1, E.n).clearContent(); }   // salin format dan kotak centang baris terakhir
    if (E.iNo >= 0) { let mx = 0; for (let r = 1; r < E.v.length; r++) mx = Math.max(mx, parseInt(E.v[r][E.iNo], 10) || 0); E.sh.getRange(dst, E.iNo + 1).setValue(mx + 1); }
    if (E.iId >= 0) { let mx = 0, pre = 'EMP'; for (let r = 1; r < E.v.length; r++) { const m = str_(E.v[r][E.iId]).match(/^(\D*)(\d+)$/); if (m) { mx = Math.max(mx, parseInt(m[2], 10)); pre = m[1] || pre; } } E.sh.getRange(dst, E.iId + 1).setValue(pre + ('0000' + (mx + 1)).slice(-4)); }
    if (E.iA >= 0 && E.iN >= 0 && !Object.keys(obj).some(function (h) { return spkNorm_(h) === 'aktif' || spkNorm_(h) === 'non aktif'; })) obj['Aktif'] = true;
    spkEmpApply_(E, dst, obj);
    SpreadsheetApp.flush();
    return { ok: true, row: dst };
  } finally { lock.releaseLock(); }
}
function spkEmpUpd(token, rowNo, idKey, obj) {
  spkAdminCek_(token);
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const E = spkEmpSheet_(); rowNo = spkEmpCek_(E, rowNo, idKey);
    spkEmpApply_(E, rowNo, obj); SpreadsheetApp.flush();
    return { ok: true };
  } finally { lock.releaseLock(); }
}
// Ceklis cepat dari tabel: which = 'aktif' | 'nonaktif'
function spkEmpTog(token, rowNo, idKey, which, checked) {
  spkAdminCek_(token);
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const E = spkEmpSheet_(); rowNo = spkEmpCek_(E, rowNo, idKey);
    if (E.iA < 0 || E.iN < 0) throw new Error('Kolom Aktif / Non Aktif tidak ditemukan di sheet Employee.');
    const on = (checked === true || checked === 'true');
    if (which === 'nonaktif') { E.sh.getRange(rowNo, E.iN + 1).setValue(on ? true : ''); E.sh.getRange(rowNo, E.iA + 1).setValue(on ? '' : true); }
    else { E.sh.getRange(rowNo, E.iA + 1).setValue(on ? true : ''); E.sh.getRange(rowNo, E.iN + 1).setValue(on ? '' : true); }   // salah satu selalu menyala
    SpreadsheetApp.flush();
    return { ok: true };
  } finally { lock.releaseLock(); }
}
function spkEmpDel(token, rowNo, idKey) {
  spkAdminCek_(token);
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const E = spkEmpSheet_(); rowNo = spkEmpCek_(E, rowNo, idKey);
    E.sh.deleteRow(rowNo); SpreadsheetApp.flush();
    return { ok: true };
  } finally { lock.releaseLock(); }
}

// ===== SPK: Input Nilai (Kualitas + Kuantitas, skor 1-5) =====
// Alur dari aplikasi lama: setiap role menilai karyawan grupnya, hasil disimpan per grup di sheet A, B, C, NS, MTC, LAB, QC.
// Kolom sheet nilai: TIMESTAMPS | GRUP | NO.REG | NAMA | JAB | KUALITAS | KUANTITAS | SKOR | PERIODE
// Daftar karyawan TIDAK ada di kode: dibaca dari sheet Employee (kolom Role, Aktif/Non Aktif).
const SPK_BUKA_DARI = 15, SPK_BUKA_SAMPAI = 25;   // jendela input tiap bulan (tanggal). Admin boleh kapan saja.
const SPK_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const SPK_NILAI_HEAD = ['TIMESTAMPS', 'GRUP', 'NO.REG', 'NAMA', 'JAB', 'KUALITAS', 'KUANTITAS', 'SKOR', 'PERIODE'];
const SPK_ROLE_SHEET = { kssa: 'A', kssb: 'B', kssc: 'C', ns: 'NS', mtc: 'MTC', lab: 'LAB', qc: 'QC' };   // kunci Role -> nama sheet nilai

function spkPeriode_(offsetBulan) {
  const now = new Date(), tz = 'Asia/Jakarta';
  let m = Number(Utilities.formatDate(now, tz, 'M')) - 1 + (offsetBulan || 0), y = Number(Utilities.formatDate(now, tz, 'yyyy'));
  while (m < 0) { m += 12; y--; }
  const d = Number(Utilities.formatDate(now, tz, 'd'));
  return { readable: SPK_BULAN[m] + ' ' + y, isOpen: d >= SPK_BUKA_DARI && d <= SPK_BUKA_SAMPAI, day: d };
}
function spkReg_(s) {
  const c = str_(s).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  return /^\d+$/.test(c) ? (c.replace(/^0+/, '') || '0') : c;
}
function spkNilaiSheet_(name) {
  const ss = SpreadsheetApp.openById(SPK_SS_ID), want = String(name).toLowerCase();
  let sh = ss.getSheets().filter(function (s) { return s.getName().trim().toLowerCase() === want; })[0];
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(SPK_NILAI_HEAD); sh.setFrozenRows(1); }
  if (sh.getLastRow() === 0) { sh.appendRow(SPK_NILAI_HEAD); sh.setFrozenRows(1); }
  return sh;
}
function spkNilaiCols_(headerRow) {   // posisi kolom menurut judul (cadangan: urutan standar)
  const h = headerRow.map(spkNorm_), c = {};
  SPK_NILAI_HEAD.forEach(function (name, i) { const x = h.indexOf(name.toLowerCase()); c[name] = x >= 0 ? x : i; });
  return c;
}
// Karyawan Aktif untuk satu role (dari sheet Employe), urut menurut NO / ID UNIK
// Operator MTC yang ikut Kss grup: kolom "GRUP KSS" di sheet Employee berisi A / B / C (atau "Kss A"). Satu orang tetap satu baris (Role MTC), jadi jumlah karyawan tidak dobel.
function spkGrupKss_(v) { const m = spkKey_(v).replace(/^kss/, ''); return /^[abc]$/.test(m) ? m.toUpperCase() : ''; }
function spkNilaiEmp_(roleKey) {
  const E = spkEmpSheet_(), out = [];
  if (!E.n) return out;
  if (E.iR < 0) throw new Error('Kolom Role tidak ditemukan di sheet Employee.');
  const iNama = E.hn.indexOf('nama'), iJab = E.hn.findIndex(function (x) { return /^jab/.test(x); });
  const letter = /^kss[abc]$/.test(roleKey) ? roleKey.slice(3).toUpperCase() : '';   // Kss grup: ikut menilai operator MTC yang tergabung di grupnya
  for (let r = 1; r < E.v.length; r++) {
    const row = E.v[r];
    if (!row.slice(0, E.n).some(function (c) { return str_(c).trim(); })) continue;
    const rk = spkKey_(row[E.iR]), jab = iJab >= 0 ? str_(row[iJab]) : '';
    const rl = /^kss[abc]$/.test(rk) ? rk.slice(3).toUpperCase() : '';
    const shiftMtc = !!rl && /\bmtc\b/i.test(jab);   // operator MTC yang tercatat di grup/shift (Role Kss A/B/C, jabatan OPT. MTC ...): ikut Kss MTC (nilai utama) dan Kss grupnya (rekomendasi)
    const gk = rk === 'mtc' ? (E.iG >= 0 ? spkGrupKss_(row[E.iG]) : '') : (shiftMtc ? rl : '');
    const asMtc = !!letter && rk === 'mtc' && gk === letter;
    if (rk !== roleKey && !asMtc && !(roleKey === 'mtc' && shiftMtc)) continue;
    if (E.iN >= 0 && spkTruthy_(row[E.iN])) continue;   // Non Aktif tidak bisa dinilai
    const reg = iNama >= 0 && E.iReg >= 0 ? str_(row[E.iReg]).trim() : '';
    if (!reg || iNama < 0 || !str_(row[iNama]).trim()) continue;
    out.push({ id: E.iId >= 0 ? str_(row[E.iId]).trim() : '', noReg: reg, nama: str_(row[iNama]).trim(), jab: iJab >= 0 ? str_(row[iJab]).trim() : '',
      mtc: asMtc || shiftMtc, gk: gk, urut: E.iId >= 0 ? (parseInt(str_(row[E.iId]).replace(/\D/g, ''), 10) || 999999) : r });
  }
  out.sort(function (a, b) { return (a.mtc - b.mtc) || (a.urut - b.urut); });   // karyawan grup dulu, operator MTC di bawahnya
  return out;
}
// Nilai satu periode per NO.REG: n1 kualitas, n2 kuantitas, n3 kehadiran, n4 kedisiplinan, skor. withAvg: + avg = rerata SKOR tahun berjalan (Januari s.d. periode itu).
function spkNilaiRead_(sheetName, per, withAvg) {
  const sh = spkNilaiSheet_(sheetName), out = {};
  if (sh.getLastRow() < 2) return out;
  const v = sh.getDataRange().getDisplayValues(), c = spkNilaiCols_(v[0]), h = v[0].map(spkNorm_);
  const i3 = h.indexOf('kehadiran'), i4 = h.indexOf('kedisiplinan'), iS = h.indexOf('skor');
  const n = function (x) { const m = parseFloat(String(x == null ? '' : x).replace(',', '.')); return isNaN(m) ? 0 : m; };
  const pm = String(per).match(/^(\S+)\s+(\d{4})$/), pMon = pm ? SPK_BULAN.indexOf(pm[1]) : -1, pYr = pm ? pm[2] : '';
  const sum = {}, cnt = {};
  for (let r = 1; r < v.length; r++) {
    const p = str_(v[r][c['PERIODE']]).trim(), reg = spkReg_(v[r][c['NO.REG']]);
    if (p === per) {
      const o = { n1: Number(v[r][c['KUALITAS']]), n2: Number(v[r][c['KUANTITAS']]), n3: i3 >= 0 ? n(v[r][i3]) : 0, n4: i4 >= 0 ? n(v[r][i4]) : 0 };
      o.skor = iS >= 0 && n(v[r][iS]) ? n(v[r][iS]) : o.n1 + o.n2 + o.n3 + o.n4;
      out[reg] = o;
    }
    if (withAvg && pm) {
      const m = p.match(/^(\S+)\s+(\d{4})$/);
      if (m && m[2] === pYr && SPK_BULAN.indexOf(m[1]) >= 0 && SPK_BULAN.indexOf(m[1]) <= pMon) {
        const s = iS >= 0 && n(v[r][iS]) ? n(v[r][iS]) : n(v[r][c['KUALITAS']]) + n(v[r][c['KUANTITAS']]) + (i3 >= 0 ? n(v[r][i3]) : 0) + (i4 >= 0 ? n(v[r][i4]) : 0);
        if (s > 0) { sum[reg] = (sum[reg] || 0) + s; cnt[reg] = (cnt[reg] || 0) + 1; }
      }
    }
  }
  if (withAvg) Object.keys(out).forEach(function (reg) { if (cnt[reg]) out[reg].avg = Math.round(sum[reg] / cnt[reg] * 10) / 10; });
  return out;
}
function spkNilaiTarget_(ses, asRole) {   // role yang dinilai: admin boleh memilih, lainnya selalu role sendiri
  const key = ses.admin ? spkKey_(asRole || 'Kss A') : ses.key;
  if (!SPK_ROLE_SHEET[key]) throw new Error('Role "' + (ses.admin ? asRole : ses.role) + '" tidak punya sheet nilai (A, B, C, NS, MTC, LAB, QC).');
  return { key: key, sheet: SPK_ROLE_SHEET[key] };
}
function spkNilaiForm(token, asRole) {
  const ses = spkCek_(token), t = spkNilaiTarget_(ses, asRole), per = spkPeriode_(0), prev = spkPeriode_(-1);
  const emp = spkNilaiEmp_(t.key);
  const roles = ses.admin ? spkUsers().filter(function (u) { return SPK_ROLE_SHEET[spkKey_(u)]; }) : [];
  const out = { group: t.sheet, role: ses.admin ? (asRole || 'Kss A') : ses.role, admin: !!ses.admin, roles: roles,
    period: per, prevPeriod: prev.readable, canEdit: per.isOpen || !!ses.admin,
    employees: emp.map(function (e) { return { id: e.id, noReg: e.noReg, nama: e.nama, jab: e.jab, key: spkReg_(e.noReg), mtc: !!e.mtc, gk: e.gk || '' }; }),
    saved: spkNilaiRead_(t.sheet, per.readable), prev: spkNilaiRead_(t.sheet, prev.readable, true), izin: null };
  try { out.izin = spkIzinStatus_(per.readable, t.sheet); } catch (eI) { out.izin = null; }
  // Operator MTC di form Kss grup: tampilkan nilai UTAMA dari Kss MTC (sheet MTC). Di form Kss MTC: tampilkan nilai REKOMENDASI dari Kss grupnya (sheet A/B/C).
  try {
    if (/^kss[abc]$/.test(t.key) && emp.some(function (e) { return e.mtc; })) {
      const m = spkNilaiRead_('MTC', per.readable), u = {};
      emp.forEach(function (e) { if (e.mtc) { const x = m[spkReg_(e.noReg)]; if (x) u[spkReg_(e.noReg)] = { src: 'Kss MTC', n1: x.n1, n2: x.n2, n3: x.n3, n4: x.n4, skor: x.skor }; } });
      out.utama = u;
    } else if (t.key === 'mtc') {
      const rk = {}, cache = {};
      emp.forEach(function (e) {
        if (!e.gk) return;
        if (!cache[e.gk]) cache[e.gk] = spkNilaiRead_(e.gk, per.readable);
        const x = cache[e.gk][spkReg_(e.noReg)];
        if (x) rk[spkReg_(e.noReg)] = { src: 'Kss ' + e.gk, n1: x.n1, n2: x.n2, n3: x.n3, n4: x.n4, skor: x.skor };
      });
      out.rek = rk;
    }
  } catch (e) { /* tanpa nilai pembanding */ }
  return out;
}
// Status input nilai semua grup pada periode berjalan (khusus admin) untuk pesan pengingat WhatsApp
function spkNilaiStatus(token) {
  const ses = spkCek_(token);
  if (!ses.admin) throw new Error('Hanya admin yang bisa melihat status semua grup.');
  const per = spkPeriode_(0), groups = [];
  Object.keys(SPK_ROLE_SHEET).forEach(function (key) {
    const sheet = SPK_ROLE_SHEET[key], emp = spkNilaiEmp_(key);
    if (!emp.length) return;
    const saved = spkNilaiRead_(sheet, per.readable);
    const pend = emp.filter(function (e) { const s = saved[spkReg_(e.noReg)]; return !(s && s.n1 && s.n2); });
    groups.push({ grup: sheet, total: emp.length, done: emp.length - pend.length, pending: pend.length, lengkap: pend.length === 0 });
  });
  return { period: per.readable, day: per.day, isOpen: per.isOpen, dari: SPK_BUKA_DARI, sampai: SPK_BUKA_SAMPAI, groups: groups };
}
// ===== Izin koreksi nilai: nilai yang sudah terkirim hanya bisa diubah oleh non-admin bila admin menyetujui (sheet "Izin Koreksi"), setiap perubahan dicatat di "Log Koreksi Nilai" =====
const SPK_IZIN_HEAD = ['ID', 'TIMESTAMP', 'PERIODE', 'GRUP', 'PEMOHON', 'ROLE', 'ALASAN', 'STATUS', 'DIPROSES OLEH', 'TGL PROSES', 'CATATAN ADMIN', 'BERLAKU SAMPAI'];
const SPK_LOG_HEAD = ['TIMESTAMP', 'PERIODE', 'GRUP', 'NO.REG', 'NAMA', 'KUALITAS LAMA', 'KUANTITAS LAMA', 'KUALITAS BARU', 'KUANTITAS BARU', 'DIUBAH OLEH', 'DISETUJUI OLEH', 'ID IZIN'];
const SPK_IZIN_JAM = 24;   // izin berlaku sekian jam sejak disetujui, dan hanya SATU KALI pakai (otomatis "Terpakai" setelah koreksi tersimpan)
function spkEnsure_(name, head) {
  const ss = SpreadsheetApp.openById(SPK_SS_ID), want = String(name).toLowerCase();
  let sh = ss.getSheets().filter(function (x) { return x.getName().trim().toLowerCase() === want; })[0];
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); }
  if (sh.getLastRow() === 0) { sh.appendRow(head); sh.setFrozenRows(1); }
  return sh;
}
function spkIzinRows_() {
  const sh = spkEnsure_('Izin Koreksi', SPK_IZIN_HEAD), v = sh.getDataRange().getValues(), rows = [];
  const dt = function (x) { return x instanceof Date ? x : null; };
  for (let r = 1; r < v.length; r++) {
    if (!str_(v[r][0]).trim()) continue;
    rows.push({ row: r + 1, id: str_(v[r][0]), ts: dt(v[r][1]), periode: str_(v[r][2]).trim(), grup: str_(v[r][3]).trim(), pemohon: str_(v[r][4]), role: str_(v[r][5]), alasan: str_(v[r][6]), status: str_(v[r][7]).trim(), oleh: str_(v[r][8]), proses: dt(v[r][9]), catatan: str_(v[r][10]), sampai: dt(v[r][11]) });
  }
  return { sh: sh, rows: rows };
}
function spkIzinFmt_(d) { return d ? Utilities.formatDate(d, 'Asia/Jakarta', 'dd/MM/yyyy HH:mm') : ''; }
function spkIzinOut_(x) { return x ? { id: x.id, status: x.status, alasan: x.alasan, pemohon: x.pemohon, grup: x.grup, periode: x.periode, role: x.role, oleh: x.oleh, catatan: x.catatan, sampai: spkIzinFmt_(x.sampai), diajukan: spkIzinFmt_(x.ts), diproses: spkIzinFmt_(x.proses) } : null; }
function spkIzinNow_(rows, per, grup) {   // izin terbaru untuk periode + grup; yang Disetujui tetapi lewat masa berlaku dianggap Kadaluarsa
  const now = new Date().getTime(); let best = null;
  rows.forEach(function (x) {
    if (x.periode !== per || x.grup !== grup) return;
    if (x.status === 'Disetujui' && x.sampai && x.sampai.getTime() < now) x.status = 'Kadaluarsa';
    if (!best || x.row > best.row) best = x;
  });
  return best;
}
function spkIzinStatus_(per, grup) { return spkIzinOut_(spkIzinNow_(spkIzinRows_().rows, per, grup)); }
function spkIzinReq(token, asRole, alasan) {
  const ses = spkCek_(token), t = spkNilaiTarget_(ses, asRole), per = spkPeriode_(0);
  if (ses.admin) throw new Error('Admin tidak perlu izin: langsung gunakan Buka kunci.');
  alasan = str_(alasan).replace(/\s+/g, ' ').trim();
  if (alasan.length < 5) throw new Error('Tulis alasan koreksi (minimal 5 huruf).');
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const R = spkIzinRows_(), cur = spkIzinNow_(R.rows, per.readable, t.sheet);
    if (cur && (cur.status === 'Menunggu' || cur.status === 'Disetujui')) return spkIzinOut_(cur);   // sudah ada permintaan / izin aktif
    const id = 'IZ' + Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyMMddHHmmss') + Math.floor(Math.random() * 90 + 10);
    R.sh.appendRow([id, new Date(), per.readable, t.sheet, ses.name, ses.role, alasan, 'Menunggu', '', '', '', '']);
    SpreadsheetApp.flush();
    return spkIzinOut_(spkIzinNow_(spkIzinRows_().rows, per.readable, t.sheet));
  } finally { lock.releaseLock(); }
}
function spkIzinList(token) {
  const ses = spkCek_(token);
  if (!ses.admin) throw new Error('Hanya admin yang bisa melihat permintaan buka kunci.');
  const R = spkIzinRows_(), now = new Date().getTime();
  R.rows.forEach(function (x) { if (x.status === 'Disetujui' && x.sampai && x.sampai.getTime() < now) x.status = 'Kadaluarsa'; });
  const wait = R.rows.filter(function (x) { return x.status === 'Menunggu'; }).reverse();
  const done = R.rows.filter(function (x) { return x.status !== 'Menunggu'; }).slice(-8).reverse();
  return { menunggu: wait.map(spkIzinOut_), terakhir: done.map(spkIzinOut_), jam: SPK_IZIN_JAM };
}
function spkIzinDecide(token, id, setuju, catatan) {
  const ses = spkCek_(token);
  if (!ses.admin) throw new Error('Hanya admin yang bisa menyetujui atau menolak.');
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const R = spkIzinRows_(), x = R.rows.filter(function (q) { return q.id === str_(id); })[0];
    if (!x) throw new Error('Permintaan tidak ditemukan.');
    if (x.status !== 'Menunggu') throw new Error('Permintaan ini sudah diproses (' + x.status + ').');
    const now = new Date(), ok = setuju === true || setuju === 'true' || setuju === 1;
    R.sh.getRange(x.row, 8, 1, 5).setValues([[ok ? 'Disetujui' : 'Ditolak', ses.name, now, str_(catatan).trim(), ok ? new Date(now.getTime() + SPK_IZIN_JAM * 3600000) : '']]);
    SpreadsheetApp.flush();
    return { ok: true, status: ok ? 'Disetujui' : 'Ditolak' };
  } finally { lock.releaseLock(); }
}

function spkNilaiSave(token, asRole, records) {
  const ses = spkCek_(token), t = spkNilaiTarget_(ses, asRole), per = spkPeriode_(0);
  if (!per.isOpen && !ses.admin) throw new Error('Input ditutup. Dibuka tanggal ' + SPK_BUKA_DARI + '-' + SPK_BUKA_SAMPAI + ' tiap bulan.');
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const emp = {}; spkNilaiEmp_(t.key).forEach(function (e) { emp[spkReg_(e.noReg)] = e; });
    const sh = spkNilaiSheet_(t.sheet), v = sh.getDataRange().getDisplayValues(), c = spkNilaiCols_(v[0]), W = Math.max(v[0].length, 9);
    const idx = {};
    for (let r = 1; r < v.length; r++) if (str_(v[r][c['PERIODE']]).trim() === per.readable) idx[spkReg_(v[r][c['NO.REG']])] = r + 1;
    // Koreksi nilai yang SUDAH terkirim: non-admin wajib punya izin admin (satu kali pakai); semua perubahan dicatat di "Log Koreksi Nilai"
    const ubah = [];
    (records || []).forEach(function (rec) {
      const rr = idx[spkReg_(rec.noReg)]; if (!(rr > 0)) return;
      const o1 = Number(v[rr - 1][c['KUALITAS']]), o2 = Number(v[rr - 1][c['KUANTITAS']]), q1 = Number(rec.nil1), q2 = Number(rec.nil2);
      if (o1 >= 1 && o2 >= 1 && (o1 !== q1 || o2 !== q2)) ubah.push({ rec: rec, o1: o1, o2: o2, q1: q1, q2: q2 });
    });
    let izin = null;
    if (ubah.length) {
      if (!ses.admin) {
        const cur = spkIzinNow_(spkIzinRows_().rows, per.readable, t.sheet);
        if (!cur || cur.status !== 'Disetujui') throw new Error('Nilai periode ' + per.readable + ' sudah terkirim dan terkunci. Perubahan ' + ubah.length + ' nilai butuh persetujuan admin: ajukan "Buka kunci" lebih dulu.');
        izin = cur;
      }
    }
    const results = [], add = [];
    (records || []).forEach(function (rec) {
      const key = spkReg_(rec.noReg), e = emp[key], n1 = Number(rec.nil1), n2 = Number(rec.nil2);
      if (!e) return results.push({ noReg: rec.noReg, status: 'error', msg: 'Bukan karyawan aktif grup ' + t.sheet });
      if ([n1, n2].some(function (n) { return !(n >= 1 && n <= 5 && n % 1 === 0); })) return results.push({ noReg: rec.noReg, status: 'error', msg: 'Nilai harus 1-5' });
      const line = new Array(W).fill('');
      line[c['TIMESTAMPS']] = new Date(); line[c['GRUP']] = t.sheet; line[c['NO.REG']] = e.noReg; line[c['NAMA']] = e.nama; line[c['JAB']] = e.jab;
      line[c['KUALITAS']] = n1; line[c['KUANTITAS']] = n2; line[c['SKOR']] = n1 + n2; line[c['PERIODE']] = per.readable;
      if (idx[key] > 0) { sh.getRange(idx[key], 1, 1, W).setValues([line]); results.push({ noReg: e.noReg, status: 'updated' }); }
      else if (!idx[key]) { add.push(line); idx[key] = -1; results.push({ noReg: e.noReg, status: 'new' }); }
      else results.push({ noReg: e.noReg, status: 'updated' });
    });
    if (add.length) {
      const start = sh.getLastRow() + 1;
      sh.getRange(start, c['NO.REG'] + 1, add.length, 1).setNumberFormat('@');
      sh.getRange(start, 1, add.length, W).setValues(add);
    }
    if (ubah.length) {
      try {
        const lg = spkEnsure_('Log Koreksi Nilai', SPK_LOG_HEAD), now = new Date();
        const lines = ubah.map(function (u) { const e = emp[spkReg_(u.rec.noReg)] || {}; return [now, per.readable, t.sheet, e.noReg || u.rec.noReg, e.nama || '', u.o1, u.o2, u.q1, u.q2, ses.name, izin ? izin.oleh : '(admin)', izin ? izin.id : '']; });
        lg.getRange(lg.getLastRow() + 1, 1, lines.length, SPK_LOG_HEAD.length).setValues(lines);
        if (izin) spkIzinRows_().sh.getRange(izin.row, 8).setValue('Terpakai');
      } catch (eLg) { /* pencatatan gagal tidak membatalkan simpan */ }
    }
    SpreadsheetApp.flush();
    return { results: results };
  } finally { lock.releaseLock(); }
}

// ===== HRMS: sub tab Penilaian dan Absensi (membaca sheet "Penilaian" dan "Absensi", hanya baca) =====
// Admin: semua baris. Role lain: hanya baris karyawan di grupnya (dicocokkan lewat kolom NO.REG, atau kolom Role/Grup bila tidak ada NO.REG).
function spkTabel(token, sheetName) {
  const ses = spkCek_(token);
  if (['Penilaian', 'Absensi'].indexOf(sheetName) < 0) throw new Error('Sheet tidak dikenal.');
  if (!ses.key) throw new Error('Role akun ini kosong di sheet "User". Hubungi admin.');
  const v = spkSheet_(sheetName).getDataRange().getDisplayValues();
  if (!v.length) return { headers: [], rows: [], admin: !!ses.admin };
  let n = v[0].length;
  while (n > 0 && !str_(v[0][n - 1]).trim()) n--;
  const hn = v[0].slice(0, n).map(spkNorm_), headers = v[0].slice(0, n).map(function (x) { return str_(x).trim(); });
  let rows = v.slice(1).map(function (r) { return r.slice(0, n); }).filter(function (r) { return r.some(function (c) { return str_(c).trim(); }); });
  if (!ses.admin) {
    const iReg = hn.findIndex(function (x) { return /^no\.?\s?reg$/.test(x); });
    const iRole = hn.findIndex(function (x) { return /^(role|roles|grup|group)$/.test(x); });
    if (iReg >= 0) {
      const ok = {}; spkNilaiEmp_(ses.key).forEach(function (e) { ok[spkReg_(e.noReg)] = 1; });
      rows = rows.filter(function (r) { return ok[spkReg_(r[iReg])]; });
      const iGr = hn.findIndex(function (x) { return /^(grup|group)$/.test(x); }), shn = (SPK_ROLE_SHEET[ses.key] || '').toLowerCase();
      if (iGr >= 0 && shn && sheetName === 'Penilaian') {   // operator MTC punya 2 penilaian (MTC dan grupnya): tiap role hanya melihat baris dari sheet-nya sendiri, tidak dobel
        rows = rows.filter(function (r) { const g = spkKey_(r[iGr]).replace(/^(kss|grup|group)/, ''); return !g || g === shn; });
      }
    } else if (iRole >= 0) {
      const sh = SPK_ROLE_SHEET[ses.key] || '';
      rows = rows.filter(function (r) { const c = spkKey_(r[iRole]); return c === ses.key || (sh && c === sh.toLowerCase()); });
    } else throw new Error('Sheet ' + sheetName + ' tidak punya kolom NO.REG atau Role/Grup, jadi data tidak bisa dibatasi per role.');
  }
  // Penilaian: baris yang sudah diinput lewat modul Input Nilai (sheet nilai A/B/C/NS/MTC/LAB/QC) tetapi belum ada di sheet "Penilaian" ikut ditampilkan, supaya bulan terbaru tidak hilang.
  let tambah = 0;
  if (sheetName === 'Penilaian') {
    try {
      const nk = function (x) { return String(x == null ? '' : x).toLowerCase().replace(/[^a-z0-9]/g, ''); };
      const gk = function (x) { return spkKey_(x).replace(/^(kss|grup|group)/, ''); };
      const iP = hn.findIndex(function (x) { return /^periode/.test(x); }), iRg = hn.findIndex(function (x) { return /^no\.?\s?reg$/.test(x); }), iG2 = hn.findIndex(function (x) { return /^(grup|group)$/.test(x); });
      if (iP >= 0 && iRg >= 0) {
        const have = {}; rows.forEach(function (r) { have[nk(r[iP]) + '|' + spkReg_(r[iRg]) + '|' + (iG2 >= 0 ? gk(r[iG2]) : '')] = 1; });
        const sheets = ses.admin ? Object.keys(SPK_ROLE_SHEET).map(function (x) { return SPK_ROLE_SHEET[x]; }) : [SPK_ROLE_SHEET[ses.key]].filter(function (x) { return x; });
        const ss = SpreadsheetApp.openById(SPK_SS_ID), all = ss.getSheets();
        sheets.forEach(function (nm) {
          const sh = all.filter(function (s) { return s.getName().trim().toLowerCase() === nm.toLowerCase(); })[0];
          if (!sh || sh.getLastRow() < 2) return;
          const nv = sh.getDataRange().getDisplayValues(), nh = nv[0].map(nk), g = nm.toLowerCase();
          const col = hn.map(function (h) { return nh.indexOf(nk(h)); });
          for (let r = 1; r < nv.length; r++) {
            const row = nv[r], per = nk(row[col[iP]]), reg = spkReg_(row[col[iRg]]);
            if (!per || !reg) continue;
            if (have[per + '|' + reg + '|' + g] || have[per + '|' + reg + '|']) continue;
            have[per + '|' + reg + '|' + g] = 1;
            const out = col.map(function (ci, ix) { return ci >= 0 ? str_(row[ci]).trim() : (ix === iG2 ? nm : ''); });
            rows.push(out); tambah++;
          }
        });
      }
    } catch (eT) { /* tanpa tambahan */ }
  }
  return { headers: headers, rows: rows, admin: !!ses.admin, tambah: tambah };
}

// Diagnosa SPK: jalankan dari editor Apps Script (pilih diagnosaSpk > Run), lalu buka Execution log dan kirim hasilnya.
// Menampilkan nama sheet, judul kolom, kolom yang dikenali, role tiap akun (password disamarkan), dan jumlah karyawan per grup.
function diagnosaSpk() {
  const ss = SpreadsheetApp.openById(SPK_SS_ID);
  Logger.log('Sheet: ' + ss.getSheets().map(function (s) { return '"' + s.getName() + '" (' + s.getLastRow() + ' baris)'; }).join(', '));
  const su = spkSheet_('user').getDataRange().getDisplayValues();
  Logger.log('USER judul: ' + JSON.stringify(su[0]));
  const c = spkUserCols_(su[0].map(spkNorm_));
  Logger.log('USER kolom dikenali -> akun:' + c.u + ' password:' + c.p + ' role:' + c.r + ' rules:' + c.k);
  for (let r = 1; r < su.length; r++) {
    if (!su[r].some(function (x) { return str_(x).trim(); })) continue;
    Logger.log('  akun="' + su[r][c.u] + '" password=' + (str_(su[r][c.p]) ? '(terisi)' : '(KOSONG)') + ' rules="' + (c.k >= 0 ? su[r][c.k] : '') + '" admin=' + spkAdmin_(su[r][c.r], c.k >= 0 ? su[r][c.k] : ''));
  }
  const se = spkSheet_('Employe').getDataRange().getDisplayValues();
  Logger.log('EMPLOYE judul: ' + JSON.stringify(se[0]));
  const iR = se[0].map(spkNorm_).findIndex(function (x) { return /^(role|roles)$/.test(x); });
  Logger.log('EMPLOYE kolom Role: ' + iR);
  if (iR >= 0) {
    const cnt = {};
    for (let r = 1; r < se.length; r++) { if (!se[r].some(function (x) { return str_(x).trim(); })) continue; const k = '"' + str_(se[r][iR]).trim() + '"'; cnt[k] = (cnt[k] || 0) + 1; }
    Object.keys(cnt).forEach(function (k) { Logger.log('  isi Role ' + k + ': ' + cnt[k] + ' karyawan'); });
  }
  ['Penilaian', 'Absensi'].forEach(function (nm) {
    try { const d = spkSheet_(nm).getDataRange().getDisplayValues(); Logger.log(nm.toUpperCase() + ' judul: ' + JSON.stringify(d[0]) + ' | ' + (d.length - 1) + ' baris | contoh baris 2: ' + JSON.stringify(d[1] || [])); }
    catch (e) { Logger.log(nm.toUpperCase() + ': ' + e.message); }
  });
}
/* ===== Chatbot pencarian DyePocket (gratis, READ-ONLY, tanpa AI eksternal) =====
   Hanya memanggil fungsi baca yang sudah ada. Tidak menulis spreadsheet.
   Sengaja TIDAK memakai: getKimia('kritikal') & getKimiaOut (bisa menulis/membuat
   sheet), getList('plan') (bisa migrasi alokasi), dan data SPK (login karyawan). */
function chatNorm_(s){return String(s==null?'':s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function chatCompact_(s){return chatNorm_(s).replace(/ /g,'')}
function chatRows_(data){
  if(!data)return[];
  if(Array.isArray(data))return data;
  if(data.headers&&Array.isArray(data.rows))return data.rows.map(function(r){
    if(!Array.isArray(r))return r;var o={};
    data.headers.forEach(function(h,i){if(h&&r[i]!==''&&r[i]!=null)o[h]=r[i]});return o});
  if(Array.isArray(data.data))return data.data;
  if(Array.isArray(data.rows))return data.rows;
  if(Array.isArray(data.list))return data.list;
  if(Array.isArray(data.items))return data.items;
  if(Array.isArray(data.hasil))return data.hasil;
  return[data];
}
function chatRowText_(row){
  if(row==null)return'';
  if(typeof row!=='object')return String(row);
  return Object.keys(row).map(function(k){var v=row[k];
    return (v&&typeof v==='object')?JSON.stringify(v):String(v==null?'':v)}).join(' ');
}
function chatMatch_(rows,tokens,phrase){
  if(!tokens.length)return rows.slice();
  var scored=[];
  rows.forEach(function(row){
    var t=chatNorm_(chatRowText_(row)),c=t.replace(/ /g,''),score=0,hit=0;
    tokens.forEach(function(tok){var tc=chatCompact_(tok);
      if(tc&&c.indexOf(tc)>=0){hit++;score+=tc.length>=5?3:1}});
    if(phrase&&t.indexOf(phrase)>=0)score+=5;
    if(hit===tokens.length)scored.push({row:row,score:score});
    else if(tokens.length>1&&hit>=Math.ceil(tokens.length/2))scored.push({row:row,score:score-2});
  });
  scored.sort(function(a,b){return b.score-a.score});
  return scored.map(function(x){return x.row});
}
function chatCard_(title,source,page,row){
  var lines=[];
  if(row&&typeof row==='object'&&!Array.isArray(row)){
    Object.keys(row).forEach(function(k){var v=row[k];
      if(v===''||v==null||typeof v==='object')return;
      if(lines.length<9&&k.indexOf('row')<0&&k.length>2)lines.push(k+': '+String(v).slice(0,90))});
  }else if(row!=null)lines.push(String(row).slice(0,160));
  var head=title;
  if(row&&typeof row==='object'){
    var keys=Object.keys(row);
    for(var i=0;i<keys.length;i++){var k=keys[i].toLowerCase();
      if(/kikc|lot|kode|nama|warna|corak|item|supplier|mesin|no /.test(k)&&row[keys[i]]){head=String(row[keys[i]]).slice(0,70);break}}
  }
  return{title:head,source:source,page:page,lines:lines};
}
function chatKritikal_(){
  /* Baca langsung sheet Kritikal (tanpa menulis item baru seperti getKimia). */
  var out=[];
  (typeof KRITIKAL_SS_IDS!=='undefined'?KRITIKAL_SS_IDS:[]).forEach(function(id){
    try{var sh=SpreadsheetApp.openById(id).getSheetByName('Kritikal');if(!sh)return;
      var v=sh.getDataRange().getDisplayValues();if(v.length<3)return;
      var head=v[0];
      for(var r=2;r<v.length;r++){var o={},any=false;
        head.forEach(function(h,i){if(h&&v[r][i]){o[h]=v[r][i];any=true}});
        if(any)out.push(o)}
    }catch(e){}
  });
  return out;
}
function chatSearchSlow_(query,mode){
  var q=String(query||'').trim();
  var help='Contoh: "lot AHN26J001 di mana", "stok kimia soda", "outstanding hari ini", "packing hari ini", "celup mesin 5", "delivery terlewat", "corak AP01A", "resep lot …", "stok SOFT", "plan hari ini", "WOD …", "GRM …".';
  if(q.length<3)return{answer:'Pertanyaannya terlalu pendek. Sebutkan kode lot/KIKC, warna, nama kimia, atau kata kunci data. '+help,cards:[]};
  var nq=chatNorm_(q);
  function has(words){return words.some(function(w){return (' '+nq+' ').indexOf(' '+w+' ')>=0||nq.indexOf(w)>=0})}
  var intent={
    outstanding:has(['outstanding','terlewat','lewat','telat','terlambat','miss']),
    packing:has(['packing','pack','kemas']),
    celup:has(['celup','dyeing','mesin']),
    delivery:has(['delivery','kirim','pengiriman']),
    kimia:has(['kimia','kritikal','booked','booking','stok','stock','soda','garam','dye','pewarna','bon','mutasi','kamus']),
    resep:has(['resep','formula','recipe']),
    corak:has(['corak','warna','pidang','hank','amak','goyor']),
    soft:has(['soft','softener','pelembut']),
    rph:has(['rph','realisasi']),
    plan:has(['plan','rencana','jadwal','sisa order','pending']),
    wod:has(['wod']),
    grm:has(['grm','gramasi']),
    supplier:has(['supplier','pemasok']),
    spk:has(['spk'])
  };
  if(intent.spk)return{answer:'Data SPK adalah penilaian/absensi karyawan yang dilindungi login, jadi tidak saya tampilkan lewat chatbot. Silakan buka halaman SPK dan login di sana.',cards:[{title:'SPK',source:'Login karyawan',page:'page5.html',lines:['Buka halaman SPK untuk login.']}]};
  var stop=('cari carikan tolong saya ingin mau tanya apa berapa siapa dimana di mana kapan bagaimana kenapa lot kikc data info status posisi ada yang dan atau untuk dari ke hari ini kemarin besok semua tampilkan lihat cek check please the of stok stock kimia kritikal booked booking packing pack kemas celup delivery kirim pengiriman outstanding terlewat lewat telat terlambat miss resep formula corak warna soft rph realisasi plan rencana jadwal wod grm gramasi supplier mesin dyeing').split(' ');
  var tokens=nq.split(' ').filter(function(t){return t.length>=2&&stop.indexOf(t)<0});
  var term=tokens.join(' ');
  var today=new Date(),tz='Asia/Jakarta';
  var dmy=function(d){return Utilities.formatDate(d,tz,'dd/MM/yyyy')};
  var dateFilter='';
  if(/hari ini/.test(nq))dateFilter=dmy(today);
  else if(/kemarin/.test(nq))dateFilter=dmy(new Date(today.getTime()-864e5));
  var groups=[],errors=[];
  function addGroup(title,source,page,rows,preFiltered){
    try{
      var list=chatRows_(rows);
      if(dateFilter&&!preFiltered){
        var byDate=list.filter(function(r){return chatRowText_(r).indexOf(dateFilter)>=0});
        if(byDate.length)list=byDate;
      }
      var matched=preFiltered?list:chatMatch_(list,tokens,term);
      if(matched.length)groups.push({title:title,source:source,page:page,total:matched.length,rows:matched.slice(0,4)});
    }catch(e){errors.push(title+': '+e.message)}
  }
  function safe(title,fn){try{return fn()}catch(e){errors.push(title+': '+e.message);return null}}
  var codeLike=/^[a-z]{2,}[0-9]/.test(term.replace(/ /g,''))&&term.replace(/ /g,'').length>=7;var specific=intent.outstanding||intent.packing||intent.celup||intent.delivery||intent.kimia||intent.resep||intent.corak||intent.soft||intent.rph||intent.plan||intent.wod||intent.grm;
  /* Lot / WIP / Plan / WOD: pencarian lintas tanggal yang sudah ada */
  if(term&&(!specific||intent.plan||intent.delivery||intent.packing||intent.celup||intent.resep))
    addGroup('Posisi lot / WIP','WIP YD','index.html',safe('WIP',function(){return cariData(term,mode||'admin')}),true);
  if(term&&(!specific||intent.plan))
    if(intent.plan||!codeLike)addGroup('Plan / Sisa Order','Plan','index.html',safe('Plan',function(){return cariPlan(term)}),true);
  if(term&&(!specific||intent.wod||intent.corak))
    addGroup('WOD','WOD','index.html',safe('WOD',function(){return cariWod(term)}),true);
  if(intent.plan&&!term)
    addGroup('Plan hari ini','Plan Harian','index.html',safe('Plan hari ini',function(){return getPlanHari(Utilities.formatDate(today,tz,'yyyy-MM-dd'),'latest')}),false);
  if(intent.celup||(!specific&&!codeLike))
    addGroup('Celup (CLP)','CLP','index.html',safe('Celup',function(){return getList('clp')}),false);
  if(intent.grm||(!specific&&!codeLike))
    addGroup('GRM','GRM','index.html',safe('GRM',function(){return getList('grm')}),false);
  if(!specific||intent.packing){
    if(intent.packing||!codeLike)addGroup('Packing','PACK','page4.html',safe('Packing',function(){return getSheetList('pack',false,'','',term)}),!!term);
    if(intent.packing)if(term)addGroup('Detail Packing','PACK detail','page4.html',safe('Detail packing',function(){return getSheetList('packdetil',false,'','',term)}),!!term);
  }
  if(intent.rph||(!specific&&!codeLike))
    addGroup('RPH / Realisasi','RPH','page4.html',safe('RPH',function(){return getSheetList('rph',false,'','',term)}),!!term);
  if(intent.soft||intent.supplier||(!specific&&!codeLike)){
    addGroup('SOFT','SOFT','page4.html',safe('SOFT',function(){return getSheetList('soft',false,'','',term)}),!!term);
    if(intent.soft&&!term)addGroup('SOFT hari ini','SOFT harian','page4.html',safe('SOFT hari ini',function(){return getSoftHari(Utilities.formatDate(today,tz,'yyyy-MM-dd'))}),false);
    if(intent.supplier)addGroup('Referensi supplier/benang','SOFT ref','page4.html',safe('Supplier',function(){return getSoftRef()}),false);
  }
  if(intent.delivery||(term&&!specific&&!codeLike)){
    var del=safe('Delivery',function(){return getDelivery('','',false)});
    if(del){
      var drows=chatRows_(del);
      if(intent.delivery&&!term)drows=drows.filter(function(r){return /terlambat|telat|lewat/i.test(chatRowText_(r))});
      if(intent.delivery||!codeLike)addGroup('Delivery','Delivery','page4.html',drows,!term);
    }
  }
  if(intent.outstanding){
    if(mode==='admin'){
      addGroup('Outstanding / Terlewat','Outstanding','index.html',safe('Outstanding',function(){return getTerlewat(Utilities.formatDate(today,tz,'yyyy-MM-dd'),false,'admin')}),!term);
      addGroup('Terlewat (lewat)','Outstanding','index.html',safe('Terlewat',function(){return getTerlewatLewat(Utilities.formatDate(today,tz,'yyyy-MM-dd'),false,'admin')}),!term);
    }else errors.push('Outstanding hanya untuk mode Admin');
  }
  if(intent.kimia||intent.resep||(!specific&&!codeLike)){
    if(!codeLike)addGroup('Kimia Kritikal','Kritikal','page3.html',safe('Kritikal',function(){return chatKritikal_()}),false);
    if(!codeLike)addGroup('Kimia Booked/Booking','Booking','page3.html',safe('Booking',function(){return getKimia('booking')}),false);
    if(intent.kimia||term)addGroup('Mutasi stok kimia','Mutasi','page3.html',safe('Mutasi',function(){return getKimia('mutasi')}),false);
    addGroup('Resep per lot','Resep','page3.html',safe('Resep',function(){return getKimia('resep',term)}),false);
    if(intent.resep||intent.kimia){
      addGroup('Lot Confirmed','Confirmed','page3.html',safe('Confirmed',function(){return getKimia('conf')}),false);
      addGroup('Kamus kimia','Kamus','page3.html',safe('Kamus',function(){return getKimia('kamus')}),false);
      addGroup('Bon kimia','Bon','page3.html',safe('Bon',function(){return getKimia('bon')}),false);
      addGroup('Kimia open','Open','page3.html',safe('Open',function(){return getKimia('open')}),false);
    }
  }
  if(intent.corak||(!specific&&term&&!codeLike)){
    addGroup('Corak / Pidang','Corak','page2.html',safe('Corak',function(){return getPidang()}),false);
    if(intent.corak){
      if(term)addGroup('Hank Amak','WOD customer','page2.html',safe('Amak',function(){return getWodCust('amak')}),false);
      if(term)addGroup('Hank Goyor','WOD customer','page2.html',safe('Goyor',function(){return getWodCust('goyor')}),false);
      if(term)addGroup('Master corak','Master','page2.html',safe('Master corak',function(){return getWodCust('master')}),false);
    }
  }
  if(intent.celup&&has(['mesin','stop','kapasitas'])){
    var mesin=safe('Mesin',function(){return readMesinStop_()});
    if(mesin)addGroup('Mesin stop','Mesin','index.html',Object.keys(mesin).map(function(k){return{Mesin:k,Info:JSON.stringify(mesin[k]).slice(0,140)}}),false);
  }
  if(!groups.length){
    return{answer:'Tidak ditemukan data untuk "'+q+'". Coba kode lot/KIKC yang lebih lengkap, nama warna/corak, atau nama kimia tanpa kata tambahan. '+help+(errors.length?' (Sebagian sumber tidak terbaca: '+errors.slice(0,3).join('; ')+')':''),cards:[]};
  }
  var cards=[],summary=[];
  groups.slice(0,8).forEach(function(g){
    summary.push(g.title+' '+g.total);
    g.rows.forEach(function(row){if(cards.length<24)cards.push(chatCard_(g.title,g.source,g.page,row))});
  });
  var answer='Ditemukan '+summary.join(' · ')+(term?' untuk "'+term+'"':'')+'. Berikut hasil teratasnya (read-only, data tidak diubah):';
  if(errors.length)answer+=' Catatan: '+errors.slice(0,2).join('; ')+'.';
  return{answer:answer,cards:cards,groups:summary};
}
function chatFastLot_(term){try{var sh=SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('WIP YD (Jawaban)');if(!sh)return null;var lr=sh.getLastRow(),lc=sh.getLastColumn();var head=sh.getRange(1,1,1,lc).getDisplayValues()[0];var found=sh.getRange(2,3,Math.max(1,lr-1),1).createTextFinder(term).matchEntireCell(true).findAll();var rows=[];for(var j=Math.max(0,found.length-12);j<found.length;j++){var vals=sh.getRange(found[j].getRow(),1,1,lc).getDisplayValues()[0];var o={};for(var c=0;c<lc;c++){if(head[c]&&vals[c])o[head[c]]=vals[c]}rows.push(o)}return rows}catch(e){return null}} /* Cache bertingkat DyeBot: posisi lot/KIKC persis 30 dtk; operasional 2 mnt; referensi murni 10 mnt; tidak ditemukan 1 mnt. Campuran memakai TTL terpendek. */ function chatCacheTtl_(q,res){var groups=(res&&res.groups)||[];if(!groups.length)return 60;var titles=groups.join(' | '),nq=String(q||'').toLowerCase();var exactLot=/WIP \/ Posisi Lot/.test(titles)||(/Posisi lot \/ WIP/.test(titles)&&/[a-z]{2,}\d[a-z0-9]*/.test(nq.replace(/\s+/g,'')));if(exactLot)return 30;var opGroup=/kimia|booking|outstanding|terlewat|packing|celup|delivery|rph|realisasi|plan|wod|grm|spk|mesin|bon kimia|lot confirmed|posisi lot|\bwip\b/i.test(titles);var refGroup=/corak|pidang|hank|master|resep|kamus|supplier|soft/i.test(titles);var opQuery=/kimia|kritikal|booked|booking|stok|stock|outstanding|terlewat|packing|celup|delivery|kirim|rph|realisasi|plan|rencana|jadwal|wod|grm|gramasi|spk|mesin|pending|sisa order/.test(nq);var refQuery=/corak|warna|pidang|hank|amak|goyor|master|resep|formula|recipe|supplier|pemasok|soft|softener|pelembut|kamus/.test(nq);/* 10 mnt hanya bila hasil dan maksud query murni referensi; query umum ikut mencari data operasional. */if(refGroup&&!opGroup&&refQuery&&!opQuery)return 600;return 120;} function chatSearch(query,mode){var q=String(query||'').trim();var cache=CacheService.getScriptCache();var key='dyebot_v2:'+(mode||'')+':'+q.toLowerCase().replace(/\s+/g,' ');try{var hit=cache.get(key);if(hit)return JSON.parse(hit)}catch(e){}var res=null;var m=q.match(/[A-Za-z]{2,}\d[A-Za-z0-9]*/);if(m&&!/kimia|resep|packing|corak|outstanding|delivery|celup|plan|wod|soft|rph|grm|spk/i.test(q)){var term=m[0].toUpperCase();var rows=chatFastLot_(term);if(rows){if(rows.length){res={answer:'Ditemukan WIP / Posisi Lot '+rows.length+' untuk "'+term+'". Berikut hasil teratasnya (indeks cepat, read-only):',cards:rows.slice(-4).map(function(r){return chatCard_(term,'WIP / Posisi Lot','index.html',r)}),groups:['WIP / Posisi Lot '+rows.length]}}else{var kr=[];try{kr=chatKritikal_().filter(function(r){return JSON.stringify(r).toUpperCase().indexOf(term)>=0})}catch(e){}if(kr.length){res={answer:'Ditemukan Kimia Kritikal '+kr.length+' untuk kode "'+term+'".',cards:kr.slice(0,4).map(function(r){return chatCard_(term,'Kimia Kritikal','page3.html',r)}),groups:['Kimia Kritikal '+kr.length]}}else{res={answer:'Tidak ditemukan lot/KIKC atau Kode ERP kimia "'+term+'" di data DyePocket. Coba periksa lagi kodenya, atau tanya contoh: lot AHN26L329 di mana, stok kimia soda, Outstanding hari ini.',cards:[],groups:[]}}}}}if(!res)res=chatSearchSlow_(query,mode);try{var s=JSON.stringify(res);if(s.length<90000)cache.put(key,s,chatCacheTtl_(q,res))}catch(e){}return res} API_FUNCS.chatSearch=function(a){return chatSearch(a[0],a[1])};
