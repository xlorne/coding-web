/**
 * Checkbox 基础组件
 */
import React from 'react';
import { Checkbox as AntCheckbox } from 'antd';
import type { CheckboxProps } from '@coding-web/ui-types';

const { Group: AntCheckboxGroup } = AntCheckbox;

export interface Props extends CheckboxProps {}

export const Checkbox = React.forwardRef<any, Props>((props, ref) => {
  return <AntCheckbox ref={ref} {...props} />;
});

Checkbox.displayName = 'Checkbox';

export const CheckboxGroup = React.forwardRef<any, any>((props, ref) => {
  return <AntCheckboxGroup ref={ref} {...props} />;
});

CheckboxGroup.displayName = 'CheckboxGroup';
