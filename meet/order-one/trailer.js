const trailerLink = document.getElementById("play");
trailerLink.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const player = document.createElement("iframe");
  player.title = "ORDER // ONE official reveal trailer";
  player.src = "https://www.youtube-nocookie.com/embed/cP3KUB4ar2U?autoplay=1&playsinline=1&rel=0";
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  player.allowFullscreen = true;
  player.referrerPolicy = "strict-origin";
  document.getElementById("player").replaceChildren(player);
  player.focus();
});
