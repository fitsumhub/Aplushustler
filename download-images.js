import fetch from 'node-fetch';
import fs from 'fs';
import path from 'path';

const apps = [
  { name: 'app-swagbucks', color: 'ffd700' },
  { name: 'app-premise', color: '4682b4' },
  { name: 'app-toloka', color: '8a2be2' },
  { name: 'app-fiverr', color: '228b22' },
  { name: 'app-google-opinion-rewards', color: '4169e1' },
  { name: 'app-taka', color: '008080' },
  { name: 'app-baat', color: 'ff4500' }
];

const width = 400;
const height = 224;

const outputDir = 'c:/Users/APLUS/Downloads/ethiopia-earner-hub-main/src/assets/generated';

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

apps.forEach(async (app) => {
  const url = `https://placehold.co/${width}x${height}/${app.color}/FFFFFF/?text=${app.name}`;
  const filePath = path.join(outputDir, `${app.name}.png`);
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
    }
    const fileStream = fs.createWriteStream(filePath);
    await new Promise((resolve, reject) => {
      response.body.pipe(fileStream);
      response.body.on('error', reject);
      fileStream.on('finish', resolve);
    });
    console.log(`Downloaded ${app.name}.png`);
  } catch (error) {
    console.error(`Error downloading ${app.name}.png: ${error.message}`);
    // Clean up the partially downloaded file if an error occurs
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
});
