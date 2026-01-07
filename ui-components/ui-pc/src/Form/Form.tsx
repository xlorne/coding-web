/**
 * Form 容器组件 - Schema 渲染器
 */
import React from 'react';
import { Form as AntForm, Button } from 'antd';
import { FormInput } from '../FormInput';
import { FormSelect } from '../FormSelect';
import { FormCheckbox } from '../FormCheckbox';
import { FormRadio } from '../FormRadio';
import { FormDatePicker } from '../FormDatePicker';
import type { FormSchema, FormRef } from '@coding-web/ui-types';

// 字段类型映射
const FIELD_COMPONENTS: Record<string, React.ComponentType<any>> = {
  input: FormInput,
  textarea: FormInput,
  password: FormInput,
  select: FormSelect,
  multiSelect: FormSelect,
  checkbox: FormCheckbox,
  radio: FormRadio,
  datePicker: FormDatePicker,
  dateRangePicker: FormDatePicker,
  timePicker: FormDatePicker,
};

export interface FormProps {
  schema: FormSchema;
  formRef?: React.RefObject<FormRef>;
}

export const Form: React.FC<FormProps> = ({ schema, formRef }) => {
  const [form] = AntForm.useForm();

  // 暴露 FormRef 方法
  React.useImperativeHandle(formRef, () => ({
    getFieldsValue: () => form.getFieldsValue(),
    getFieldValue: (name) => form.getFieldValue(name),
    setFieldsValue: (values) => form.setFieldsValue(values),
    resetFields: (fields) => form.resetFields(fields),
    validateFields: (fields) => form.validateFields(fields),
    clearValidate: (fields) => form.clearValidate(fields),
    scrollToField: (name, options) => form.scrollToField(name, options),
  }));

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      schema.actions?.onSubmit?.(values);
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleReset = () => {
    form.resetFields();
    schema.actions?.onReset?.();
  };

  return (
    <AntForm form={form} {...schema.formProps}>
      {schema.fields.map((field, index) => {
        // 处理自定义字段
        if (field.type === 'custom' && field.render) {
          return (
            <AntForm.Item
              key={`field-${index}`}
              name={field.name}
              label={field.label}
              hidden={field.hidden}
            >
              {field.render(field)}
            </AntForm.Item>
          );
        }

        const FieldComponent = FIELD_COMPONENTS[field.type];
        if (!FieldComponent) {
          console.warn(`Unknown field type: ${field.type}`);
          return null;
        }

        return (
          <FieldComponent
            key={`field-${index}`}
            {...field}
            // 处理不同类型的 props
            inputProps={field.type === 'input' || field.type === 'textarea' || field.type === 'password' ? field.props : undefined}
            selectProps={field.type === 'select' || field.type === 'multiSelect' ? field.props : undefined}
            checkboxProps={field.type === 'checkbox' ? field.props : undefined}
            radioProps={field.type === 'radio' ? field.props : undefined}
            datePickerProps={field.type === 'datePicker' || field.type === 'dateRangePicker' || field.type === 'timePicker' ? field.props : undefined}
          />
        );
      })}

      {schema.actions && (
        <AntForm.Item>
          {schema.actions.showSubmit !== false && (
            <Button type="primary" onClick={handleSubmit} {...schema.actions.submitButtonProps}>
              {schema.actions.submitText || '提交'}
            </Button>
          )}
          {schema.actions.showReset !== false && (
            <Button onClick={handleReset} {...schema.actions.resetButtonProps} style={{ marginLeft: 8 }}>
              {schema.actions.resetText || '重置'}
            </Button>
          )}
        </AntForm.Item>
      )}
    </AntForm>
  );
};

// 导出 antd Form 的 hooks 供外部使用
export { Form as AntForm } from 'antd';
export const useForm = AntForm.useForm;
