// Konten halaman "data" — diekstrak dari situs HTML lama.
// Nanti bisa dioverride via Firestore: collection "contents", doc "data".
export const title = "Prestasi";
export const html = `
<main class="max-w-5xl mx-auto mt-4 md:mt-10 p-4 sm:p-6 md:p-8 bg-white/90 backdrop-blur-sm shadow-xl rounded-xl border border-pink-100 relative">
    <!-- Back Button -->
    <button onclick="window.history.back()" class="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center bg-pink-100 hover:bg-pink-200 text-pink-700 px-3 py-1.5 rounded-lg transition-colors z-10">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
      </svg>
      <span class="ml-1">Kembali</span>
    </button>
    
    <h1 class="text-3xl font-bold text-pink-600 text-center mb-8 pt-2">Prestasi PKK</h1>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8">
      <!-- Prestasi 2 -->
      <div class="prestasi-card bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-transform duration-300 hover:-translate-y-1 h-full flex flex-col">
        <div class="relative pt-[56.25%] overflow-hidden bg-gray-100 flex-shrink-0">
          <img src="/images/prestasi-2.jpg" alt="Prestasi 2 PIK PKK" class="absolute top-0 left-0 w-full h-full object-contain">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div class="absolute bottom-0 left-0 p-4 text-white">
            <h3 class="text-lg font-bold">Juara 2 Lomba PIK Keluarga Tingkat Kecamatan Tambora</h3>
            <p class="text-pink-200 text-sm">TP-PKK Kelurahan Duri Selatan</p>
          </div>
        </div>
        <div class="p-4 sm:p-6 flex-grow flex flex-col">
          <p class="text-gray-700 text-sm">Mendapatkan penghargaan inovasi terbaik untuk program pemberdayaan masyarakat dalam rangka meningkatkan kesejahteraan keluarga.</p>
        </div>
      </div>

      <!-- Prestasi 3 - Instagram Post -->
      <a href="https://www.instagram.com/p/C9RylwWPhXZ/?img_index=2&igsh=a3FvYjg1Z3d0YTQ5" target="_blank" rel="noopener noreferrer" class="block h-full">
        <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
          <!-- Cover Image -->
          <div class="relative pt-[56.25%] overflow-hidden bg-gray-100 flex-shrink-0">
            <img src="/images/intagram-post.jpg" alt="Cover Instagram PIK PKK" class="absolute top-0 left-0 w-full h-full object-contain">
            <div class="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div class="bg-white/80 hover:bg-white/90 rounded-full p-4 transition-all duration-300 transform hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-pink-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
                </svg>
              </div>
            </div>
            <div class="absolute top-3 right-3 bg-white/80 backdrop-blur-sm rounded-full p-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
              </svg>
            </div>
          </div>
          
          <!-- Instagram Content -->
          <div class="p-4 flex-grow flex flex-col">
            <div class="flex items-center mb-3">
              <div class="bg-white rounded-full p-1 border border-gray-200 mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                </svg>
              </div>
              <span class="font-medium text-gray-800">@pkk.kelurahanduriselatan</span>
            </div>
            <h3 class="font-semibold text-pink-600 mb-2">Kelurahan Duri Selatan Meraih Juara 2 Lomba Vlog Tingkat Kota Administrasi Jakarta Barat</h3>
            <p class="text-gray-700 text-sm">Dalam Rangka Pelaksanaan Peringatann Hari Kesatuan Gerak PKK (HKGPKK) Ke-52 dengan tema "Keluarga Indonesia Lindungi Anak Terhadap Kekerasan Seksual (KILAS)"</p>
            <div class="mt-3 flex items-center text-pink-500 text-sm font-medium">
              <span>Lihat di Instagram</span>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </div>
          
          <!-- Footer with Hashtags -->
          <div class="px-4 py-3 bg-gray-50 border-t border-gray-100">
            <div class="flex flex-wrap gap-2">
              <span class="text-xs text-pink-600">#PKK</span>
              <span class="text-xs text-pink-600">#DuriSelatanBerkarya</span>
              <span class="text-xs text-pink-600">#Pokja1</span>
            </div>
          </div>
        </div>
      </a>
    </div>

    <!-- Instagram Video Card -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      <!-- Prestasi 4 - Instagram Video -->
      <a href="https://www.instagram.com/reel/C8v6A62PVS_/?igsh=MWEydmh0aXZneGFwZQ%3D%3D" target="_blank" rel="noopener noreferrer" class="block h-full">
        <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
          <!-- Video Thumbnail with Play Button -->
          <div class="relative pt-[56.25%] overflow-hidden bg-gray-100 flex-shrink-0">
            <img src="/images/cover-video.jpg" alt="Video Instagram PIK PKK" class="absolute top-0 left-0 w-full h-full object-contain">
            <div class="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div class="bg-white/80 hover:bg-white/90 rounded-full p-4 transition-all duration-300 transform hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-pink-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
                </svg>
              </div>
            </div>
            <div class="absolute top-3 right-3 bg-white/80 backdrop-blur-sm rounded-full p-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
              </svg>
            </div>
          </div>
          
          <!-- Video Info -->
          <div class="p-4 flex-grow flex flex-col">
            <div class="flex items-center mb-3">
              <div class="bg-white rounded-full p-1 border border-gray-200 mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                </svg>
              </div>
              <span class="font-medium text-gray-800">@pkk.kelurahanduriselatan</span>
            </div>
            <h3 class="font-semibold text-pink-600 mb-2">Video "Keluarga Indonesia Lindungi Anak Terhadap Kekerasan Seksual (KILAS)"</h3>
            <p class="text-sm text-gray-600 mb-3">Kekerasan seksual merupakan suatu tindakan yang dilakukan dengan merendahkan, menghina, melecehkan dan/atau menyerang tubuh dan/atau fungsi reproduksi seseorang karena ketidak seimbangan relasi kuasa dan/atau gender, sehingga menyebabkan korban menderita secara fisik maupun psikis. 

Sederhananya, kekerasan seksual adalah suatu tindakan yang dilakukan dengan tanpa izin atau secara paksaan menggangu atau menyerang tubuh seseorang, lebih spesifiknya mengarah kepada fungsi reproduksi seseorang.

"Kami TP PKK Kelurahan Duri Selatan, Kecamatan Tambora, mendukung "STOP!" kekerasan seksual terhadap anak. Mari kita lindungi anak dari kekerasan seksual"</p>
            <div class="mt-auto flex items-center text-pink-500 text-sm font-medium">
              <span>Tonton di Instagram</span>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </div>
          
          <!-- Footer with Hashtags -->
          <div class="px-4 py-3 bg-gray-50 border-t border-gray-100">
            <div class="flqaex flex-wrap gap-2">
              <span class="text-xs text-pink-600">#PKK</span>
              <span class="text-xs text-pink-600">#DuriSelatanBerkarya</span>
              <span class="text-xs text-pink-600">#Pokja 1</span>
            </div>
          </div>
        </div>
      </a>
    </div>

  </main>
`;
export const styles = `
.page-content /* Animasi Navbar */
    .nav-link{
      position: relative;
      overflow: hidden;
      transition: all 0.3s ease;
    }.page-content .nav-link::after{
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 0;
      height: 2px;
      background-color: white;
      transition: all 0.3s ease;
      transform: translateX(-50%);
    }.page-content .nav-link:hover::after{
      width: 70%;
    }.page-content .nav-link.active{
      font-weight: 600;
    }.page-content .nav-link.active::after{
      width: 100%;
    }.page-content /* Animasi tombol menu mobile */
    .menu-line{
      display: block;
      width: 24px;
      height: 2px;
      background-color: white;
      margin: 5px 0;
      transition: all 0.3s ease;
    }.page-content .menu-line-1{
      transform-origin: center;
      transition: all 0.3s ease-in-out;
    }.page-content .menu-line-2{
      transform-origin: center;
      transition: all 0.3s ease-in-out;
    }.page-content .menu-line-3{
      transform-origin: center;
      transition: all 0.3s ease-in-out;
    }.page-content .menu-icon.open .menu-line-1{
      transform: translateY(7px) rotate(45deg);
    }.page-content .menu-icon.open .menu-line-2{
      opacity: 0;
    }.page-content .menu-icon.open .menu-line-3{
      transform: translateY(-7px) rotate(-45deg);
    }.page-content /* Touch targets for mobile */
    @media (max-width: 768px){
      .prestasi-card {
        margin-bottom: 1.5rem;
      }
      
      .mobile-text-base {
        font-size: 1rem;
      }
    }
`;
