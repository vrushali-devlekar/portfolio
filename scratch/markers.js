const sharp = require('sharp');

async function run() {
  const lines = [500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000].map(y => {
    const sy = Math.round(y * 533 / 5435);
    return `<line x1="0" y1="${sy}" x2="300" y2="${sy}" stroke="red" stroke-width="1.5"/>
            <text x="5" y="${sy - 3}" fill="#ffeb3b" font-size="12" font-family="sans-serif" font-weight="bold">Y=${y}</text>`;
  }).join('');

  const svg = `<svg width="300" height="533">${lines}</svg>`;

  await sharp('public/vrushali.png')
    .resize(300, 533)
    .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
    .toFile('C:/Users/vdevl/.gemini/antigravity-ide/brain/be3ee86a-508f-457a-8e02-cde7d21f15e9/scratch/vrushali_markers.jpg');

  console.log('Saved markers!');
}

run();
