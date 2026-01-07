/**
 * Form字段组件Props类型定义
 */

import type { Rule } from 'antd/es/form';

// Form字段通用属性
export interface FormFieldProps {
  /** 字段名，支持嵌套 */
  name: string | string[];
  /** 标签文本 */
  label?: string;
  /** 是否必填 */
  required?: boolean;
  /** 验证规则 */
  rules?: Rule[];
  /** 是否隐藏 */
  hidden?: boolean;
  /** 是否禁用 */
  disabled?: boolean;
  /** 栅格占位（PC端） */
  span?: number;
  /** 依赖字段（用于联动） */
  dependencies?: string[];
  /** 动态显示条件 */
  condition?: (values: any) => boolean;
  /** 额外的Form.Item属性 */
  formItemProps?: any;
}

// 各Form字段组件Props
export interface FormInputProps extends FormFieldProps {
  /** Input组件属性 */
  inputProps?: any;
}

export interface FormSelectProps extends FormFieldProps {
  /** Select组件属性 */
  selectProps?: any;
}

export interface FormCheckboxProps extends FormFieldProps {
  /** Checkbox组件属性 */
  checkboxProps?: any;
}

export interface FormRadioProps extends FormFieldProps {
  /** Radio组件属性 */
  radioProps?: any;
}

export interface FormDatePickerProps extends FormFieldProps {
  /** DatePicker组件属性 */
  datePickerProps?: any;
}

export interface FormSwitchProps extends FormFieldProps {
  /** Switch组件属性 */
  switchProps?: any;
}

export interface FormUploadProps extends FormFieldProps {
  /** Upload组件属性 */
  uploadProps?: any;
}
