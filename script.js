// ============================================
// script.js — Credibanco Demo
// ============================================
// Este archivo maneja la interactividad básica
// de la página: botón CTA y zoom en la imagen.
// ============================================

// --- 1. Esperar a que el DOM esté listo ---
document.addEventListener('DOMContentLoaded', () => {

  // --- 2. Botón "Conoce más" ---
  const ctaBtn = document.getElementById('cta-btn');

  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      // Muestra un mensaje de confirmación (demo)
      showToast('¡Gracias por tu interés! Te redirigiremos a más información.');
    });
  }

  // --- 3. Efecto de zoom suave en la imagen del hero al hacer clic ---
  const heroImg = document.getElementById('hero-img');

  if (heroImg) {
    let zoomed = false;

    heroImg.addEventListener('click', () => {
      if (!zoomed) {
        heroImg.style.transform = 'scale(1.05)';
        heroImg.style.transition = 'transform 0.3s ease';
        zoomed = true;
      } else {
        heroImg.style.transform = 'scale(1)';
        zoomed = false;
      }
    });
  }

});

// ============================================
// Función auxiliar: Toast de notificación
// ============================================
function showToast(message) {
  // Elimina toast anterior si existe
  const existing = document.getElementById('toast');
  if (existing) existing.remove();

  // Crear el elemento toast
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.textContent = message;

  // Estilos inline del toast (para que sea autónomo)
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '32px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#1D3B32',
    color: '#FDD24F',
    padding: '14px 28px',
    borderRadius: '6px',
    fontSize: '0.95rem',
    fontFamily: "'Segoe UI', Arial, sans-serif",
    fontWeight: '600',
    boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
    zIndex: '9999',
    opacity: '0',
    transition: 'opacity 0.3s ease',
    maxWidth: '90vw',
    textAlign: 'center',
  });

  document.body.appendChild(toast);

  // Animación de entrada
  setTimeout(() => { toast.style.opacity = '1'; }, 10);

  // Auto-desaparecer después de 3 segundos
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}
