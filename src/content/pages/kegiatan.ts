// Konten halaman "kegiatan" — diekstrak dari situs HTML lama.
// Nanti bisa dioverride via Firestore: collection "contents", doc "kegiatan".
export const title = "Kegiatan";
export const html = `
<main class="max-w-5xl mx-auto mt-4 md:mt-10 p-4 sm:p-6 md:p-8 bg-white/90 backdrop-blur-sm shadow-xl rounded-xl border border-pink-100">
    <!-- Back Button -->
    <div class="flex justify-start mb-4">
      <button onclick="window.history.back()" class="flex items-center bg-pink-100 hover:bg-pink-200 text-pink-700 px-3 py-1.5 rounded-lg transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
        </svg>
        <span class="ml-1">Kembali</span>
      </button>
    </div>
    
    <h2 class="text-2xl font-bold text-pink-700 mb-6 text-center">Kegiatan Rutin TP PKK Kelurahan Duri Selatan</h2>
    
    <div class="mb-8">
      <h3 class="text-xl font-semibold text-pink-600 mb-4">Program Kegiatan</h3>
      <ul class="list-disc list-inside space-y-2 mb-6">
        <li>Monitoring posyandu.</li>
        <li>Monitoring Posbindu.</li>
        <li>Monitoring PSN.</li>
        <li>Piket di Hari Selasa dan Jum'at.</li>
        <li>Melaksanakan Pertemuan Rutin.</li>
        <li>Membuat Laporan Kegiatan.</li>
      </ul>
      <p class="text-gray-700">Kegiatan ini dilakukan rutin oleh tiap Pokja sesuai bidangnya.</p>
    </div>

    <!-- Galeri Foto Kegiatan -->
    <div class="mt-10">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- All images have been updated with h-64 class for larger display -->
        <!-- Foto 1 -->
        <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
          <img src="/images/monitoring-posyandu.jpg" alt="Kegiatan PKK 1" class="w-full h-64 object-contain bg-white p-2">
          <div class="p-4 text-center">
            <p class="text-sm font-semibold text-gray-700 tracking-wide uppercase text-pink-600">Monitoring Posyandu</p>
          </div>
        </div>
        
        <!-- Foto 2 -->
        <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
          <img src="/images/monitoring-posbindu.jpg" alt="Kegiatan PKK 2" class="w-full h-64 object-contain bg-white p-2">
          <div class="p-4 text-center">
            <p class="text-sm font-semibold text-gray-700 tracking-wide uppercase text-pink-600">Monitoring Posbindu</p>
          </div>
        </div>
        
        <!-- Foto 3 -->
        <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
          <img src="/images/monitoring-psn.jpg" alt="Kegiatan PKK 3" class="w-full h-64 object-contain bg-white p-2">
          <div class="p-4 text-center">
            <p class="text-sm font-semibold text-gray-700 tracking-wide uppercase text-pink-600">Monitoring PSN</p>
          </div>
        </div>
        
        <!-- Foto 4 -->
        <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
          <img src="/images/piket-selasa-jumat.jpg" alt="Kegiatan PKK 4" class="w-full h-64 object-contain bg-white p-2">
          <div class="p-4 text-center">
            <p class="text-sm font-semibold text-gray-700 tracking-wide uppercase text-pink-600">Piket Rutin</p>
          </div>
        </div>
        
        <!-- Foto 5 -->
        <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
          <img src="/images/pertemuan-rutin.jpg" alt="Kegiatan PKK 5" class="w-full h-64 object-contain bg-white p-2">
          <div class="p-4 text-center">
            <p class="text-sm font-semibold text-gray-700 tracking-wide uppercase text-pink-600">Pertemuan Rutin</p>
          </div>
        </div>
        
        <!-- Foto 6 -->
        <div class="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
          <img src="/images/pembuatan-laporan.jpg" alt="Kegiatan PKK 6" class="w-full h-64 object-contain bg-white p-2">
          <div class="p-4 text-center">
            <p class="text-sm font-semibold text-gray-700 tracking-wide uppercase text-pink-600">Pembuatan Laporan</p>
          </div>
        </div>
      </div>
    </div>
  </main>

`;
