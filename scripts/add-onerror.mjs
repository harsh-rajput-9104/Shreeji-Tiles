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
            if (file.endsWith('.tsx')) {
                results.push(file);
            }
        }
    });
    return results;
}

const filesToProcess = walk('app');

let updatedCount = 0;

for (const file of filesToProcess) {
    if (!fs.existsSync(file)) continue;
    let content = fs.readFileSync(file, 'utf8');
    const originalContent = content;

    // Fast regex to inject onError into <Image /> components that don't already have it
    // Using string replacement loop to carefully insert before closing tag
    let newContent = content.replace(/<Image([^>]*?)\/?>/g, (match, props) => {
        if (props.includes('onError')) return match; 
        // If it's a self-closing tag, insert before /> 
        if (match.endsWith('/>')) {
            return `<Image${props} onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }} />`;
        }
        return `<Image${props} onError={(e) => { e.currentTarget.srcset = ""; e.currentTarget.src = "/images/fallback.jpg"; }}>`;
    });

    if (newContent !== content) {
        fs.writeFileSync(file, newContent, 'utf8');
        updatedCount++;
        console.log(`Updated Image fallback in: ${file}`);
    }
}

console.log(`Added onError fallback to ${updatedCount} files.`);
