// Konten halaman "pokja2" — diekstrak dari situs HTML lama.
// Nanti bisa dioverride via Firestore: collection "contents", doc "pokja2".
export const title = "Pokja II";
export const html = `
<main class="max-w-5xl mx-auto mt-10 p-6 bg-white shadow rounded-xl">
    <!-- Back Button -->
    <div class="mb-6">
      <button onclick="window.history.back()" class="flex items-center text-pink-600 hover:text-pink-800 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
        </svg>
        Kembali
      </button>
    </div>
    <h2 class="text-2xl font-bold text-pink-700 mb-4">Pokja II – Pendidikan dan Keterampilan</h2>
    <p>Pokja II berfokus pada peningkatan pengetahuan, keterampilan, dan pendidikan keluarga.</p>
    <h3 class="text-xl font-semibold text-pink-600 mt-6 mb-2">Kegiatan Utama:</h3>
    <ul class="list-disc list-inside space-y-1 mb-8">
      <li>Bazar UP2K (Usaha Peningkatan Pendapatan Keluarga).</li>
      <li>PAUD (Pendidikan Anak Usia Dini).</li>
      <li>Gemar Membaca.</li>
      <li>Cara Usaha Rumahan Menghasilkan Cuan.</li>
    </ul>

    <!-- Galeri Kegiatan -->
    <h3 class="text-xl font-semibold text-pink-600 mb-4">Galeri Kegiatan Pokja II</h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <!-- Gambar 1 -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        <div class="w-full h-64 bg-gray-100 flex items-center justify-center p-4">
          <img src="/images/bazar-up2k.jpg" alt="Bazar UP2K" class="max-h-full max-w-full object-contain">
        </div>
        <div class="p-4 mt-auto">
          <h4 class="font-semibold text-pink-700">Bazar UP2K</h4>
          <p class="text-sm text-gray-600 mt-1">Kegiatan bazar hasil kerajinan dan produk unggulan kelompok UP2K.</p>
        </div>
      </div>
      
      <!-- Gambar 2 -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        <div class="w-full h-64 bg-gray-100 flex items-center justify-center p-4">
          <img src="/images/paud.jpg" alt="Kegiatan PAUD" class="max-h-full max-w-full object-contain">
        </div>
        <div class="p-4 mt-auto">
          <h4 class="font-semibold text-pink-700">Pendidikan Anak Usia Dini</h4>
          <p class="text-sm text-gray-600 mt-1">Kegiatan pembelajaran kreatif untuk anak usia dini di PAUD.</p>
        </div>
      </div>
      
      <!-- Gambar 3 -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        <div class="w-full h-64 bg-gray-100 flex items-center justify-center p-4">
          <img src="/images/gemar-membaca.jpg" alt="Kegiatan Membaca" class="max-h-full max-w-full object-contain">
        </div>
        <div class="p-4 mt-auto">
          <h4 class="font-semibold text-pink-700">Gerakan Gemar Membaca</h4>
          <p class="text-sm text-gray-600 mt-1">Kegiatan membaca bersama untuk meningkatkan minat baca masyarakat.</p>
        </div>
      </div>
      
      <!-- Video Instagram -->
      <a href="https://www.instagram.com/reel/C5SLyDSvv2o/?igshid=MWhnMjdnNGZncDhrMA==" target="_blank" rel="noopener noreferrer" class="block h-full">
        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
          <div class="w-full h-64 relative group bg-gradient-to-br from-pink-100 to-pink-50">
            <!-- Video Cover -->
            <div class="absolute inset-0 flex items-center justify-center p-2">
              <img src="/images/logo-pkk.png" alt="Cover Video Pelatihan" class="h-full w-auto object-contain opacity-20">
            </div>
            <div class="relative z-10 w-full h-full flex items-center justify-center">
              <div class="text-center">
                <div class="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-3 transform group-hover:scale-110 transition-transform duration-300">
                  <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.94 12l-6.61 4.5V7.5L16.94 12z" />
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" />
                  </svg>
                </div>
                <p class="text-gray-700 font-medium">Tonton Video</p>
              </div>
            </div>
          </div>
          <div class="p-4 mt-auto border-t border-gray-100">
            <h4 class="font-semibold text-pink-700">Video Cara Usaha Rumahan Menghasilkan Cuan</h4>
            <p class="text-xs text-pink-400 mt-1">Klik untuk menonton di Instagram</p>
          </div>
        </div>
      </a>
    </div>
  </main>
`;
