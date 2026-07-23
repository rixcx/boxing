const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

ctx.globalCompositeOperation = "multiply";

// ------ Bar Settings------ //
// Red
const redBar = {
  x: 60,
  targetX: 60,
  y: 100,
  width: 100,
  height: 260,
  color: "rgba(255,0,0,0.5)"
};

// Blue
const blueBar = {
  x: 120,
  targetX: 120,
  y: 100,
  width: 100,
  height: 360,
  color: "rgba(0,0,255,0.5)"
};

// Yellow
const yellowBar = {
  x: 360,
  targetX: 360,
  y: 100,
  width: 100,
  height: 430,
  color: "rgba(255,255,0,0.5)"
};

// Green
const greenBar = {
  x: 520,
  targetX: 520,
  y: 100,
  width: 100,
  height: 320,
  color: "rgba(0,255,0,0.5)"
};

// Purple
const purpleBar = {
  x: 680,
  targetX: 680,
  y: 100,
  width: 100,
  height: 400,
  color: "rgba(154, 0, 154, 0.5)"
};

// Cyan
const cyanBar = {
  x: 840,
  targetX: 840,
  y: 100,
  width: 100,
  height: 300,
  color: "rgba(94, 236, 255, 0.5)"
};

const bars = [redBar, blueBar, yellowBar, greenBar, purpleBar, cyanBar];

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);


  bars.forEach(bar => {  
    ctx.fillStyle = bar.color;

  // ★追加
    bar.x += (bar.targetX - bar.x) * 0.08;

    const y = canvas.clientHeight - bar.height;
    
    ctx.fillRect(
      bar.x,
      y,
      bar.width,
      bar.height
    );
    
  });
}

// ------ Canvas Settings------ //
function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;

  // CSSサイズ
  const width = window.innerWidth;
  const height = window.innerHeight;

  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  // 実際の描画サイズ
  canvas.width = width * dpr;
  canvas.height = height * dpr;

  // 座標をCSSピクセル基準に戻す
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  draw();
}

function shuffleBars() {
  const spacing = 100+40;
  const startX =
    (canvas.clientWidth - (bars.length - 1) * spacing - bars[0].width) / 2;

  // 基準位置を作る
  const positions = [];
  for (let i = 0; i < bars.length; i++) {
    positions.push(startX + i * spacing);
  }

  // Fisher-Yates シャッフル
  for (let i = positions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [positions[i], positions[j]] = [positions[j], positions[i]];
  }

  // 少しランダムにずらす
  bars.forEach((bar, i) => {
    bar.targetX  = positions[i] + (Math.random() - 0.5) * 120; // ±20px
  });

  draw();
}

resizeCanvas();
shuffleBars() 
window.addEventListener("resize", resizeCanvas);

// ------ Dragging logic ------ //
let draggingBar = null;
let offsetX = 0;
let offsetY = 0;

canvas.addEventListener("mousedown", (e) => {
  const mouseX = e.offsetX;
  const mouseY = e.offsetY;

  // Check if the mouse is over any bar
  // 手前の棒を優先するため後ろから調べる
  for (let i = bars.length - 1; i >= 0; i--) {
    const bar = bars[i];

    const y = canvas.clientHeight - bar.height;

    if (
      mouseX >= bar.x &&
      mouseX <= bar.x + bar.width &&
      mouseY >= y &&
      mouseY <= y + bar.height
    ) {
      draggingBar = bar;
      offsetX = mouseX - bar.x;
      offsetY = mouseY - y;
      break;
    }
  }
});

canvas.addEventListener("mousemove", (e) => {
  if (!draggingBar) return;

  draggingBar.targetX = e.offsetX - offsetX;

  draw();
});

canvas.addEventListener("mouseup", () => {
  draggingBar = null;
});
canvas.addEventListener("mouseleave", () => {
  draggingBar = null;
});

function animate() {
  draw();
  requestAnimationFrame(animate);
}

animate();

// ------ Shuffle logic ------ //
const shuffleBtn = document.getElementById("shuffleBtn");
shuffleBtn.addEventListener("click", () => {
  shuffleBars();
}); 

shuffleBtn.addEventListener("click", () => {
  shuffleBtn.classList.remove("clicked");
  void shuffleBtn.offsetWidth;
  shuffleBtn.classList.add("clicked");
  shuffleBars();
});