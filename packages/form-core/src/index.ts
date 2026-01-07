/**
 * form-core 表单核心逻辑
 */

// 字段类型注册器
export const fieldRegistry = new Map<string, React.ComponentType<any>>();

/**
 * 注册字段类型
 */
export const registerFieldType = (type: string, component: React.ComponentType<any>) => {
  fieldRegistry.set(type, component);
};

/**
 * 获取字段类型组件
 */
export const getFieldType = (type: string): React.ComponentType<any> | undefined => {
  return fieldRegistry.get(type);
};

/**
 * 检查字段类型是否已注册
 */
export const hasFieldType = (type: string): boolean => {
  return fieldRegistry.has(type);
};

/**
 * 注销字段类型
 */
export const unregisterFieldType = (type: string) => {
  fieldRegistry.delete(type);
};

// 导出 hooks
export * from './hooks';
