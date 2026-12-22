"use strict";

function addRevealMusicControl(dialog) {
  const music = document.querySelector("#music");
  if (!music) return;

  const toggle = music.cloneNode(true);
  toggle.id = "reveal-music";
  toggle.addEventListener("click", () => music.click());
  dialog.querySelector(".reveal-dialog-close").before(toggle);
}

function setupMusic(track) {
  const control = document.querySelector("#music");
  if (!track) {
    control.remove();
    return;
  }

  const audio = new Audio(track);
  audio.loop = true;
  audio.volume = 0.05;
  let wanted = true;
  try {
    wanted = sessionStorage.getItem("christmas-music") !== "off";
  } catch {
    // Storage may be disabled in a private window.
  }

  function updateControls() {
    const label = t(audio.paused ? "play_music" : "pause_music");
    for (const button of document.querySelectorAll("#music, #reveal-music")) {
      button.title = label;
      button.setAttribute("aria-label", label);
      button.setAttribute("aria-pressed", String(!audio.paused));
    }
  }

  function tryMusic() {
    if (wanted && audio.paused) audio.play().catch(updateControls);
  }

  function startOnInteraction(event) {
    if (!event.target.closest?.("#music, #reveal-music")) tryMusic();
  }

  control.addEventListener("click", () => {
    wanted = audio.paused;
    try {
      sessionStorage.setItem("christmas-music", wanted ? "on" : "off");
    } catch {
      // The in-memory preference still works for this page.
    }
    if (wanted) {
      tryMusic();
    } else {
      audio.pause();
      audio.currentTime = 0;
    }
  });

  audio.addEventListener("error", () => {
    wanted = false;
    control.remove();
    document.querySelector("#reveal-music")?.remove();
  });
  audio.addEventListener("playing", updateControls);
  audio.addEventListener("pause", updateControls);
  document.addEventListener("click", startOnInteraction);
  document.addEventListener("keydown", startOnInteraction);
  cardI18n.onChange(updateControls);
  updateControls();
  tryMusic();
}

setupMusic(cardConfig.music);
