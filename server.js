const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Mount routes automatically from ./routes
const fs = require('fs');
const routesPath = path.join(__dirname, 'routes');
if (fs.existsSync(routesPath)) {
    fs.readdirSync(routesPath).forEach(file => {
        if (file.endsWith('.js')) {
            const routeName = file.replace('.js', '');
            try {
                const r = require(path.join(routesPath, file));
                app.use(`/api/${routeName}`, r);
                // also mount without /api for backwards compatibility
                app.use(`/${routeName}`, r);
            } catch (e) {
                console.error('Failed to mount', file, e);
            }
        }
    });
}

app.get('/', (req, res) => res.send('LUCT University Portal API running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));