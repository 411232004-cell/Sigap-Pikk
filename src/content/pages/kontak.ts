// Konten halaman "kontak" — diekstrak dari situs HTML lama.
// Nanti bisa dioverride via Firestore: collection "contents", doc "kontak".
export const title = "Helpdesk";
export const html = `
<main class="max-w-3xl mx-auto mt-6 p-6 bg-white shadow-lg rounded-xl">
    <!-- Back Button -->
    <div class="mb-6">
      <button onclick="window.history.back()" class="flex items-center text-pink-600 hover:text-pink-800 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
        </svg>
        Kembali
      </button>
    </div>
    <h2 class="text-2xl font-bold text-pink-700 mb-4">Hubungi Kami</h2>
    <p class="mb-4">Silakan hubungi kami melalui Helpdesk di bawah ini untuk pertanyaan atau informasi lebih lanjut:</p>

    <div class="grid md:grid-cols-2 gap-8 mt-6">
      <div class="space-y-4">
        <h3 class="text-xl font-semibold text-pink-700">Informasi Kontak</h3>
        <ul class="space-y-3">
          <li class="flex items-start">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-pink-600 mr-2 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <div>
              <strong class="block text-gray-700">Alamat:</strong>
              <span>Kantor Kelurahan Duri Selatan,<br>Jl. Duri Selatan No. VIII RT 004 RW 05</span>
            </div>
          </li>
          <li class="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-pink-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <div>
              <strong class="text-gray-700">Email:</strong>
              <a href="mailto:kel.duriselatan@gmail.com" class="text-pink-600 hover:underline">pkk01.kelurahanduriselatan@gmail.com</a>
            </div>
          </li>
          <li class="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-pink-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <div>
              <strong class="text-gray-700">Telepon/WA:</strong>
              <a href="tel:+6281234567890" class="text-pink-600 hover:underline">0851 7852 3407</a>
            </div>
          </li>
          <li class="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-pink-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
            </svg>
            <div>
              <strong class="text-gray-700">Instagram:</strong>
              <a href="https://www.instagram.com/pkk.kelurahanduriselatan?igsh=MXFvbTRpZmQxczJneA==" target="_blank" rel="noopener noreferrer" class="text-pink-600 hover:underline flex items-center">
                @pkk.kelurahanduriselatan
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </li>
        </ul>
      </div>
      
      <div class="bg-white p-6 rounded-xl shadow-lg">
        <h3 class="text-xl font-semibold text-pink-700 mb-4">Lokasi Kami</h3>
        <div class="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613506394!3d-6.194741893798789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f4337c9d5e8b%3A0x3e9d5f2c5b5e5e5e!2sKantor%20Kelurahan%20Duri%20Selatan!5e0!3m2!1sen!2sid!4v1630000000000!5m2!1sen!2sid" 
            width="100%" 
            height="300" 
            style="border:0;" 
            allowfullscreen="" 
            loading="lazy"
            class="rounded-lg"
            title="Lokasi Kantor Kelurahan Duri Selatan">
          </iframe>
        </div>
        <div class="mt-3">
          <a 
            href="https://www.google.com/maps/dir/?api=1&destination=Kantor+Kelurahan+Duri+Selatan" 
            target="_blank" 
            rel="noopener noreferrer"
            class="inline-flex items-center text-pink-600 hover:underline"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            Dapatkan Petunjuk Arah
          </a>
        </div>
      </div>
    </div>
  </main>
`;
