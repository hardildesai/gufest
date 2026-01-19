
import fs from 'fs';
import path from 'path';
import http from 'http';

const assets = [
    { name: 'prom-night-poster.png', url: 'http://localhost:3845/assets/8d448fb9406ea5a926d7b4a6f289320bef179e4d.png' },
    { name: 'line-separator-1.svg', url: 'http://localhost:3845/assets/44cd1b964dd41ab9929dc636107b472830f34df1.svg' },
    { name: 'line-separator-2.svg', url: 'http://localhost:3845/assets/8c36e72ea9b69f06252eb450031e1b1a3499248f.svg' },
    { name: 'line-separator-3.svg', url: 'http://localhost:3845/assets/5dc980e91d9d2ef877f90c005a918eb0dc251d77.svg' },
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
