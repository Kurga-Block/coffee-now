const reviews = document.querySelector('.reviews__list');

if (reviews) {
  let startX = 0;
  let startScroll = 0;
  let activePointer = null;

  reviews.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) {
      return;
    }

    activePointer = event.pointerId;
    startX = event.clientX;
    startScroll = reviews.scrollLeft;
    reviews.setPointerCapture(event.pointerId);
    reviews.classList.add('is-dragging');
    event.preventDefault();
  });

  reviews.addEventListener('pointermove', (event) => {
    if (event.pointerId !== activePointer) {
      return;
    }

    reviews.scrollLeft = startScroll - (event.clientX - startX);
  });

  function stopDragging(event) {
    if (event.pointerId !== activePointer) {
      return;
    }

    activePointer = null;
    reviews.classList.remove('is-dragging');
  }

  reviews.addEventListener('pointerup', stopDragging);
  reviews.addEventListener('pointercancel', stopDragging);
  reviews.addEventListener('lostpointercapture', stopDragging);
}
