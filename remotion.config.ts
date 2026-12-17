import { Config } from '@remotion/cli/config';

const isColabOrLinux =
  process.platform === 'linux' ||
  Boolean(process.env.COLAB_RELEASE_TAG) ||
  Boolean(process.env.COLAB_GPU);

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setHardwareAcceleration('if-possible');

if (isColabOrLinux) {
  Config.setChromeMode('headless-shell');
  Config.setDisableSharedMemoryCapture(true);
  Config.setChromiumFlags({
    'no-sandbox': true,
    'disable-dev-shm-usage': true,
  });
}
