// Orca Custom (Windows) is installed beside the official Orca and must never share its identity.
// The packaged exe name is the only marker readable from the Electron app, the CLI (run as Node by
// that exe) and the daemon copy alike; config/electron-builder.config.cjs sets it via win.executableName.
import { win32 } from 'node:path'

export const CUSTOM_EXECUTABLE_FILENAME = 'OrcaCustom.exe'
export const CUSTOM_USER_DATA_DIR_NAME = 'orca-custom'
export const CUSTOM_APP_USER_MODEL_ID = 'com.orcadev.custom'
export const CUSTOM_LOCAL_HOST_ROOT_NAME = 'OrcaCustom'

export function isCustomBuild(execPath: string = process.execPath): boolean {
  return win32.basename(execPath).toLowerCase() === CUSTOM_EXECUTABLE_FILENAME.toLowerCase()
}
