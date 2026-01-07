/**
 * FormCheckbox 表单字段组件
 */
import React from 'react';
import { Form } from 'antd';
import { Checkbox } from '../Checkbox';
import type { FormCheckboxProps } from '@coding-web/ui-types';

export const FormCheckbox: React.FC<FormCheckboxProps> = ({
  name,
  label,
  required,
  rules,
  hidden,
  disabled,
  checkboxProps,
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
      valuePropName="checked"
      {...formItemProps}
      {...rest}
    >
      <Checkbox {...checkboxProps} disabled={disabled} />
    </Form.Item>
  );
};
