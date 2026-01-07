/**
 * Form 相关 Hooks
 */
import { useEffect, useState } from 'react';

/**
 * 表单值监听 Hook
 */
export const useFormValues = (form: any, deps: string[] = []) => {
  const [values, setValues] = useState(() => form.getFieldsValue());

  useEffect(() => {
    const unsubscribe = form.getInternalHooks('RC_FORM_INTERNAL_HOOKS')?.registerWatch?.(
      (values: any, allValues: any) => {
        setValues(allValues);
      }
    );

    return () => {
      unsubscribe?.();
    };
  }, [form]);

  return values;
};

/**
 * 字段联动 Hook
 */
export const useFieldCondition = (
  form: any,
  field: string,
  condition: (values: any) => boolean
): boolean => {
  const [visible, setVisible] = useState(() => {
    const values = form.getFieldsValue();
    return condition(values);
  });

  useEffect(() => {
    const checkCondition = () => {
      const values = form.getFieldsValue();
      setVisible(condition(values));
    };

    const formInstance = form;
    const internalHooks = formInstance.getInternalHooks?.('RC_FORM_INTERNAL_HOOKS');
    const registerWatch = internalHooks?.registerWatch;

    if (registerWatch) {
      const unsubscribe = registerWatch((changedValues: any, allValues: any) => {
        // 只在依赖的字段变化时检查
        const shouldCheck = deps.some((dep) => changedValues[dep] !== undefined);
        if (shouldCheck) {
          checkCondition();
        }
      });

      return unsubscribe;
    }

    // 如果没有 registerWatch，使用 form 监听
    const handleFieldsChange = () => {
      checkCondition();
    };

    formInstance.getFieldValue = new Proxy(formInstance.getFieldValue, {
      apply(target, thisArg, args) {
        handleFieldsChange();
        return Reflect.apply(target, thisArg, args);
      },
    });

    return () => {};
  }, [form, condition]);

  return visible;
};

/**
 * Schema 表单 Hook
 */
export const useSchemaForm = (schema: any) => {
  const [form] = (window as any).ANTD_FORM?.useForm?.();

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      return values;
    } catch (error) {
      console.error('Validation failed:', error);
      throw error;
    }
  };

  const handleReset = () => {
    form.resetFields();
  };

  return {
    form,
    handleSubmit,
    handleReset,
    getFieldsValue: form.getFieldsValue,
    setFieldsValue: form.setFieldsValue,
    getFieldValue: form.getFieldValue,
  };
};
