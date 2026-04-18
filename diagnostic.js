const fs = require('fs');
const path = require('path');

process.on('uncaughtException', (err) => {
    console.error('CRASHED DURING IMPORT:');
    console.error(err);
    process.exit(1);
});

function tryImport(filePath) {
    try {
        console.log(`Pinging: ${filePath}`);
        // For TS files we use ts-node register already
        require(path.resolve(filePath));
    } catch (e) {
        console.error(`!!! CRASH in ${filePath}`);
        console.error(e);
        process.exit(1);
    }
}

// Ping controllers
console.log('--- Checking Controllers ---');
const controllers = fs.readdirSync('./src/controllers');
controllers.forEach(c => tryImport(`./src/controllers/${c}`));

// Ping routes
console.log('--- Checking Routes ---');
const routes = fs.readdirSync('./src/routes');
routes.forEach(r => tryImport(`./src/routes/${r}`));

console.log('--- ALL MODULES HEALTHY ---');
