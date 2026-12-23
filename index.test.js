import { env as _env } from 'process';
import { execSync } from 'child_process';
import { mkdtempSync, readFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

import generateExtensionDescription from './generate.js';

const DIRNAME = import.meta.dirname;
const INPUT_IDENTIFIER = 'com.example.testing';
const INPUT_NAME = 'Testing';
const INPUT_CONTENT_TYPE = 'SN|Theme';
const INPUT_AREA = 'themes';
const INPUT_VERSION = '0.1.0';
const INPUT_DESCRIPTION = 'Testing description';
const INPUT_URL = 'https://www.example.com/index.html';
const INPUT_DOWNLOAD_URL = 'https://www.example.com/example_0.1.0.zip';
const INPUT_LATEST_URL = 'https://www.example.com/ext.json';
const INPUT_MARKETING_URL = 'https://www.example.com/';
const INPUT_THUMBNAIL_URL = 'https://www.example.com/example.png';
const INPUT_ICON_HEX_COLOR = '#000000';

const BASIC_EXTENSION_INPUT = {
  identifier: INPUT_IDENTIFIER,
  name: INPUT_NAME,
  contentType: INPUT_CONTENT_TYPE,
  area: INPUT_AREA,
  version: INPUT_VERSION,
  description: INPUT_DESCRIPTION,
  url: INPUT_URL,
  downloadUrl: INPUT_DOWNLOAD_URL,
};

const FULL_EXTENSION_INPUT = {
  identifier: INPUT_IDENTIFIER,
  name: INPUT_NAME,
  contentType: INPUT_CONTENT_TYPE,
  area: INPUT_AREA,
  version: INPUT_VERSION,
  description: INPUT_DESCRIPTION,
  url: INPUT_URL,
  downloadUrl: INPUT_DOWNLOAD_URL,
  latestUrl: INPUT_LATEST_URL,
  marketingUrl: INPUT_MARKETING_URL,
  thumbnailUrl: INPUT_THUMBNAIL_URL,
  dockIconBackgroundColor: INPUT_ICON_HEX_COLOR,
  dockIconForegroundColor: INPUT_ICON_HEX_COLOR,
  dockIconBorderColor: INPUT_ICON_HEX_COLOR,
};

const EXPECTED_BASIC_EXTENSION_OUTPUT = {
  identifier: INPUT_IDENTIFIER,
  name: INPUT_NAME,
  content_type: INPUT_CONTENT_TYPE,
  area: INPUT_AREA,
  version: INPUT_VERSION,
  description: INPUT_DESCRIPTION,
  url: INPUT_URL,
  download_url: INPUT_DOWNLOAD_URL,
};

const EXPECTED_FULL_EXTENSION_OUTPUT = {
  identifier: INPUT_IDENTIFIER,
  name: INPUT_NAME,
  content_type: INPUT_CONTENT_TYPE,
  area: INPUT_AREA,
  version: INPUT_VERSION,
  description: INPUT_DESCRIPTION,
  url: INPUT_URL,
  download_url: INPUT_DOWNLOAD_URL,
  latest_url: INPUT_LATEST_URL,
  marketing_url: INPUT_MARKETING_URL,
  thumbnail_url: INPUT_THUMBNAIL_URL,
  dock_icon: {
    type: 'circle',
    background_color: INPUT_ICON_HEX_COLOR,
    foreground_color: INPUT_ICON_HEX_COLOR,
    border_color: INPUT_ICON_HEX_COLOR,
  }
};


describe('Test extension description generation', () => {
  test('generates correct extension description with required fields', () => {
    const extensionDescription = generateExtensionDescription(BASIC_EXTENSION_INPUT);
    expect(extensionDescription).toEqual(EXPECTED_BASIC_EXTENSION_OUTPUT);
  });

  test('generates correct extension description with all fields', () => {
    const extensionDescription = generateExtensionDescription(FULL_EXTENSION_INPUT);
    expect(extensionDescription).toEqual(EXPECTED_FULL_EXTENSION_OUTPUT);
  });
});

describe('Test action execution', () => {
  beforeAll(() => {
    _env['INPUT_IDENTIFIER'] = INPUT_IDENTIFIER;
    _env['INPUT_NAME'] = INPUT_NAME;
    _env['INPUT_CONTENT_TYPE'] = INPUT_CONTENT_TYPE;
    _env['INPUT_AREA'] = INPUT_AREA;
    _env['INPUT_VERSION'] = INPUT_VERSION;
    _env['INPUT_DESCRIPTION'] = INPUT_DESCRIPTION;
    _env['INPUT_URL'] = INPUT_URL;
    _env['INPUT_DOWNLOAD_URL'] = INPUT_DOWNLOAD_URL
  });

  afterAll(() => {
    [
      'INPUT_IDENTIFIER',
      'INPUT_NAME',
      'INPUT_CONTENT_TYPE',
      'INPUT_AREA',
      'INPUT_VERSION',
      'INPUT_DESCRIPTION',
      'INPUT_URL',
      'INPUT_DOWNLOAD_URL',
      'INPUT_OUTPUT_PATH',
    ].forEach(element => {
      delete _env[element];
    });
  });

  test('outputs extension description to STDOUT', () => {
    const ip = join(DIRNAME, 'index.js');
    try {
      execSync(`node ${ip}`, { env: _env, stdio: 'inherit'});
    } catch (error) {
      console.error(error.message);      
    }
  });

  test('outputs extension description to an output path', () => {
    const tempDir = mkdtempSync(join(tmpdir(), 'sn_extension_description_action-'));
    const outputPath = join(tempDir, 'output.json');

    try {
      const ip = join(DIRNAME, 'index.js');
      execSync(`node ${ip}`, {
        env: { ..._env, INPUT_OUTPUT_PATH: outputPath },
        stdio: 'inherit',
      });

      const data = readFileSync(outputPath, 'utf8');
      expect(JSON.parse(data)).toEqual(EXPECTED_BASIC_EXTENSION_OUTPUT);
    } finally {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });
});
