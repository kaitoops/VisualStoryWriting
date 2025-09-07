/**
 * API Key 加密存储工具类
 * 使用简单的加密算法来保护存储在本地的API密钥
 */

// 简单的加密密钥（在实际生产环境中应该使用更复杂的方案）
const ENCRYPT_KEY = 'VisualStoryWriting2024';

class ApiKeyStorage {
  private static readonly STORAGE_KEY = 'vsw_encrypted_api_key';

  /**
   * 简单的字符串加密函数（基于XOR）
   */
  private static encrypt(text: string): string {
    let result = '';
    for (let i = 0; i < text.length; i++) {
      const char = text.charCodeAt(i);
      const keyChar = ENCRYPT_KEY.charCodeAt(i % ENCRYPT_KEY.length);
      result += String.fromCharCode(char ^ keyChar);
    }
    return btoa(result); // Base64编码
  }

  /**
   * 简单的字符串解密函数
   */
  private static decrypt(encryptedText: string): string {
    try {
      const text = atob(encryptedText); // Base64解码
      let result = '';
      for (let i = 0; i < text.length; i++) {
        const char = text.charCodeAt(i);
        const keyChar = ENCRYPT_KEY.charCodeAt(i % ENCRYPT_KEY.length);
        result += String.fromCharCode(char ^ keyChar);
      }
      return result;
    } catch (error) {
      console.error('解密失败:', error);
      return '';
    }
  }

  /**
   * 保存API密钥到本地存储
   */
  static saveApiKey(apiKey: string): void {
    if (!apiKey || apiKey.trim() === '') {
      console.warn('API密钥为空，跳过保存');
      return;
    }

    try {
      const encrypted = this.encrypt(apiKey.trim());
      localStorage.setItem(this.STORAGE_KEY, encrypted);
      console.log('API密钥已加密保存');
    } catch (error) {
      console.error('保存API密钥失败:', error);
    }
  }

  /**
   * 从本地存储读取API密钥
   */
  static getApiKey(): string {
    try {
      const encrypted = localStorage.getItem(this.STORAGE_KEY);
      if (!encrypted) {
        return '';
      }
      
      const decrypted = this.decrypt(encrypted);
      return decrypted;
    } catch (error) {
      console.error('读取API密钥失败:', error);
      return '';
    }
  }

  /**
   * 清除保存的API密钥
   */
  static clearApiKey(): void {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      console.log('API密钥已清除');
    } catch (error) {
      console.error('清除API密钥失败:', error);
    }
  }

  /**
   * 检查是否有保存的API密钥
   */
  static hasApiKey(): boolean {
    try {
      const encrypted = localStorage.getItem(this.STORAGE_KEY);
      return encrypted !== null && encrypted !== '';
    } catch (error) {
      console.error('检查API密钥失败:', error);
      return false;
    }
  }

  /**
   * 验证API密钥格式（基本验证）
   */
  static validateApiKey(apiKey: string): boolean {
    if (!apiKey || typeof apiKey !== 'string') {
      return false;
    }
    
    // 基本格式检查：长度和前缀
    const trimmed = apiKey.trim();
    return trimmed.length > 10 && (trimmed.startsWith('sk-') || trimmed.startsWith('Bearer ') || trimmed.length > 20);
  }
}

export default ApiKeyStorage;