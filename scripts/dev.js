const { spawn, exec } = require('child_process');

const port = process.env.PORT || 5051;
const docsUrl = `http://localhost:${port}/api-docs`;
let hasOpenedBrowser = false;

function getOpenCommand(url) {
  if (process.platform === 'darwin') {
    return `open "${url}"`;
  }

  if (process.platform === 'win32') {
    return `start "" "${url}"`;
  }

  return `xdg-open "${url}"`;
}

const child = spawn('npx', ['nodemon', 'src/server.js'], {
  stdio: ['inherit', 'pipe', 'pipe'],
  env: process.env,
});

function maybeOpenBrowser(output) {
  if (hasOpenedBrowser) {
    return;
  }

  if (!output.includes(`Server running on port ${port}`)) {
    return;
  }

  hasOpenedBrowser = true;
  exec(getOpenCommand(docsUrl), (error) => {
    if (error) {
      console.error(`Could not open browser automatically: ${error.message}`);
      console.log(`Open this URL manually: ${docsUrl}`);
    }
  });
}

child.stdout.on('data', (data) => {
  const text = data.toString();
  process.stdout.write(text);
  maybeOpenBrowser(text);
});

child.stderr.on('data', (data) => {
  process.stderr.write(data.toString());
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
