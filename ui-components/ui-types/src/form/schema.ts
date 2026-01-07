/**
 * Schema相关Props类型定义
 */

import type { FormProps } from 'antd';

// 支持的字段类型
export type FieldType =
  | 'input'
  | 'textarea'
  | 'password'
  | 'select'
  | 'multiSelect'
  | 'datePicker'
  | 'dateRangePicker'
  | 'timePicker'
  | 'radio'
  | 'checkbox'
  | 'switch'
  | 'upload'
  | 'cascader'
  | 'treeSelect'
  | 'number'
  | 'custom';

// Schema字段定义
export interface SchemaField {
  /** 字段类型 */
  type: FieldType;
  /** 字段名 */
  name: string | string[];
  /** 标签 */
  label?: string;
  /** 是否必填 */
  required?: boolean;
  /** 验证规则 */
  rules?: any[];
  /** 是否隐藏 */
  hidden?: boolean;
  /** 是否禁用 */
  disabled?: boolean;
  /** 占位符 */
  placeholder?: string;
  /** 依赖字段 */
  dependencies?: string[];
  /** 动态显示条件 */
  condition?: (values: any) => boolean;
  /** 栅格占位 */
  span?: number;
  /** 组件属性 */
  props?: any;
  /** 自定义渲染（type=custom时使用） */
  render?: (field: any) => React.ReactNode;
}

// Schema表单配置
export interface FormSchema {
  /** 字段列表 */
  fields: SchemaField[];
  /** Form组件属性 */
  formProps?: Omit<FormProps, 'form'>;
  /** 操作按钮配置 */
  actions?: {
    submitText?: string;
    resetText?: string;
    showSubmit?: boolean;
    showReset?: boolean;
    onSubmit?: (values: any) => void | Promise<void>;
    onReset?: () => void;
    submitButtonProps?: any;
    resetButtonProps?: any;
  };
}

// FormRef 接口（参考 antd Form.Instance）
export interface FormRef {
  /** 获取字段值 */
  getFieldsValue: () => any;
  /** 获取单个字段值 */
  getFieldValue: (name: string | string[]) => any;
  /** 设置字段值 */
  setFieldsValue: (values: any) => void;
  /** 重置字段 */
  resetFields: (fields?: string[] | string[][]) => void;
  /** 验证字段 */
  validateFields: (fields?: string[] | string[][]) => Promise<any>;
  /** 验证单个字段 */
  validateField: (name: string | string[]) => Promise<any>;
  /** 清除验证状态 */
  clearValidate: (fields?: string[] | string[][]) => void;
  /** 滚动到字段 */
  scrollToField: (name: string | string[], options?: any) => void;
}
