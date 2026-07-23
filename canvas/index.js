const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

ctx.globalCompositeOperation = "multiply";

// ------ Bar Settings------ //
// Red
const redBar = {
  x: 60,
  y: 100,
  width: 100,
  height: 300,
  color: "rgba(255,0,0,0.5)"
};

// Blue
const blueBar = {
  x: 120,
  y: 100,
  width: 100,
  height: 360,
  color: "rgba(0,0,255,0.5)"
};

// Yellow
const yellowBar = {
  x: 360,
  y: 100,
  width: 100,
  height: 430,
  color: "rgba(255,255,0,0.5)"
};

// Green
const greenBar = {
  x: 520,
  y: 100,
  width: 100,
  height: 300,
  color: "rgba(0,255,0,0.5)"
};


const bars = [redBar, blueBar, yellowBar, greenBar];

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  bars.forEach(bar => {  
    ctx.fillStyle = bar.color;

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



resizeCanvas();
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

  draggingBar.x = e.offsetX - offsetX;

  draw();
});

canvas.addEventListener("mouseup", () => {
  draggingBar = null;
});
canvas.addEventListener("mouseleave", () => {
  draggingBar = null;
});