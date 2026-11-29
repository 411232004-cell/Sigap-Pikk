// Konten halaman "home" — diekstrak dari situs HTML lama.
// Nanti bisa dioverride via Firestore: collection "contents", doc "home".
export const title = "Beranda";
export const html = `
<!-- Hero Section -->
  <section class="hero">
    <div class="container">
      <div class="hero-content">
        <h1 class="text-4xl md:text-5xl font-bold text-pink-700 mb-6">Selamat Datang di PIK PKK Kelurahan Duri Selatan</h1>
        <p class="text-lg md:text-xl text-gray-700 mb-8">Membangun keluarga yang sejahtera dan berkualitas melalui program-program inovatif Pemberdayaan dan Kesejahteraan Keluarga</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
        </div>
      </div>
    </div>
  </section>

  <main class="max-w-5xl mx-auto mt-4 md:mt-10 p-4 sm:p-6 md:p-8 bg-white/90 backdrop-blur-sm shadow-xl rounded-xl border border-pink-100">
    <h2 class="text-2xl font-bold text-pink-700 mb-4">TP PKK Kelurahan Duri Selatan</h2>
    <div class="mb-6 rounded-lg overflow-hidden shadow-md">
      <img src="/images/selamat-datang-pkk.jpg" 
           alt="Kegiatan PKK" 
           class="w-full h-64 object-cover hover:scale-105 transition-transform duration-300">
    </div>
    <p class="mb-4">
      PIK PKK adalah
      Pusat Informasi dan Konseling Keluarga Berencana Kesejahteraan Keluarga, yaitu wadah kegiatan yang dibentuk di lingkungan PKK (Pemberdayaan dan Kesejahteraan Keluarga) untuk memberikan informasi, konseling, dan edukasi kepada keluarga serta masyarakat mengenai ketahanan dan kesejahteraan keluarga.

      Melalui PIK PKK, masyarakat dapat memperoleh pengetahuan tentang keluarga berencana, kesehatan reproduksi, pengasuhan anak dan remaja, serta upaya mewujudkan keluarga yang sejahtera, harmonis, dan berketahanan.
    </p>
    <p>
      Silakan jelajahi menu di atas untuk mengenal program kami, kegiatan Pokja, layanan konseling, serta
      berbagai informasi inspiratif untuk keluarga Indonesia.
    </p>
  </main>

`;
export const styles = `
.page-content{
      --primary: #db2777;
      --primary-light: #fce7f3;
      --primary-dark: #9d174d;
      --text: #1f2937;
      --text-light: #6b7280;
      --bg-overlay: rgba(255, 255, 255, 0.9);
      --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
      --radius: 0.5rem;
    }.page-content /* Container */
    .container{
      width: 100%;
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }@media (min-width: 1536px){.page-content .container{
        max-width: 1280px;
      }
    }.page-content /* Typography */
    h1, .page-content h2, .page-content h3, .page-content h4, .page-content h5, .page-content h6{
      font-weight: 700;
      line-height: 1.2;
      margin-bottom: 1rem;
      color: var(--text);
    }.page-content h1{ font-size: 2.5rem; }.page-content h2{ font-size: 2rem; }.page-content h3{ font-size: 1.75rem; }.page-content h4{ font-size: 1.5rem; }.page-content h5{ font-size: 1.25rem; }.page-content h6{ font-size: 1rem; }@media (max-width: 768px){.page-content h1{ font-size: 2rem; }.page-content h2{ font-size: 1.75rem; }.page-content h3{ font-size: 1.5rem; }.page-content h4{ font-size: 1.25rem; }
    }.page-content p{
      margin-bottom: 1rem;
      color: var(--text-light);
    }.page-content /* Buttons */
    .btn{
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.75rem 1.5rem;
      border-radius: var(--radius);
      font-weight: 500;
      text-align: center;
      transition: all 0.3s ease;
      cursor: pointer;
      border: none;
      font-size: 1rem;
      line-height: 1.5;
    }.page-content .btn-primary{
      background-color: var(--primary);
      color: white;
      box-shadow: var(--shadow);
    }.page-content .btn-primary:hover{
      background-color: var(--primary-dark);
      transform: translateY(-2px);
      box-shadow: var(--shadow-lg);
    }.page-content .btn-outline{
      background-color: transparent;
      border: 2px solid var(--primary);
      color: var(--primary);
    }.page-content .btn-outline:hover{
      background-color: var(--primary);
      color: white;
    }.page-content /* Cards */
    .card{
      background: white;
      border-radius: var(--radius);
      overflow: hidden;
      box-shadow: var(--shadow);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }.page-content .card:hover{
      transform: translateY(-5px);
      box-shadow: var(--shadow-lg);
    }.page-content .card-img{
      width: 100%;
      height: 200px;
      object-fit: cover;
    }.page-content .card-body{
      padding: 1.5rem;
    }.page-content /* Hero Section */
    .hero{
      position: relative;
      padding: 6rem 0;
      overflow: hidden;
    }.page-content .hero-content{
      max-width: 48rem;
      margin: 0 auto;
      text-align: center;
      position: relative;
      z-index: 1;
    }.page-content /* Features Section */
    .features{
      padding: 5rem 0;
    }.page-content .feature-grid{
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
    }.page-content .feature-card{
      text-align: center;
      padding: 2rem;
      border-radius: var(--radius);
      background: white;
      box-shadow: var(--shadow);
      transition: all 0.3s ease;
    }.page-content .feature-card:hover{
      transform: translateY(-5px);
      box-shadow: var(--shadow-lg);
    }.page-content .feature-icon{
      width: 60px;
      height: 60px;
      margin: 0 auto 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--primary-light);
      color: var(--primary);
      border-radius: 50%;
      font-size: 1.5rem;
    }.page-content /* Responsive Utilities */
    .text-center{ text-align: center; }.page-content .mt-1{ margin-top: 0.5rem; }.page-content .mt-2{ margin-top: 1rem; }.page-content .mt-4{ margin-top: 2rem; }.page-content .mt-8{ margin-top: 4rem; }.page-content .mb-1{ margin-bottom: 0.5rem; }.page-content .mb-2{ margin-bottom: 1rem; }.page-content .mb-4{ margin-bottom: 2rem; }.page-content .mb-8{ margin-bottom: 4rem; }.page-content .py-4{ padding-top: 2rem; padding-bottom: 2rem; }.page-content .py-8{ padding-top: 4rem; padding-bottom: 4rem; }
`;
