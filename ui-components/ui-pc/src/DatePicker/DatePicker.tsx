/**
 * DatePicker 基础组件
 */
import React from 'react';
import { DatePicker as AntDatePicker } from 'antd';
import type { DatePickerProps } from '@coding-web/ui-types';

const { RangePicker: AntRangePicker } = AntDatePicker;

export interface Props extends DatePickerProps {}

export const DatePicker = React.forwardRef<any, Props>((props, ref) => {
  return <AntDatePicker ref={ref} {...props} />;
});

DatePicker.displayName = 'DatePicker';

export const RangePicker = React.forwardRef<any, Props>((props, ref) => {
  return <AntRangePicker ref={ref} {...props} />;
});

RangePicker.displayName = 'RangePicker';
