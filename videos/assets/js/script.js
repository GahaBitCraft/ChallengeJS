let video1 = document.getElementById("Video-1");

function playVideo() {
  name = document.activeElement.value;
  const videoToPlay = new Audio(`assets/videos/${name}.mp4`);
  videoToPlay.play();
}
