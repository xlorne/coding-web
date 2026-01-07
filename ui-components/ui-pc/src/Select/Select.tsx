/**
 * Select 基础组件
 */
import React from 'react';
import { Select as AntSelect } from 'antd';
import type { SelectProps } from '@coding-web/ui-types';

export interface Props extends SelectProps {}

export const Select = React.forwardRef<any, Props>((props, ref) => {
  return <AntSelect ref={ref} {...props} />;
});

Select.displayName = 'Select';
