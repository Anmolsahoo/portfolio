/* typing.js — typewriter effect for hero role line */
(function(){
  const el = document.querySelector('[data-typing]');
  if (!el) return;
  const words = JSON.parse(el.getAttribute('data-typing'));
  const textSpan = document.createElement('span');
  el.prepend(textSpan);

  let wordIndex = 0, charIndex = 0, deleting = false;

  function tick(){
    const word = words[wordIndex];
    if (!deleting){
      charIndex++;
      textSpan.textContent = word.slice(0, charIndex);
      if (charIndex === word.length){
        deleting = true;
        setTimeout(tick, 1500);
        return;
      }
    } else {
      charIndex--;
      textSpan.textContent = word.slice(0, charIndex);
      if (charIndex === 0){
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(tick, deleting ? 40 : 90);
  }
  tick();
})();