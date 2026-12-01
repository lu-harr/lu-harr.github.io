(function () {
  "use strict";

  var modal = document.getElementById("card-game-modal");
  if (!modal) return;

  var trigger = document.querySelector('#footer a[href="#card-game-modal"]');
  var closeButtons = modal.querySelectorAll("[data-card-game-close]");
  var card = modal.querySelector(".card-game");
  var front = modal.querySelector(".card-game__front");
  var closeButton = modal.querySelector(".card-game-modal__close");
  var deckElement = modal.querySelector("#card-game-deck");
  var previousFocus = null;
  var currentCardSrc = null;
  var flipTimer = null;
  var cards = deckElement ? JSON.parse(deckElement.textContent) : [];

  if (trigger) {
    trigger.setAttribute("aria-label", "Open the Women in Maths card game");
    trigger.setAttribute("title", "Play the Women in Maths card game");
    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      previousFocus = trigger;
      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("card-game-open");
      window.clearTimeout(flipTimer);
      currentCardSrc = null;
      card.classList.remove("is-flipped");
      card.setAttribute("aria-label", "Flip the card");
      closeButton.focus();
    });
  }

  function closeModal() {
    window.clearTimeout(flipTimer);
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("card-game-open");
    if (previousFocus) previousFocus.focus();
  }

  closeButtons.forEach(function (button) {
    button.addEventListener("click", closeModal);
  });

  function drawCard() {
    var availableCards = cards.filter(function (candidate) {
      return candidate !== currentCardSrc;
    });
    if (!availableCards.length) return;
    var selected = availableCards[Math.floor(Math.random() * availableCards.length)];
    currentCardSrc = selected;
    front.src = selected;
    front.alt = "Clues about a mathematician; flip the card to read them";
    card.classList.add("is-flipped");
    card.setAttribute("aria-label", "Show another card");
  }

  card.addEventListener("click", function () {
    if (card.classList.contains("is-flipped")) {
      card.classList.remove("is-flipped");
      card.setAttribute("aria-label", "Flip the card to reveal the clues");
      return;
    }

    drawCard();
  });

  modal.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key === "Tab") {
      var focusable = modal.querySelectorAll('button:not([disabled]), a[href]');
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
