/**
 * FormDatePicker 表单字段组件
 */
import React from 'react';
import { Form } from 'antd';
import { DatePicker } from '../DatePicker';
import type { FormDatePickerProps } from '@coding-web/ui-types';

export const FormDatePicker: React.FC<FormDatePickerProps> = ({
  name,
  label,
  required,
  rules,
  hidden,
  disabled,
  datePickerProps,
  formItemProps,
  ...rest
}) => {
  const normalizeRules = () => {
    const rs: any[] = [];
    if (required && !rules?.some((r) => r.required)) {
      rs.push({ required: true, message: `${label}不能为空` });
    }
    if (rules) {
      rs.push(...rules);
    }
    return rs;
  };

  if (hidden) return null;

  return (
    <Form.Item
      name={name}
      label={label}
      rules={normalizeRules()}
      hidden={hidden}
      disabled={disabled}
      {...formItemProps}
      {...rest}
    >
      <DatePicker {...datePickerProps} disabled={disabled} />
    </Form.Item>
  );
};
