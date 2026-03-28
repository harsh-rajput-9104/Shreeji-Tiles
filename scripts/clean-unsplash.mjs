import fs from 'fs';
import path from 'path';

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = dir + '/' + file;
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            if (file.endsWith('.ts') || file.endsWith('.tsx')) {
                results.push(file);
            }
        }
    });
    return results;
}

const filesToProcess = ['lib/images.ts', ...walk('app')];

let updatedCount = 0;

for (const file of filesToProcess) {
    if (!fs.existsSync(file)) continue;
    let content = fs.readFileSync(file, 'utf8');

    const originalContent = content;

    // 1. Strip all Unsplash query parameters (?q=80&w=... etc)
    // Matches https://images.unsplash.com/photo-1234?xyz and removes ?xyz up to the quote or whitespace
    content = content.replace(/(https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9\-]+)\?[^"'\s]+/g, '$1');

    if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
        updatedCount++;
        console.log(`Updated images in: ${file}`);
    }
}

console.log(`Cleaned unplash URLs in ${updatedCount} files.`);
