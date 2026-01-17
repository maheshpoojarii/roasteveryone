// Small site script: set year and simple lightbox for gallery images
(function(){
  // Set current year
  var y = new Date().getFullYear();
  var el = document.getElementById('year');
  if(el) el.textContent = y;

  var lightbox = document.getElementById('lightbox');
  var lbImg = document.querySelector('.lightbox-img');
  var lbCaption = document.querySelector('.lightbox-caption');
  var lbClose = document.querySelector('.lightbox-close');

  var galleryImgs = Array.prototype.slice.call(document.querySelectorAll('.gallery-item img'));

  function openLightbox(src, caption){
    if(!lightbox) return;
    lbImg.src = src;
    lbImg.alt = caption || '';
    lbCaption.textContent = caption || '';
    lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox(){
    if(!lightbox) return;
    lightbox.setAttribute('aria-hidden','true');
    lbImg.src = '';
    lbCaption.textContent = '';
    document.body.style.overflow = '';
  }

  galleryImgs.forEach(function(img){
    img.tabIndex = 0;
    img.addEventListener('click', function(){
      openLightbox(img.src, img.dataset.caption || img.alt || '');
    });
    img.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); img.click(); } });
  });

  if(lbClose) lbClose.addEventListener('click', closeLightbox);
  if(lightbox) lightbox.addEventListener('click', function(e){ if(e.target === lightbox) closeLightbox(); });

  window.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeLightbox(); });
})();
