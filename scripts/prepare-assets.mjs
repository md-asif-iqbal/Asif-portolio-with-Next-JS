import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const publicDir = path.resolve('public');
const projectsDir = path.join(publicDir, 'projects');
const achievementsDir = path.join(publicDir, 'achievements');

if (!fs.existsSync(projectsDir)) fs.mkdirSync(projectsDir, { recursive: true });
if (!fs.existsSync(achievementsDir)) fs.mkdirSync(achievementsDir, { recursive: true });

async function processImage(inputPath, outputPath, width = 1600, height = 1000, options = {}) {
  const { fit = 'cover', background = { r: 7, g: 8, b: 15, alpha: 1 } } = options;
  await sharp(inputPath)
    .resize(width, height, { fit, background, position: 'center' })
    .webp({ quality: 90 })
    .toFile(outputPath);
  console.log(`Created: ${outputPath}`);
}

async function createProjectVariants(slug, sourceImage, title, accentColor) {
  // Variant 1: Main showcase
  await processImage(sourceImage, path.join(projectsDir, `${slug}-1.webp`), 1600, 1000, { fit: 'contain' });

  // Variant 2: Zoomed in / Feature focus
  await sharp(sourceImage)
    .resize(1800, 1125, { fit: 'cover', position: 'top' })
    .extract({ left: 100, top: 50, width: 1600, height: 1000 })
    .webp({ quality: 90 })
    .toFile(path.join(projectsDir, `${slug}-2.webp`));
  console.log(`Created: ${slug}-2.webp`);

  // Variant 3: Detail composition with dark antigravity frame
  const svgOverlay = Buffer.from(`
    <svg width="1600" height="1000" viewBox="0 0 1600 1000" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="#07080F" stop-opacity="0.95"/>
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#grad)" />
      <rect x="60" y="60" width="1480" height="880" rx="24" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>
      <circle cx="100" cy="100" r="8" fill="#FF5F56"/>
      <circle cx="125" cy="100" r="8" fill="#FFBD2E"/>
      <circle cx="150" cy="100" r="8" fill="#27C93F"/>
      <text x="800" y="105" text-anchor="middle" fill="#C9CEE0" font-family="monospace" font-size="16" letter-spacing="2">${title.toUpperCase()} // ARCHITECTURE VIEW</text>
    </svg>
  `);

  const resizedInner = await sharp(sourceImage)
    .resize(1400, 800, { fit: 'contain', background: { r: 14, g: 18, b: 38, alpha: 0.8 } })
    .toBuffer();

  await sharp({
    create: {
      width: 1600,
      height: 1000,
      channels: 4,
      background: { r: 7, g: 8, b: 15, alpha: 1 }
    }
  })
    .composite([
      { input: resizedInner, top: 130, left: 100 },
      { input: svgOverlay, top: 0, left: 0 }
    ])
    .webp({ quality: 90 })
    .toFile(path.join(projectsDir, `${slug}-3.webp`));
  console.log(`Created: ${slug}-3.webp`);
}

async function run() {
  console.log('Generating project images...');
  await createProjectVariants('bridge-to-bd', 'bridge-to-bd-showcase.png', 'Bridge to Bangladesh', '#7CF2D4');
  await createProjectVariants('ai-interview', 'ai-interview-showcase.png', 'AI Interview System', '#A98BFF');
  await createProjectVariants('bd-shoes', 'bd-shoes-showcase.png', 'BD Shoes E-Commerce', '#FF8A5B');

  console.log('Generating achievement images...');
  await sharp('cse.png').webp({ quality: 90 }).toFile(path.join(achievementsDir, 'cse-project-show.webp'));
  await sharp('javascript.png').webp({ quality: 90 }).toFile(path.join(achievementsDir, 'hackerrank-javascript.webp'));
  await sharp('software.png').webp({ quality: 90 }).toFile(path.join(achievementsDir, 'hackerrank-problem-solving.webp'));

  console.log('Generating profile image...');
  await sharp('profile.jpg')
    .resize(800, 1000, { fit: 'cover', position: 'top' })
    .webp({ quality: 92 })
    .toFile(path.join(publicDir, 'profile.webp'));

  console.log('All image assets prepared successfully!');
}

run().catch(console.error);
