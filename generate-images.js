const fs = require('fs');
const { createCanvas } = require('canvas');

const apps = [
  { name: 'app-swagbucks', color: '#ffd700' },
  { name: 'app-premise', color: '#4682b4' },
  { name: 'app-toloka', color: '#8a2be2' },
  { name: 'app-fiverr', color: '#228b22' },
  { name: 'app-google-opinion-rewards', color: '#4169e1' },
  { name: 'app-taka', color: '#008080' },
  { name: 'app-baat', color: '#ff4500' }
];

const width = 400;
const height = 224;

const outputDir = 'c:/Users/APLUS/Downloads/ethiopia-earner-hub-main/src/assets/generated';

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

apps.forEach(app => {
  const canvas = createCanvas(width, height);
  const context = canvas.getContext('2d');

  context.fillStyle = app.color;
  context.fillRect(0, 0, width, height);

  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(`${outputDir}/${app.name}.png`, buffer);
});
