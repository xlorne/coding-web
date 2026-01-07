/**
 * FormSelect 表单字段组件
 */
import React from 'react';
import { Form } from 'antd';
import { Select } from '../Select';
import type { FormSelectProps } from '@coding-web/ui-types';

export const FormSelect: React.FC<FormSelectProps> = ({
  name,
  label,
  required,
  rules,
  hidden,
  disabled,
  selectProps,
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
      <Select {...selectProps} disabled={disabled} />
    </Form.Item>
  );
};
