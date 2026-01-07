/**
 * Radio 基础组件
 */
import React from 'react';
import { Radio as AntRadio } from 'antd';
import type { RadioProps } from '@coding-web/ui-types';

const { Group: AntRadioGroup } = AntRadio;

export interface Props extends RadioProps {}

export const Radio = React.forwardRef<any, Props>((props, ref) => {
  return <AntRadio ref={ref} {...props} />;
});

Radio.displayName = 'Radio';

export const RadioGroup = React.forwardRef<any, any>((props, ref) => {
  return <AntRadioGroup ref={ref} {...props} />;
});

RadioGroup.displayName = 'RadioGroup';
