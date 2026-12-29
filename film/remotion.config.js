import { Config } from '@remotion/cli/config';

// Figuren und Umgebungen kommen direkt aus shared/brand, ohne Kopie: staticFile('umgebungen/…').
Config.setPublicDir('../shared/brand');
Config.setVideoImageFormat('png');
Config.setCrf(18);
Config.setOverwriteOutput(true);
