// Konten halaman "berita" — diekstrak dari situs HTML lama.
// Nanti bisa dioverride via Firestore: collection "contents", doc "berita".
export const title = "SIGAP PIK";
export const html = `
<main class="max-w-5xl mx-auto my-4 md:my-8 px-4 sm:px-6 lg:px-8">
    <div class="bg-white/90 backdrop-blur-sm shadow-xl rounded-xl border border-pink-100 p-4 sm:p-6 md:p-8 w-full">
      <!-- Back Button -->
      <div class="mb-6">
        <button onclick="window.history.back()" class="flex items-center text-pink-600 hover:text-pink-800 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
          </svg>
          Kembali
        </button>
      </div>
      
      <h2 class="text-xl sm:text-2xl font-bold text-pink-700 mb-6 md:mb-8 text-center">SIGAP PIK - Sistem Informasi dan Gerakan Aksi PIK</h2>
    
    <!-- Barcode Section -->
    <section class="mb-12">
      <div class="flex flex-col sm:flex-row items-center justify-between mb-6">
        <div class="flex items-center mb-4 sm:mb-0">
          <div class="bg-pink-100 p-2 sm:p-3 rounded-full mr-3 flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 sm:h-8 sm:w-8 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
          </div>
          <h3 class="text-lg sm:text-xl font-bold text-pink-600">Scan Barcode</h3>
        </div>
        <p class="text-sm text-gray-600 text-center sm:text-right">Scan barcode untuk mengakses informasi lebih lanjut</p>
      </div>
      
      <div class="bg-white p-4 sm:p-6 rounded-lg shadow-md border border-pink-100">
        <div class="max-w-xs mx-auto mb-4 p-2 sm:p-4 bg-white rounded-lg">
          <div class="text-center py-2 sm:py-4">
            <div class="inline-block p-2 bg-gray-50 rounded border border-gray-200">
              <div class="h-40 w-48 flex items-center justify-center rounded overflow-hidden border border-gray-200 bg-gray-50">
                <img src="/images/sigap-pik.jpg" alt="Barcode" class="max-h-full max-w-full object-contain">
              </div>
            </div>
          </div>
        </div>
        <div class="text-center mt-6">
          <a href="https://wa.me/message/O4SOHTGNO5VSK1" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center bg-pink-600 hover:bg-pink-700 text-white font-medium py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2">
            <i class="fab fa-whatsapp mr-2"></i>
            Hubungi via WhatsApp
          </a>
        </div>
      </div>
    </section>

    <!-- Survey/Respondent Data Section -->
    <section class="mb-12">
      <div class="flex items-center mb-6">
        <div class="bg-pink-100 p-3 rounded-full mr-3">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-pink-600">Data Responden</h3>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <a href="https://docs.google.com/spreadsheets/d/1-PAqVBWKetICTHrGM6jcliGBP1b_0CiyItEKCBOMyY8/edit?resourcekey=&gid=1077802078#gid=1077802078" target="_blank" rel="noopener noreferrer" class="block group">
          <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow h-full border-l-4 border-pink-500">
            <h4 class="font-semibold text-lg text-pink-700 mb-2 group-hover:text-pink-600">Form Responden PIK Care RW 01</h4>
            <p class="text-gray-600 text-sm">Klik untuk melihat data responden PIK Care RW 01</p>
          </div>
        </a>
        <a href="https://docs.google.com/spreadsheets/d/1Dyg_ZmmBQU3zkdzpQC-d4EcGbnpuJxMqgbeEEe6shT4/edit?resourcekey=&gid=285010615#gid=285010615" target="_blank" rel="noopener noreferrer" class="block group">
          <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow h-full border-l-4 border-pink-500">
            <h4 class="font-semibold text-lg text-pink-700 mb-2 group-hover:text-pink-600">Form Responden PIK Care RW 02</h4>
            <p class="text-gray-600 text-sm">Klik untuk melihat data responden PIK Care RW 02</p>
          </div>
        </a>
        <a href="https://docs.google.com/spreadsheets/d/1oC1V1jGxw_SCKY1Xe_VxTRbhhw29P_fsIvk-3GNIOTE/edit?resourcekey=&gid=475087713#gid=475087713" target="_blank" rel="noopener noreferrer" class="block group">
          <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow h-full border-l-4 border-pink-500">
            <h4 class="font-semibold text-lg text-pink-700 mb-2 group-hover:text-pink-600">Form Responden PIK Care RW 03</h4>
            <p class="text-gray-600 text-sm">Klik untuk melihat data responden PIK Care RW 03</p>
          </div>
        </a>
        <a href="https://docs.google.com/spreadsheets/d/1vaK9Oq0NkaGjnmuETQvdDS26aWZjFr8SJf2KOUqDjYI/edit?resourcekey=&gid=1048363571#gid=1048363571" target="_blank" rel="noopener noreferrer" class="block group">
          <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow h-full border-l-4 border-pink-500">
            <h4 class="font-semibold text-lg text-pink-700 mb-2 group-hover:text-pink-600">Form Responden PIK Care RW 04</h4>
            <p class="text-gray-600 text-sm">Klik untuk melihat data responden PIK Care RW 04</p>
          </div>
        </a>
        <a href="https://docs.google.com/spreadsheets/d/1gRMw6OHhdWCp2sg0E7Y9edHiGY5Lf5QACnIhtbkGqhw/edit?resourcekey=&gid=281792143#gid=281792143" target="_blank" rel="noopener noreferrer" class="block group">
          <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow h-full border-l-4 border-pink-500">
            <h4 class="font-semibold text-lg text-pink-700 mb-2 group-hover:text-pink-600">Form Responden PIK Care RW 05</h4>
            <p class="text-gray-600 text-sm">Klik untuk melihat data responden PIK Care RW 05</p>
          </div>
        </a>
        <a href="https://docs.google.com/spreadsheets/d/1Gkx4i0wx2dUS6pp9xDFGhUZa4uCeTmH8DBlO1gZvpsM/edit?resourcekey=&gid=1443296653#gid=1443296653" target="_blank" rel="noopener noreferrer" class="block group">
          <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow h-full border-l-4 border-pink-500">
            <h4 class="font-semibold text-lg text-pink-700 mb-2 group-hover:text-pink-600">Form Responden PIK Care RW 06</h4>
            <p class="text-gray-600 text-sm">Klik untuk melihat data responden PIK Care RW 06</p>
          </div>
        </a>
      </div>
    </section>

    </div>
  </main>

`;
export const styles = `
.page-content{
      --primary-color: #db2777;
      --primary-hover: #ec4899;
      --text-color: #1f2937;
      --light-bg: #f9fafb;
      --border-radius: 0.5rem;
      --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }@media (max-width: 768px){
    }.page-content /* Animasi Navbar */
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
    }
`;
export const footer = `
<footer class="bg-pink-600 text-white py-6 mt-10">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row justify-between items-center">
        <div class="mb-4 md:mb-0">
          <p class="text-sm md:text-base">&copy; 2025 PIK PKK | Pemberdayaan dan Kesejahteraan Keluarga</p>
        </div>
        <div class="flex space-x-4">
          <a href="#" class="text-white hover:text-pink-100 transition-colors duration-200">
            <i class="fab fa-facebook-f"></i>
            <span class="sr-only">Facebook</span>
          </a>
          <a href="#" class="text-white hover:text-pink-100 transition-colors duration-200">
            <i class="fab fa-instagram"></i>
            <span class="sr-only">Instagram</span>
          </a>
          <a href="#" class="text-white hover:text-pink-100 transition-colors duration-200">
            <i class="fab fa-youtube"></i>
            <span class="sr-only">YouTube</span>
          </a>
        </div>
      </div>
    </div>
  </footer>
`;
