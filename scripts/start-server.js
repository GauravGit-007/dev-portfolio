const { execSync, spawn } = require('child_process');

const PORT = 3000;

function killProcessOnPort(port) {
    try {
        console.log(`Checking for processes on port ${port}...`);
        // Find PID on port
        const stdout = execSync(`netstat -ano | findstr :${port}`).toString();
        const lines = stdout.trim().split('\n');
        const pids = new Set();

        lines.forEach(line => {
            const parts = line.trim().split(/\s+/);
            const pid = parts[parts.length - 1];
            if (pid && pid !== '0' && !isNaN(pid)) {
                pids.add(pid);
            }
        });

        if (pids.size > 0) {
            console.log(`Found processes with PIDs: ${Array.from(pids).join(', ')}. Killing them...`);
            pids.forEach(pid => {
                try {
                    execSync(`taskkill /F /PID ${pid}`);
                    console.log(`Successfully killed process ${pid}.`);
                } catch (e) {
                    console.error(`Failed to kill process ${pid}: ${e.message}`);
                }
            });
        } else {
            console.log(`No processes found on port ${port}.`);
        }
    } catch (error) {
        // If netstat finds nothing, it might throw an error (exit code 1)
        console.log(`Port ${port} is clear.`);
    }
}

function startServer() {
    console.log(`Starting Next.js server on port ${PORT}...`);
    const child = spawn('npx', ['next', 'dev', '-p', PORT.toString()], {
        stdio: 'inherit',
        shell: true,
        env: { ...process.env, PORT: PORT.toString() }
    });

    child.on('error', (err) => {
        console.error('Failed to start server:', err);
    });

    child.on('exit', (code) => {
        console.log(`Server process exited with code ${code}`);
    });
}

// Execute
killProcessOnPort(PORT);
startServer();
