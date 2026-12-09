(function () {
  var dialog = document.getElementById('gallery-lightbox');
  if (!dialog) return;

  var dialogImg = dialog.querySelector('.lightbox-img');
  var dialogCaption = dialog.querySelector('.lightbox-caption');
  var closeBtn = dialog.querySelector('.lightbox-close');
  var items = document.querySelectorAll('.gallery-item');

  items.forEach(function (button) {
    button.addEventListener('click', function () {
      var img = button.querySelector('img');
      if (!img) return;
      dialogImg.src = img.src;
      dialogImg.alt = img.alt;
      dialogCaption.textContent = img.alt;
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      dialog.close();
    });
  }

  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) {
      dialog.close();
    }
  });
})();
