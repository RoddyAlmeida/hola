import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import { fileURLToPath } from 'url';

const execProm = promisify(exec);

// Para obtener __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function ejecutarTimeshift(req, res){
  // Ruta absoluta al script
  const scriptPath = path.join(__dirname, 'scripts', 'timeshift.sh');

  try {
    const { stdout, stderr } = await execProm(`bash "${scriptPath}"`);

    res.json({
      success: true,
      output: stdout.trim(),
      error: stderr ? stderr.trim() : null,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al ejecutar el script',
      error: error.message,
    });
  }
}