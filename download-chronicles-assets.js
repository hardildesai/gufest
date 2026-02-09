
import fs from 'fs';
import path from 'path';
import https from 'http'; // Use http for localhost if that's what the URL is, or https if remote. MCP usually localhost http.

const assets = [
    { name: 'chronicles-frame8.png', url: 'http://localhost:3845/assets/19dd6920da70ae79ec081dfa6c071ac32fa430c1.png' },
    { name: 'chronicles-frame46.png', url: 'http://localhost:3845/assets/3320b636479db7b1ae0abb7ed53fa6d13ea807e1.png' },
    { name: 'chronicles-frame47.png', url: 'http://localhost:3845/assets/d94578cda068996c25e741c1a428edbf015d4f37.png' },
    { name: 'chronicles-frame48.png', url: 'http://localhost:3845/assets/7c57c17641edaf5acb05f643d422d9c38f0fd331.png' },
    { name: 'chronicles-group16.svg', url: 'http://localhost:3845/assets/3a9c4bf0a7233e067829782367e831eb65e9684c.svg' },
    { name: 'chronicles-line1.svg', url: 'http://localhost:3845/assets/191cd71257c7a6cb1384a4db4eace308af83b35b.svg' },
    { name: 'chronicles-frame45.svg', url: 'http://localhost:3845/assets/b2a08fc35d499ec4f7bcd1949606a1e7d6ba1692.svg' },
];

const downloadDir = path.join('public', 'assets');

if (!fs.existsSync(downloadDir)) {
    fs.mkdirSync(downloadDir, { recursive: true });
}

assets.forEach(asset => {
    const filePath = path.join(downloadDir, asset.name);
    const file = fs.createWriteStream(filePath);

    https.get(asset.url, response => {
        response.pipe(file);
        file.on('finish', () => {
            file.close();
            console.log(`Downloaded ${asset.name}`);
        });
    }).on('error', err => {
        fs.unlink(filePath, () => { }); // Delete the file async. (But we don't check result)
        console.error(`Error downloading ${asset.name}: ${err.message}`);
    });
});
