/**
 * App PC 主应用组件
 */
import React, { useRef } from 'react';
import { Form } from '@coding-web/ui-pc';
import type { FormSchema, FormRef } from '@coding-web/ui-types';

// 定义表单 Schema
const schema: FormSchema = {
  formProps: {
    layout: 'horizontal',
    labelCol: { span: 4 },
    wrapperCol: { span: 20 },
  },
  fields: [
    {
      type: 'input',
      name: 'username',
      label: '用户名',
      required: true,
      props: {
        placeholder: '请输入用户名',
      },
    },
    {
      type: 'password',
      name: 'password',
      label: '密码',
      required: true,
      props: {
        placeholder: '请输入密码',
      },
    },
    {
      type: 'select',
      name: 'role',
      label: '角色',
      required: true,
      props: {
        placeholder: '请选择角色',
        options: [
          { label: '管理员', value: 'admin' },
          { label: '用户', value: 'user' },
          { label: '访客', value: 'guest' },
        ],
      },
    },
    {
      type: 'checkbox',
      name: 'agree',
      label: '同意协议',
      required: true,
      props: {
        children: '我已阅读并同意用户协议',
      },
    },
    {
      type: 'radio',
      name: 'gender',
      label: '性别',
      props: {
        options: [
          { label: '男', value: 'male' },
          { label: '女', value: 'female' },
        ],
      },
    },
    {
      type: 'datePicker',
      name: 'birthday',
      label: '生日',
      props: {
        placeholder: '请选择生日',
        style: { width: '100%' },
      },
    },
  ],
  actions: {
    submitText: '提交',
    resetText: '重置',
    showSubmit: true,
    showReset: true,
    onSubmit: (values) => {
      console.log('表单提交:', values);
      alert(JSON.stringify(values, null, 2));
    },
    onReset: () => {
      console.log('表单重置');
    },
  },
};

const App: React.FC = () => {
  const formRef = useRef<FormRef>(null);

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Coding Web - App PC</h1>
      <p>基于 pnpm monorepo 的前端框架</p>

      <div style={{ marginTop: '40px' }}>
        <h2>Schema 表单示例</h2>
        <Form schema={schema} formRef={formRef} />
      </div>
    </div>
  );
};

export default App;
