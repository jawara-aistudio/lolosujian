const fs = require('fs');
const path = require('path');

const target = process.argv[2] || 'cpns';

const apps = {
  cpns: {
    appId: 'com.lolosujian.cpns',
    appName: 'Lolos CPNS',
    backgroundColor: '#003366'
  },
  utbk: {
    appId: 'com.lolosujian.utbk',
    appName: 'Lolos UTBK',
    backgroundColor: '#1d4ed8'
  },
  bumn: {
    appId: 'com.lolosujian.bumn',
    appName: 'Lolos BUMN',
    backgroundColor: '#0f766e'
  },
  portal: {
    appId: 'com.lolosujian.app',
    appName: 'Lolos Ujian',
    backgroundColor: '#1e293b'
  }
};

const selectedApp = apps[target] || apps.cpns;
const capConfigPath = path.resolve(__dirname, '../capacitor.config.json');

try {
  const currentConfig = JSON.parse(fs.readFileSync(capConfigPath, 'utf8'));
  currentConfig.appId = selectedApp.appId;
  currentConfig.appName = selectedApp.appName;
  if (currentConfig.plugins && currentConfig.plugins.SplashScreen) {
    currentConfig.plugins.SplashScreen.backgroundColor = selectedApp.backgroundColor;
  }
  fs.writeFileSync(capConfigPath, JSON.stringify(currentConfig, null, 2), 'utf8');
  console.log(`[OK] Switched Capacitor Target to: ${target.toUpperCase()}`);
  console.log(`     App ID   : ${selectedApp.appId}`);
  console.log(`     App Name : ${selectedApp.appName}`);
} catch (err) {
  console.error('Error updating capacitor.config.json:', err.message);
  process.exit(1);
}
