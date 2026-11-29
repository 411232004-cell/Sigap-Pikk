// Konten halaman "pokja1" — diekstrak dari situs HTML lama.
// Nanti bisa dioverride via Firestore: collection "contents", doc "pokja1".
export const title = "Pokja I";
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
    <h2 class="text-2xl font-bold text-pink-700 mb-4">Pokja I - Penghayatan dan Pengamalan Pancasila (Bidang Pembinaan Karakter dan Ketahanan Keluarga)</h2>
    <p class="mb-4">
      Pokja I berfokus pada pembinaan karakter dan moral masyarakat melalui kegiatan yang menanamkan nilai-nilai
      Pancasila, keagamaan, serta semangat gotong royong di lingkungan keluarga dan masyarakat.
    </p>
    <h3 class="text-xl font-semibold text-pink-600 mt-4 mb-2">Kegiatan Utama:</h3>
    <ul class="list-disc list-inside space-y-1 mb-8">
      <li>Kegiatan Pengajian</li>
      <li>PIKK (Pendidikan dan Informasi Keluarga Kesejahteraan)</li>
      <li>Jingle PAREDI</li>
      <li>Kegiatan Simulasi</li>
      <li>Kegiatan Kerja Bakti</li>
    </ul>

    <!-- Galeri Kegiatan Pokja I -->
    <div class="mt-8">
      <h3 class="text-xl font-semibold text-pink-600 mb-4">Galeri Kegiatan Pokja I</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Foto 1 -->
        <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
          <div class="w-full h-56 bg-white flex items-center justify-center p-2">
            <img src="/images/pengajian.jpg" alt="Kegiatan Pengajian" class="max-h-full max-w-full object-contain">
          </div>
          <div class="p-4 text-center">
            <p class="text-sm font-semibold text-gray-700 tracking-wide uppercase text-pink-600">Kegiatan Pengajian Rutin</p>
            <p class="text-xs text-pink-500 mt-1">Pembinaan rohani dan keagamaan</p>
          </div>
        </div>
        
        <!-- Foto 2 -->
        <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
          <div class="w-full h-56 bg-white flex items-center justify-center p-2">
            <img src="/images/pikk.jpg" alt="Kegiatan PIKK" class="max-h-full max-w-full object-contain">
          </div>
          <div class="p-4 text-center">
            <p class="text-sm font-semibold text-gray-700 tracking-wide uppercase text-pink-600">Sosialisasi PIKK</p>
            <p class="text-xs text-pink-500 mt-1">Pendidikan keluarga sejahtera</p>
          </div>
        </div>
        
        <!-- Foto 3 -->
        <a href="https://www.instagram.com/reel/C9jLwmCP9Gh/" target="_blank" rel="noopener noreferrer" class="block">
          <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col">
            <div class="w-full h-56 relative group flex-grow">
              <!-- Video Cover -->
              <div class="absolute inset-0 bg-gradient-to-br from-pink-100 to-pink-50 flex items-center justify-center p-6">
                <img src="/images/logo-pkk.png" alt="Cover Jingle PAREDI" class="absolute inset-0 w-full h-full object-cover opacity-30">
                <div class="relative z-10 text-center">
                  <div class="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-3 transform group-hover:scale-110 transition-transform duration-300">
                    <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16.94 12l-6.61 4.5V7.5L16.94 12z" />
                      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" />
                    </svg>
                  </div>
                  <p class="text-gray-700 font-medium">Tonton Video Jingle PAREDI</p>
                </div>
              </div>
            </div>
            <div class="p-4 text-center border-t border-gray-100 mt-auto">
              <p class="text-sm font-semibold text-gray-700 tracking-wide uppercase text-pink-600">Jingle PAREDI</p>
              <p class="text-xs text-pink-400 mt-1">Klik untuk menonton di Instagram</p>
            </div>
          </div>
        </a>
        
        <!-- New Video Card -->
        <a href="https://www.instagram.com/reel/C5SOD0oPAuX/?igsh=MTJ1ZmNkY2k2YnRvcA==" target="_blank" rel="noopener noreferrer" class="block">
          <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col">
            <div class="w-full h-56 relative group flex-grow">
              <!-- Video Cover -->
              <div class="absolute inset-0 bg-gradient-to-br from-pink-100 to-pink-50 flex items-center justify-center p-6">
                <img src="/images/logo-pkk.png" alt="Cover Video Kegiatan" class="absolute inset-0 w-full h-full object-cover opacity-30">
                <div class="relative z-10 text-center">
                  <div class="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-3 transform group-hover:scale-110 transition-transform duration-300">
                    <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16.94 12l-6.61 4.5V7.5L16.94 12z" />
                      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" />
                    </svg>
                  </div>
                  <p class="text-gray-700 font-medium">Tonton Video Kegiatan</p>
                </div>
              </div>
            </div>
            <div class="p-4 text-center border-t border-gray-100 mt-auto">
              <p class="text-sm font-semibold text-gray-700 tracking-wide uppercase text-pink-600">Video Kegiatan- Pola Asuh Tepat Untuk Generasi Emas Bebas KDRT</p>
              <p class="text-xs text-pink-400 mt-1">Klik untuk menonton di Instagram</p>
            </div>
          </div>
        </a>
        
        <!-- Foto 4 -->
        <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
          <div class="w-full h-56 bg-white flex items-center justify-center p-2">
            <img src="/images/kegiatan-simulasi.jpg" alt="Kegiatan Simulasi" class="max-h-full max-w-full object-contain">
          </div>
          <div class="p-4 text-center">
            <p class="text-sm font-semibold text-gray-700 tracking-wide uppercase text-pink-600">Simulasi pola asuh anak dan remaja di era digital</p>
            <p class="text-xs text-pink-500 mt-1">Pelatihan kesiapsiagaan pola asuh anak dan remaja di era digital</p>
          </div>
        </div>
        
        <!-- Foto 5 -->
        <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
          <div class="w-full h-56 bg-white flex items-center justify-center p-2">
            <img src="/images/kegiatan-kerja-bakti.jpg" alt="Kegiatan Kerja Bakti" class="max-h-full max-w-full object-contain">
          </div>
          <div class="p-4 text-center">
            <p class="text-sm font-semibold text-gray-700 tracking-wide uppercase text-pink-600">Kerja Bakti Lingkungan</p>
            <p class="text-xs text-pink-500 mt-1">Gotong royong membersihkan lingkungan</p>
          </div>
        </div>
      </div>
    </div>
  </main>
`;
