
import fs from 'fs';
import path from 'path';
import http from 'http';

const assets = [
    { name: 'whatson-bg-line.svg', url: 'http://localhost:3845/assets/c209346a14d06b10f3ebb7bbd660b54900e9a09c.svg' },
    { name: 'whatson-header-frame34.png', url: 'http://localhost:3845/assets/60c85aed84586fdf6df9989e7d3ddd5a3415f1d4.png' },
    { name: 'whatson-img-baseball.png', url: 'http://localhost:3845/assets/eeb597129b48b203ca8fa3fed988db2a9395d5f0.png' },
    { name: 'whatson-img-image4.png', url: 'http://localhost:3845/assets/24f30b981eeb763e3d2f77f82234ab0b48d2f514.png' },
    { name: 'whatson-arrow-group14.svg', url: 'http://localhost:3845/assets/06003aa7b3006ffbc7e3764eba7181543f3dbdd2.svg' },
    { name: 'whatson-arrow-group15.svg', url: 'http://localhost:3845/assets/de7c08b0c92720f4b4d5282da9aa68d19238f97c.svg' },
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
