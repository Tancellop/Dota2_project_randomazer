const heroes = [
  {
    img: "../../Folders/heroes/png/pudge.png",
    sound: "../../Folders/heroes/sound/pud.mpeg"
  },
  {
    img: "../../Folders/heroes/png/invoker.png",
    sound: "../../Folders/heroes/sound/invo.mpeg"
  },
  {
    img: "../../Folders/heroes/png/jugger.png",
    sound: "../../Folders/heroes/sound/jug.mpeg"
  }
];
console.log(hero);

function randomHero() {
  const hero = heroes[Math.floor(Math.random() * heroes.length)];

  const imgElement = document.getElementById("heroImg");
  if (imgElement) {
    imgElement.src = hero.img;
    imgElement.alt = "Hero Image";
  }

  const audio = document.getElementById("heroSound");
  if (audio) {
    audio.src = hero.sound;
    audio.play().catch(error => console.error("Audio playback failed:", error));
  }
}