
import fs from 'fs';
import path from 'path';
import http from 'http';

const assets = [
    { name: 'footer-bg-frame8.png', url: 'http://localhost:3845/assets/19dd6920da70ae79ec081dfa6c071ac32fa430c1.png' },
    { name: 'footer-logo-image2.png', url: 'http://localhost:3845/assets/6ba7e6b3adc3abee4ce610add4251f888d64c0fb.png' },
    { name: 'footer-line1.svg', url: 'http://localhost:3845/assets/191cd71257c7a6cb1384a4db4eace308af83b35b.svg' },
];

const downloadDir = path.join(process.cwd(), 'public', 'assets');

if (!fs.existsSync(downloadDir)) {
    fs.mkdirSync(downloadDir, { recursive: true });
}

assets.forEach(asset => {
    const dest = path.join(downloadDir, asset.name);
    const file = fs.createWriteStream(dest);

    http.get(asset.url, (response) => {
        response.pipe(file);
        file.on('finish', () => {
            file.close();
            console.log(`Downloaded ${asset.name}`);
        });
    }).on('error', (err) => {
        fs.unlink(dest, () => { });
        console.error(`Error downloading ${asset.name}: ${err.message}`);
    });
});
