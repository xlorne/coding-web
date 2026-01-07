/**
 * 基础组件Props类型定义
 * 直接继承 antd 组件属性
 */

import type { InputProps as AntInputProps } from 'antd';
import type { SelectProps as AntSelectProps } from 'antd';
import type { CheckboxProps as AntCheckboxProps } from 'antd';
import type { RadioProps as AntRadioProps } from 'antd';
import type { DatePickerProps as AntDatePickerProps } from 'antd';
import type { SwitchProps as AntSwitchProps } from 'antd';
import type { UploadProps as AntUploadProps } from 'antd';

// 导出基础类型，方便组件直接使用
export type InputProps = AntInputProps;
export type TextAreaProps = AntInputProps;
export type SelectProps = AntSelectProps;
export type CheckboxProps = AntCheckboxProps;
export type RadioProps = AntRadioProps;
export type DatePickerProps = AntDatePickerProps;
export type SwitchProps = AntSwitchProps;
export type UploadProps = AntUploadProps;
