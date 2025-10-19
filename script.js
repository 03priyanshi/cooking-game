const plate = document.getElementById('plateBox');
const ingredientsBox = document.getElementById('ingredientsBox');
const message = document.getElementById('message');
const nextBtn = document.getElementById('nextLevelBtn');
const resetBtn = document.getElementById('resetBtn');
const levelTitle = document.getElementById('level-title');
const foodImage = document.getElementById('foodImage');
const finalFood = document.getElementById('finalFood');

let currentLevel = 1;
let addedCount = 0;
let totalIngredients = 0;

// Define levels and final food images
const levels = {
  1: {
    name: "Sandwich",
    items: ["🍞 Bread", "🥬 Lettuce", "🧀 Cheese", "🍅 Tomato", "🥚 Egg"],
    image: "https://i.imgur.com/g7vQx2p.png"
  },
  2: {
    name: "Burger",
    items: ["🍞 Bun", "🥩 Patty", "🧀 Cheese", "🥬 Lettuce", "🍅 Tomato"],
    image: "https://i.imgur.com/zoyc0F3.png"
  },
  3: {
    name: "Pizza",
    items: ["🍕 Base", "🧀 Cheese", "🍅 Tomato", "🌶️ Capsicum", "🍄 Mushroom"],
    image: "https://i.imgur.com/d7xGXcY.png"
  }
};

// Initialize first level
loadLevel(currentLevel);

function loadLevel(level) {
  const data = levels[level];
  ingredientsBox.innerHTML = "<h2>Ingredients</h2>";
  plate.innerHTML = "<h2>Plate</h2><p>Drop items here!</p>";
  message.textContent = "";
  plate.classList.remove('complete');
  foodImage.style.display = "none";
  nextBtn.style.display = "none";
  addedCount = 0;
  totalIngredients = data.items.length;
  levelTitle.textContent = `🍽️ Level ${level}: Make a ${data.name}!`;

  // Create draggable items
  data.items.forEach((text, i) => {
    const div = document.createElement('div');
    div.classList.add('item');
    div.draggable = true;
    div.id = `item${i}`;
    div.textContent = text;
    ingredientsBox.appendChild(div);
  });

  setDragEvents();
}

// Handle drag events
function setDragEvents() {
  const items = document.querySelectorAll('.item');

  items.forEach(item => {
    item.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text', e.target.id);
    });
  });

  plate.addEventListener('dragover', (e) => {
    e.preventDefault();
    plate.classList.add('dragover');
  });

  plate.addEventListener('dragleave', () => {
    plate.classList.remove('dragover');
  });

  plate.addEventListener('drop', (e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text');
    const item = document.getElementById(id);
    if (!plate.contains(item)) {
      plate.appendChild(item);
      addedCount++;
      message.textContent = "Yummy! Keep going 😋";
    }
    plate.classList.remove('dragover');

    if (addedCount === totalIngredients) {
      completeLevel();
    }
  });
}

// Complete level
function completeLevel() {
  message.textContent = `🎉 Great Job! You made a ${levels[currentLevel].name}! 👩‍🍳`;
  plate.classList.add('complete');
  showFinalFood();
  launchConfetti();

  if (currentLevel < Object.keys(levels).length) {
    nextBtn.style.display = "inline-block";
  } else {
    message.textContent += " 🏆 You've completed all levels!";
  }
}

// Show final dish image
function showFinalFood() {
  finalFood.src = levels[currentLevel].image;
  foodImage.style.display = "block";
}

// Next level
nextBtn.addEventListener('click', () => {
  currentLevel++;
  loadLevel(currentLevel);
});

// Reset button
resetBtn.addEventListener('click', () => {
  loadLevel(currentLevel);
});

// Confetti
function launchConfetti() {
  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.backgroundColor = randomColor();
    confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 4000);
  }
}

function randomColor() {
  const colors = ['#ff0', '#ff6347', '#32cd32', '#00bfff', '#ff69b4'];
  return colors[Math.floor(Math.random() * colors.length)];
}
