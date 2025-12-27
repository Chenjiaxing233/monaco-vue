import { WebContainer } from '@webcontainer/api';

let webcontainerInstance: WebContainer | null = null;

// 初始化WebContainer
export async function initWebContainer() {
  if (!webcontainerInstance) {
    webcontainerInstance = await WebContainer.boot();
  }
  return webcontainerInstance;
}

// 读取文件目录
export async function readDirectory(path: string = '/') {
  if (!webcontainerInstance) {
    await initWebContainer();
  }

  try {
    const files = await webcontainerInstance!.fs.readdir(path, {
      withFileTypes: true,
    });

    return files.map(file => ({
      name: file.name,
      isDirectory: file.isDirectory(),
      isFile: file.isFile(),
      path: `${path === '/' ? '' : path}/${file.name}`,
    }));
  } catch (error) {
    console.error('Failed to read directory:', error);
    return [];
  }
}

// 读取文件内容
export async function readFile(filePath: string) {
  if (!webcontainerInstance) {
    await initWebContainer();
  }

  try {
    const content = await webcontainerInstance!.fs.readFile(filePath, 'utf-8');
    return content;
  } catch (error) {
    console.error('Failed to read file:', error);
    return null;
  }
}

// 写入文件
export async function writeFile(filePath: string, content: string) {
  if (!webcontainerInstance) {
    await initWebContainer();
  }

  try {
    await webcontainerInstance!.fs.writeFile(filePath, content, 'utf-8');
    return true;
  } catch (error) {
    console.error('Failed to write file:', error);
    return false;
  }
}

// 创建目录
export async function createDirectory(path: string) {
  if (!webcontainerInstance) {
    await initWebContainer();
  }

  try {
    await webcontainerInstance!.fs.mkdir(path, { recursive: true });
    return true;
  } catch (error) {
    console.error('Failed to create directory:', error);
    return false;
  }
}

// 删除文件或目录
export async function deletePath(path: string) {
  if (!webcontainerInstance) {
    await initWebContainer();
  }

  try {
    await webcontainerInstance!.fs.rm(path, { recursive: true, force: true });
    return true;
  } catch (error) {
    console.error('Failed to delete path:', error);
    return false;
  }
}

// 获取文件状态
export async function getFileStatus(path: string) {
  if (!webcontainerInstance) {
    await initWebContainer();
  }

  try {
    // 尝试读取目录来判断是否存在且是目录
    await webcontainerInstance!.fs.readdir(path);
    return {
      exists: true,
      isDirectory: true,
      isFile: false,
      size: 0,
      mtime: new Date(),
    };
  } catch (e) {
    try {
      // 尝试读取文件来判断是否存在且是文件
      const content = await webcontainerInstance!.fs.readFile(path, 'utf-8');
      return {
        exists: true,
        isDirectory: false,
        isFile: true,
        size: content.length,
        mtime: new Date(),
      };
    } catch (error) {
      return {
        exists: false,
        isDirectory: false,
        isFile: false,
        size: 0,
        mtime: new Date(0),
      };
    }
  }
}