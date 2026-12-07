import { describe, expect, it } from 'vitest'
import { isCustomBuild } from './custom-build-identity'

describe('isCustomBuild', () => {
  it('recognises the Orca Custom executable regardless of case or folder', () => {
    expect(
      isCustomBuild('C:\\Users\\a\\AppData\\Local\\Programs\\Orca Custom\\OrcaCustom.exe')
    ).toBe(true)
    expect(isCustomBuild('D:\\x\\orcacustom.EXE')).toBe(true)
  })

  it('does not treat the official Orca or dev runtimes as custom', () => {
    expect(isCustomBuild('C:\\Users\\a\\AppData\\Local\\Programs\\orca\\Orca.exe')).toBe(false)
    expect(isCustomBuild('D:\\repo\\node_modules\\electron\\dist\\electron.exe')).toBe(false)
  })
})
