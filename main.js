document.addEventListener('DOMContentLoaded', () => {
  // ระบบเปิด/ปิด Mobile Menu
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // ระบบ Modal สำหรับดูรูปภาพขยายใหญ่ (Simple Lightbox)
  const galleryImages = document.querySelectorAll('.gallery-img');
  galleryImages.forEach(img => {
    img.addEventListener('click', () => {
      const src = img.getAttribute('src');
      openImageModal(src);
    });
  });
});

function openImageModal(src) {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 cursor-pointer';
  modal.innerHTML = `
    <div class="relative max-w-4xl w-full">
      <img src="${src}" class="w-full h-auto rounded-lg shadow-2xl max-h-[90vh] object-contain mx-auto">
      <p class="text-white text-center mt-2 text-sm">คลิกที่ใดก็ได้เพื่อปิด</p>
    </div>
  `;
  modal.onclick = () => modal.remove();
  document.body.appendChild(modal);
}