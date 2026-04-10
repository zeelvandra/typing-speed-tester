let startTime;

// Random sentences
let sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "Practice typing daily to improve speed.",
  "JavaScript makes web applications interactive.",
  "Typing fast requires focus and accuracy.",
  "Learning coding is fun and useful."
];

function startTest() {
  // 1. Random sentence show
  let randomText = sentences[Math.floor(Math.random() * sentences.length)];
  document.getElementById("text").innerText = randomText;

  // 2. Reset input box
  let input = document.getElementById("input");
  input.value = "";
  input.focus();

  // 3. Reset result
  document.getElementById("result").innerHTML = "";

  // 4. Start timer
  startTime = new Date().getTime();

  // 5. Typing event
  input.oninput = function () {
    let endTime = new Date().getTime();
    let totalTime = (endTime - startTime) / 1000;

    let text = document.getElementById("text").innerText;
    let typed = input.value;

    // Word count
    let words = typed.trim().split(/\s+/).length;

    // Speed (WPM)
    let speed = Math.round((words / totalTime) * 60);

    // Accuracy
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === text[i]) {
        correct++;
      }
    }

    let accuracy = typed.length > 0
      ? Math.round((correct / typed.length) * 100)
      : 0;

    // Display result
    document.getElementById("result").innerHTML =
      "Speed: " + speed + " WPM | Accuracy: " + accuracy + "%";
  };
}