/**
 * utils 工具库
 */

// 格式化工具
export const format = {
  /** 格式化日期 */
  date: (date: Date | string, format = 'YYYY-MM-DD HH:mm:ss') => {
    // TODO: 实现 date-fns 或 dayjs 格式化
    return String(date);
  },

  /** 格式化数字 */
  number: (num: number, decimals = 2) => {
    return num.toFixed(decimals);
  },

  /** 格式化货币 */
  currency: (amount: number, currency = 'CNY') => {
    return new Intl.NumberFormat('zh-CN', { style: 'currency', currency }).format(amount);
  },
};

// 验证工具
export const validate = {
  /** 验证邮箱 */
  email: (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  /** 验证手机号 */
  phone: (phone: string) => {
    return /^1[3-9]\d{9}$/.test(phone);
  },

  /** 验证身份证号 */
  idCard: (idCard: string) => {
    return /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[0-9Xx]$/.test(idCard);
  },
};

// 字符串工具
export const string = {
  /** 生成随机字符串 */
  random: (length = 8) => {
    return Math.random().toString(36).substring(2, 2 + length);
  },

  /** 驼峰转下划线 */
  camelToSnake: (str: string) => {
    return str.replace(/[A-Z]/g, (match) => `_${match.toLowerCase()}`);
  },

  /** 下划线转驼峰 */
  snakeToCamel: (str: string) => {
    return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
  },
};

// 数组工具
export const array = {
  /** 数组去重 */
  unique: <T>(arr: T[]): T[] => {
    return Array.from(new Set(arr));
  },

  /** 数组分组 */
  groupBy: <T>(arr: T[], key: keyof T): Record<string, T[]> => {
    return arr.reduce((result, item) => {
      const groupKey = String(item[key]);
      if (!result[groupKey]) {
        result[groupKey] = [];
      }
      result[groupKey].push(item);
      return result;
    }, {} as Record<string, T[]>);
  },
};

// 对象工具
export const object = {
  /** 深拷贝 */
  deepClone: <T>(obj: T): T => {
    return JSON.parse(JSON.stringify(obj));
  },

  /** 对象合并 */
  merge: <T extends object>(...objs: Partial<T>[]): T => {
    return Object.assign({}, ...objs) as T;
  },

  /** 获取嵌套属性值 */
  get: (obj: any, path: string, defaultValue?: any) => {
    const keys = path.split('.');
    let result = obj;
    for (const key of keys) {
      if (result == null) {
        return defaultValue;
      }
      result = result[key];
    }
    return result ?? defaultValue;
  },
};
