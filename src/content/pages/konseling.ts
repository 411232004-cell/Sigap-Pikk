// Konten halaman "konseling" — diekstrak dari situs HTML lama.
// Nanti bisa dioverride via Firestore: collection "contents", doc "konseling".
export const title = "PIK Care";
export const html = `
<main class="max-w-6xl mx-auto mt-4 md:mt-10 p-4 sm:p-6 bg-white shadow-lg rounded-xl">
    <!-- Back Button -->
    <div class="mb-6">
      <button onclick="window.history.back()" class="flex items-center text-pink-600 hover:text-pink-800 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
        </svg>
        Kembali
      </button>
    </div>
    <h2 class="text-xl sm:text-2xl font-bold text-pink-700 mb-4">PIK Care - Program Kepedulian Sosial</h2>
    <p class="mb-6 text-gray-700 text-sm sm:text-base">
      Kegiatan PIK Care merupakan bentuk nyata kepedulian PKK terhadap masyarakat, khususnya keluarga yang membutuhkan perhatian dan dukungan. Melalui program ini, anggota PKK melakukan kegiatan sosial seperti kunjungan kepada warga kurang mampu, bantuan kepada lansia, serta aksi peduli lingkungan dan kesehatan.
    </p>

    <div class="bg-pink-50 p-6 rounded-lg border border-pink-100 mb-8">
      <h3 class="text-lg font-semibold text-pink-700 mb-3">Formulir PIK Care per RW</h3>
      <p class="text-gray-700 mb-4 text-sm sm:text-base">Silakan pilih RW Anda untuk mengisi formulir PIK Care:</p>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <a id="form-rw-01" href="https://tinyurl.com/PIKCARERW01-KEL-DURI-SELATAN" target="_blank" rel="noopener noreferrer" class="block p-4 bg-white rounded-lg border border-pink-200 hover:border-pink-400 transition-colors shadow-sm hover:shadow-md h-full">
          <div class="flex items-center h-full">
            <div class="flex-shrink-0 bg-pink-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h4 class="font-medium text-gray-900">PIK Care RW 01</h4>
              <p class="text-sm text-gray-500">Klik untuk mengisi formulir</p>
            </div>
          </div>
        </a>

        <a id="form-rw-02" href="https://tinyurl.com/PIKCARERW02-KEL-DURI-SELATAN" target="_blank" rel="noopener noreferrer" class="block p-4 bg-white rounded-lg border border-pink-200 hover:border-pink-400 transition-colors shadow-sm hover:shadow-md h-full">
          <div class="flex items-center">
            <div class="flex-shrink-0 bg-pink-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h4 class="font-medium text-gray-900">PIK Care RW 02</h4>
              <p class="text-sm text-gray-500">Klik untuk mengisi formulir</p>
            </div>
          </div>
        </a>

        <a id="form-rw-03" href="https://tinyurl.com/PIKCARERW03-KEL-DURI-SELATAN" target="_blank" rel="noopener noreferrer" class="block p-4 bg-white rounded-lg border border-pink-200 hover:border-pink-400 transition-colors shadow-sm hover:shadow-md h-full">
          <div class="flex items-center">
            <div class="flex-shrink-0 bg-pink-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h4 class="font-medium text-gray-900">PIK Care RW 03</h4>
              <p class="text-sm text-gray-500">Klik untuk mengisi formulir</p>
            </div>
          </div>
        </a>

        <a id="form-rw-04" href="https://tinyurl.com/PIKCARERW04-KEL-DURI-SELATAN" target="_blank" rel="noopener noreferrer" class="block p-4 bg-white rounded-lg border border-pink-200 hover:border-pink-400 transition-colors shadow-sm hover:shadow-md h-full">
          <div class="flex items-center">
            <div class="flex-shrink-0 bg-pink-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h4 class="font-medium text-gray-900">PIK Care RW 04</h4>
              <p class="text-sm text-gray-500">Klik untuk mengisi formulir</p>
            </div>
          </div>
        </a>

        <a id="form-rw-05" href="https://tinyurl.com/PIKCARERW05-KEL-DURI-SELATAN" target="_blank" rel="noopener noreferrer" class="block p-4 bg-white rounded-lg border border-pink-200 hover:border-pink-400 transition-colors shadow-sm hover:shadow-md h-full">
          <div class="flex items-center">
            <div class="flex-shrink-0 bg-pink-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h4 class="font-medium text-gray-900">PIK Care RW 05</h4>
              <p class="text-sm text-gray-500">Klik untuk mengisi formulir</p>
            </div>
          </div>
        </a>

        <a id="form-rw-06" href="https://tinyurl.com/PIKCARERW06-KEL-DURI-SELATAN" target="_blank" rel="noopener noreferrer" class="block p-4 bg-white rounded-lg border border-pink-200 hover:border-pink-400 transition-colors shadow-sm hover:shadow-md h-full">
          <div class="flex items-center">
            <div class="flex-shrink-0 bg-pink-100 p-3 rounded-full">
              <svg class="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <div class="ml-4">
              <h4 class="font-medium text-gray-900">PIK Care RW 06</h4>
              <p class="text-sm text-gray-500">Klik untuk mengisi formulir</p>
            </div>
          </div>
        </a>
      </div>

      <div class="mt-6 p-3 sm:p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
        <div class="flex">
          <div class="flex-shrink-0 pt-0.5">
            <svg class="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="ml-2 sm:ml-3">
            <p class="text-xs sm:text-sm text-yellow-700">
              Pastikan memilih formulir sesuai dengan RW tempat tinggal Anda untuk memudahkan proses verifikasi dan penanganan.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-white p-4 sm:p-6 rounded-lg border border-gray-200 mt-8">
      <h3 class="text-lg font-semibold text-pink-700 mb-3">Tentang PIK Care</h3>
      <p class="text-gray-700 mb-4 text-sm sm:text-base">
        PIK Care menjadi wadah untuk menumbuhkan semangat gotong royong dan empati sosial di tengah masyarakat. Program ini bertujuan untuk memberikan dukungan dan bantuan kepada warga yang membutuhkan.
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-4 sm:mt-6">
        <div class="flex items-start">
          <div class="flex-shrink-0 bg-pink-100 p-1.5 sm:p-2 rounded-full">
            <svg class="h-4 w-4 sm:h-5 sm:w-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <div class="ml-2 sm:ml-3">
            <h4 class="text-sm font-medium text-gray-900">Pelayanan Cepat</h4>
            <p class="mt-0.5 text-xs sm:text-sm text-gray-500">Respon cepat untuk setiap permohonan bantuan</p>
          </div>
        </div>
        <div class="flex items-start">
          <div class="flex-shrink-0 bg-pink-100 p-2 rounded-full">
            <svg class="h-5 w-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
            </svg>
          </div>
          <div class="ml-3">
            <h4 class="text-sm font-medium text-gray-900">Data Terproteksi</h4>
            <p class="mt-1 text-sm text-gray-500">Keamanan data pribadi Anda terjamin</p>
          </div>
        </div>
      </div>
    </div>
  </main>
`;
export const styles = `
.page-content /* Dropdown Styles */
    .dropdown{
      position: relative;
      display: block;
      width: 100%;
    }.page-content .dropdown-button{
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      padding: 0.75rem 1rem;
      color: #4B5563;
      font-size: 1rem;
      text-align: left;
      background: transparent;
      border: none;
      cursor: pointer;
      transition: all 0.2s ease;
      border-radius: 0.375rem;
      outline: none;
    }.page-content .dropdown-button:hover, .page-content .dropdown-button:focus{
      background-color: #f3f4f6;
    }.page-content .dropdown-button[aria-expanded="true"]{
      background-color: #f3f4f6;
    }.page-content .dropdown-button .chevron{
      transition: transform 0.3s ease;
    }.page-content .dropdown-button[aria-expanded="true"] .chevron{
      transform: rotate(180deg);
    }.page-content .dropdown-menu{
      max-height: 0;
      overflow: hidden;
      transition: all 0.3s ease-in-out;
      padding: 0;
      background-color: #f9fafb;
      border-radius: 0 0 0.5rem 0.5rem;
      margin: 0.25rem 0;
      opacity: 0;
      visibility: hidden;
    }.page-content .dropdown-menu.show{
      max-height: 500px;
      opacity: 1;
      visibility: visible;
      padding: 0.5rem 0;
      padding: 0.5rem 1rem;
    }.page-content .dropdown-menu[aria-hidden="false"]{
      max-height: 500px; /* Adjust based on content */
    }.page-content .dropdown-link{
      display: block;
      padding: 0.5rem 1rem;
      color: #4B5563;
      text-decoration: none;
      transition: background-color 0.2s;
    }.page-content .dropdown-link:hover{
      background-color: #FCE7F3;
    }.page-content /* Desktop dropdown */
    .group:hover .group-hover\\:block{
      display: block;
    }.page-content #mobile-menu.show{
      max-height: calc(100vh - 70px);
      opacity: 1;
      display: block;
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
    }
`;
