// generator.test.js
// Tests for rc-app-gen core logic

import { RC_SYSTEM_PROMPT } from '../src/prompt.js';

describe('RC System Prompt', () => {
  test('contains core RC App architecture sections', () => {
    expect(RC_SYSTEM_PROMPT).toContain('app.json');
    expect(RC_SYSTEM_PROMPT).toContain('ISlashCommand');
    expect(RC_SYSTEM_PROMPT).toContain('IPersistence');
    expect(RC_SYSTEM_PROMPT).toContain('IHttp');
    expect(RC_SYSTEM_PROMPT).toContain('IApiEndpoint');
  });

  test('instructs Gemini to return valid JSON', () => {
    expect(RC_SYSTEM_PROMPT).toContain('"files"');
    expect(RC_SYSTEM_PROMPT).toContain('"summary"');
  });
});

describe('File Writer', () => {
  test('writeAppFiles creates expected structure', async () => {
    const { writeAppFiles } = await import('../src/writer.js');
    const { mkdtemp, readdir, rm } = await import('fs/promises');
    const { tmpdir } = await import('os');
    const path = await import('path');

    const tmpDir = await mkdtemp(path.join(tmpdir(), 'rc-test-'));

    const mockAppData = {
      files: [
        { path: 'app.json', content: '{"name":"TestApp"}' },
        { path: 'TestApp.ts', content: 'export class TestApp {}' },
        { path: 'commands/TestCommand.ts', content: 'export class TestCommand {}' }
      ],
      summary: 'A test app'
    };

    await writeAppFiles(tmpDir, mockAppData);

    const files = await readdir(tmpDir);
    expect(files).toContain('app.json');
    expect(files).toContain('TestApp.ts');
    expect(files).toContain('commands');
    expect(files).toContain('README.md'); // auto-generated

    await rm(tmpDir, { recursive: true });
  });
});
