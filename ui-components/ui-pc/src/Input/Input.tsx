/**
 * Input 基础组件
 */
import React from 'react';
import { Input as AntInput } from 'antd';
import type { InputProps } from '@coding-web/ui-types';

const { TextArea: AntTextArea } = AntInput;

export interface Props extends InputProps {}

export const Input = React.forwardRef<any, Props>((props, ref) => {
  return <AntInput ref={ref} {...props} />;
});

Input.displayName = 'Input';

export const TextArea = React.forwardRef<any, Props>((props, ref) => {
  return <AntTextArea ref={ref} {...props} />;
});

TextArea.displayName = 'TextArea';
