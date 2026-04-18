const fs = require('fs');
const path = require('path');

function checkFile(filePath) {
    try {
        console.log(`Checking: ${filePath}`);
        const content = fs.readFileSync(filePath, 'utf8');
        const imports = content.match(/from\s+['"](.+?)['"]/g);
        if (imports) {
            imports.forEach(imp => {
                const relPath = imp.match(/['"](.+?)['"]/)[1];
                if (relPath.startsWith('.')) {
                    const fullPath = path.resolve(path.dirname(filePath), relPath);
                    const extensions = ['.ts', '.tsx', '.js', '.json', '/index.ts', '/index.js'];
                    let found = false;
                    for (const ext of extensions) {
                        if (fs.existsSync(fullPath + ext) || fs.existsSync(fullPath)) {
                            found = true;
                            break;
                        }
                    }
                    if (!found) {
                        console.error(`!!! BROKEN IMPORT in ${filePath}: ${relPath}`);
                    }
                }
            });
        }
    } catch (e) {}
}

function walk(dir) {
    fs.readdirSync(dir).forEach(file => {
        const full = path.join(dir, file);
        if (fs.statSync(full).isDirectory()) {
            if (file !== 'node_modules') walk(full);
        } else if (full.endsWith('.ts')) {
            checkFile(full);
        }
    });
}

walk('./src');
console.log('SCAN COMPLETE');
