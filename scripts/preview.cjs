const express = require('express');
const compression = require('compression');
const path = require('node:path');
const fs = require('node:fs');

const build = path.resolve(__dirname, '../build');
if (!fs.existsSync(path.join(build, '404.html'))) {
  throw new Error('npm run build로 프로덕션 빌드를 먼저 생성해 주세요.');
}

const app = express();
app.use(compression());
app.use(express.static(build));
app.use((req, res) => res.status(404).sendFile(path.join(build, '404.html')));
const port = Number(process.argv[2] || 4174);
app.listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}`));
