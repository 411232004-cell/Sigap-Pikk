// Konten halaman "profil" — diekstrak dari situs HTML lama.
// Nanti bisa dioverride via Firestore: collection "contents", doc "profil".
export const title = "Profil";
export const html = `
<main class="max-w-5xl mx-auto mt-4 md:mt-10 p-4 sm:p-6 md:p-8 bg-white/90 backdrop-blur-sm shadow-xl rounded-xl border border-pink-100">
    <!-- Back Button -->
    <div class="mb-6">
      <button onclick="window.history.back()" class="flex items-center text-pink-600 hover:text-pink-800 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
        </svg>
        Kembali
      </button>
    </div>
    
    <!-- Foto Profil -->
    <div class="flex justify-center my-8">
      <div class="w-full max-w-2xl">
        <img src="/images/background-pkk.png" 
             alt="Kegiatan PKK" 
             class="w-full h-auto rounded-lg shadow-lg border-4 border-pink-200">
        <p class="text-center text-gray-600 mt-2 italic">Struktur Organisasi - TP PKK Kelurahan Duri Selatan</p>
      </div>
    </div>
  </main>

  <!-- CONTENT -->
  <main class="max-w-5xl mx-auto mt-10 p-8 bg-white/60 backdrop-blur-sm shadow-xl rounded-xl border border-pink-100">
    <h2 class="text-2xl font-bold text-pink-700 mb-4">Profil PIK PKK</h2>
    <p class="mb-3">
      Pusat Informasi dan PIK Care PKK adalah wadah kegiatan yang dibentuk untuk meningkatkan kesejahteraan
      keluarga melalui pembinaan, penyuluhan, dan pelayanan informasi bagi masyarakat.
    </p>
    <h3 class="text-xl font-semibold text-pink-600 mt-6 mb-2">Visi</h3>
    <p>Terwujud nya keluarga yg beriman , bertaqwa , berakhlak mulia, sehat, sejahtera, maju, mandiri, serta memiliki kesetaraan dan keadilan gender.</p>
    <h3 class="text-xl font-semibold text-pink-600 mt-6 mb-2">Misi</h3>
    <ul class="list-disc list-inside space-y-1 mb-8">
      <li>Garda terdepan dalam penyediaan informasi dan layanan konsultasi.</li>
    </ul>
  </main>
`;
