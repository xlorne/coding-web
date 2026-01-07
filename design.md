# 技术实现设计方案

## 一、Monorepo整体架构设计

### 1.1 目录结构设计

```
coding-web/
├── pnpm-workspace.yaml          # pnpm workspace配置
├── package.json                 # 根package.json
├── tsconfig.base.json           # 基础TS配置
├── .eslintrc.base.js            # 基础ESLint配置
├── .prettierrc                  # Prettier配置
├── .gitignore
├── .npmrc                       # pnpm配置
│
├── apps/
│   ├── app-pc/                  # PC端应用
│   │   ├── src/
│   │   ├── rsbuild.config.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── app-mobile/              # 移动端应用
│       ├── src/
│       ├── rsbuild.config.ts
│       ├── package.json
│       └── tsconfig.json
│
├── bs-components/               # 业务组件库（每个业务模块都是独立子包）
│   ├── salary-pc/               # PC端薪酬业务模块
│   │   ├── src/
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── salary-mobile/           # 移动端薪酬业务模块
│   │   ├── src/
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── user-pc/                 # PC端用户业务模块
│   │   ├── src/
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── user-mobile/             # 移动端用户业务模块
│   │   ├── src/
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── xxx-pc/xxx-mobile/       # 其他业务模块...
│
├── ui-components/               # UI组件库
│   ├── ui-types/                # 公共类型定义
│   │   ├── src/
│   │   │   ├── form/            # 表单类型
│   │   │   │   ├── base.ts      # 基础组件Props
│   │   │   │   ├── field.ts     # Form字段组件Props
│   │   │   │   └── schema.ts    # Schema相关Props
│   │   │   ├── common/          # 通用类型
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── ui-pc/                   # PC端UI组件
│   │   ├── src/
│   │   │   ├── Input/           # 基础Input组件
│   │   │   │   ├── Input.tsx
│   │   │   │   └── index.ts
│   │   │   ├── FormInput/       # 表单Input组件
│   │   │   │   ├── FormInput.tsx
│   │   │   │   └── index.ts
│   │   │   ├── Checkbox/
│   │   │   ├── FormCheckbox/
│   │   │   ├── Radio/
│   │   │   ├── FormRadio/
│   │   │   ├── Select/
│   │   │   ├── FormSelect/
│   │   │   ├── DatePicker/
│   │   │   ├── FormDatePicker/
│   │   │   ├── Form/            # Form容器组件（Schema渲染）
│   │   │   │   ├── Form.tsx
│   │   │   │   ├── useFormStore.ts
│   │   │   │   └── index.ts
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   └── ui-mobile/               # 移动端UI组件
│       ├── src/
│       ├── package.json
│       └── tsconfig.json
│
└── packages/                    # 工具库
    ├── utils/                   # 工具函数
    │   ├── src/
    │   │   ├── format/
    │   │   ├── validate/
    │   │   └── index.ts
    │   └── package.json
    │
    ├── api/                     # HTTP请求库
    │   ├── src/
    │   │   ├── request.ts       # 基于axios/fetch封装
    │   │   ├── interceptors.ts
    │   │   └── index.ts
    │   └── package.json
    │
    └── form-core/               # 表单核心逻辑
        ├── src/
        │   ├── SchemaForm.tsx   # Schema表单渲染器
        │   ├── fieldRegistry.ts # 字段类型注册器
        │   ├── hooks/
        │   │   ├── useSchemaForm.ts
        │   │   ├── useFieldCondition.ts
        │   │   └── useFormValues.ts
        │   └── index.ts
        └── package.json
```

### 1.2 依赖关系设计

```
app-pc ─┬─→ salary-pc ─┬─→ ui-pc ──→ ui-types
        │             │           └─→ antd
        │             └─→ packages
        ├─→ user-pc ─┬─→ ui-pc ──→ ui-types
        │            │           └─→ antd
        │            └─→ packages
        └─→ packages

app-mobile ─┬─→ salary-mobile ─┬─→ ui-mobile ──→ ui-types
            │                  │              └─→ antd-mobile
            │                  └─→ packages
            ├─→ user-mobile ─┬─→ ui-mobile ──→ ui-types
            │                 │              └─→ antd-mobile
            │                 └─→ packages
            └─→ packages
```

**说明：**
- 每个业务模块（salary-pc, user-pc等）都是独立的包，可独立开发、测试、发布
- 业务模块可选择性依赖，按需安装到app中

---

## 二、表单Schema规范设计

### 2.1 组件封装三层架构

```
┌─────────────────────────────────────────────────────────────┐
│                        Form 组件                              │
│  - 接收 schema 配置                                           │
│  - 提供 FormRef 控制能力                                      │
│  - 管理表单状态                                              │
└──────────────────────┬──────────────────────────────────────┘
                       │ 渲染
┌─────────────────────────────────────────────────────────────┐
│                    FormXxx 组件层                            │
│  - FormInput, FormSelect, FormCheckbox...                    │
│  - 包装 Form.Item                                           │
│  - 处理 name, label, rules 等字段属性                         │
└──────────────────────┬──────────────────────────────────────┘
                       │ 使用
┌─────────────────────────────────────────────────────────────┐
│                      Xxx 组件层                               │
│  - Input, Select, Checkbox...                                │
│  - 纯 UI 组件，继承 antd 组件                                  │
│  - 可独立使用                                                │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 类型定义分层 (ui-types/src/form/)

#### 2.2.1 base.ts - 基础组件Props

```typescript
// 基础组件Props，直接继承antd组件属性
import { InputProps as AntInputProps } from 'antd';
import { SelectProps as AntSelectProps } from 'antd';
import { CheckboxProps as AntCheckboxProps } from 'antd';
import { RadioProps as AntRadioProps } from 'antd';
import { DatePickerProps as AntDatePickerProps } from 'antd';

// 导出基础类型，方便组件直接使用
export type InputProps = AntInputProps;
export type TextAreaProps = AntInputProps;
export type SelectProps = AntSelectProps;
export type CheckboxProps = AntCheckboxProps;
export type RadioProps = AntRadioProps;
export type DatePickerProps = AntDatePickerProps;
```

#### 2.2.2 field.ts - Form字段组件Props

```typescript
import { Rule } from 'antd/es/form';

// Form字段通用属性
export interface FormFieldProps {
  /** 字段名，支持嵌套 */
  name: string | string[];
  /** 标签文本 */
  label?: string;
  /** 是否必填 */
  required?: boolean;
  /** 验证规则 */
  rules?: Rule[];
  /** 是否隐藏 */
  hidden?: boolean;
  /** 是否禁用 */
  disabled?: boolean;
  /** 栅格占位（PC端） */
  span?: number;
  /** 依赖字段（用于联动） */
  dependencies?: string[];
  /** 动态显示条件 */
  condition?: (values: any) => boolean;
  /** 额外的Form.Item属性 */
  formItemProps?: any;
}

// 各Form字段组件Props
export interface FormInputProps extends FormFieldProps {
  /** Input组件属性 */
  inputProps?: React.ComponentProps<typeof Input>;
}

export interface FormSelectProps extends FormFieldProps {
  /** Select组件属性 */
  selectProps?: React.ComponentProps<typeof Select>;
}

export interface FormCheckboxProps extends FormFieldProps {
  /** Checkbox组件属性 */
  checkboxProps?: React.ComponentProps<typeof Checkbox>;
}

export interface FormRadioProps extends FormFieldProps {
  /** Radio组件属性 */
  radioProps?: React.ComponentProps<typeof Radio>;
}

export interface FormDatePickerProps extends FormFieldProps {
  /** DatePicker组件属性 */
  datePickerProps?: React.ComponentProps<typeof DatePicker>;
}
```

#### 2.2.3 schema.ts - Schema相关Props

```typescript
import { FormProps } from 'antd';

// 支持的字段类型
export type FieldType =
  | 'input'
  | 'textarea'
  | 'password'
  | 'select'
  | 'multiSelect'
  | 'datePicker'
  | 'dateRangePicker'
  | 'timePicker'
  | 'radio'
  | 'checkbox'
  | 'switch'
  | 'upload'
  | 'cascader'
  | 'treeSelect'
  | 'number'
  | 'custom';

// Schema字段定义
export interface SchemaField {
  /** 字段类型 */
  type: FieldType;
  /** 字段名 */
  name: string | string[];
  /** 标签 */
  label?: string;
  /** 是否必填 */
  required?: boolean;
  /** 验证规则 */
  rules?: any[];
  /** 是否隐藏 */
  hidden?: boolean;
  /** 是否禁用 */
  disabled?: boolean;
  /** 占位符 */
  placeholder?: string;
  /** 依赖字段 */
  dependencies?: string[];
  /** 动态显示条件 */
  condition?: (values: any) => boolean;
  /** 栅格占位 */
  span?: number;
  /** 组件属性 */
  props?: any;
  /** 自定义渲染（type=custom时使用） */
  render?: (field: any) => React.ReactNode;
}

// Schema表单配置
export interface FormSchema {
  /** 字段列表 */
  fields: SchemaField[];
  /** Form组件属性 */
  formProps?: Omit<FormProps, 'form'>;
  /** 操作按钮配置 */
  actions?: {
    submitText?: string;
    resetText?: string;
    showSubmit?: boolean;
    showReset?: boolean;
    onSubmit?: (values: any) => void | Promise<void>;
    onReset?: () => void;
    submitButtonProps?: any;
    resetButtonProps?: any;
  };
}

// FormRef 接口（参考 antd Form.Instance）
export interface FormRef {
  /** 获取字段值 */
  getFieldsValue: () => any;
  /** 获取单个字段值 */
  getFieldValue: (name: string | string[]) => any;
  /** 设置字段值 */
  setFieldsValue: (values: any) => void;
  /** 重置字段 */
  resetFields: (fields?: string[] | string[][]) => void;
  /** 验证字段 */
  validateFields: (fields?: string[] | string[][]) => Promise<any>;
  /** 验证单个字段 */
  validateField: (name: string | string[]) => Promise<any>;
  /** 清除验证状态 */
  clearValidate: (fields?: string[] | string[][]) => void;
  /** 滚动到字段 */
  scrollToField: (name: string | string[], options?: any) => void;
}
```

### 2.3 组件实现示例

#### 2.3.1 基础组件层 (ui-pc/src/Input/Input.tsx)

```typescript
import { Input as AntInput } from 'antd';
import type { InputProps as AntInputProps } from 'antd';

export interface InputProps extends AntInputProps {
  // 可以添加自定义属性
}

export const Input = React.forwardRef<any, InputProps>((props, ref) => {
  return <AntInput ref={ref} {...props} />;
});

Input.displayName = 'Input';
```

#### 2.3.2 Form字段组件层 (ui-pc/src/FormInput/FormInput.tsx)

```typescript
import { Form } from 'antd';
import { Input } from '@ui-pc/Input';
import type { FormInputProps } from '@ui-types/form';

export const FormInput: React.FC<FormInputProps> = ({
  name,
  label,
  required,
  rules,
  hidden,
  inputProps,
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
      {...formItemProps}
      {...rest}
    >
      <Input {...inputProps} />
    </Form.Item>
  );
};
```

#### 2.3.3 Form容器组件层 (ui-pc/src/Form/Form.tsx)

```typescript
import { Form as AntForm } from 'antd';
import { FormInput } from '../FormInput';
import { FormSelect } from '../FormSelect';
import { FormCheckbox } from '../FormCheckbox';
// ...其他FormXxx组件
import type { FormSchema, FormRef } from '@ui-types/form';
import { useFormStore } from './useFormStore';

// 字段类型映射
const FIELD_COMPONENTS = {
  input: FormInput,
  textarea: FormInput, // 可使用 inputProps.type = 'textarea'
  password: FormInput, // 可使用 inputProps.type = 'password'
  select: FormSelect,
  checkbox: FormCheckbox,
  // ...其他类型
};

export interface FormProps {
  schema: FormSchema;
  formRef?: React.RefObject<FormRef>;
}

export const Form: React.FC<FormProps> = ({ schema, formRef }) => {
  const [form] = AntForm.useForm();
  const formStore = useFormStore(form);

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
    <AntForm
      form={form}
      {...schema.formProps}
    >
      {schema.fields.map((field, index) => {
        const FieldComponent = FIELD_COMPONENTS[field.type];
        if (!FieldComponent) return null;

        return (
          <FieldComponent
            key={`field-${index}`}
            {...field}
          />
        );
      })}

      {schema.actions && (
        <Form.Item>
          {schema.actions.showSubmit !== false && (
            <Button onClick={handleSubmit} {...schema.actions.submitButtonProps}>
              {schema.actions.submitText || '提交'}
            </Button>
          )}
          {schema.actions.showReset !== false && (
            <Button onClick={handleReset} {...schema.actions.resetButtonProps}>
              {schema.actions.resetText || '重置'}
            </Button>
          )}
        </Form.Item>
      )}
    </AntForm>
  );
};
```

---

## 三、UI组件库封装方案

### 3.1 ui-pc 组件导出结构

```typescript
// ui-pc/src/index.ts

// ========== 基础组件层 ==========
export { Input } from './Input';
export { Select } from './Select';
export { Checkbox } from './Checkbox';
export { Radio } from './Radio';
export { DatePicker } from './DatePicker';
export { Switch } from './Switch';
export { Upload } from './Upload';

// ========== Form字段组件层 ==========
export { FormInput } from './FormInput';
export { FormSelect } from './FormSelect';
export { FormCheckbox } from './FormCheckbox';
export { FormRadio } from './FormRadio';
export { FormDatePicker } from './FormDatePicker';
export { FormSwitch } from './FormSwitch';
export { FormUpload } from './FormUpload';

// ========== Form容器组件 ==========
export { Form } from './Form';

// ========== 类型导出 ==========
export type { FormProps } from './Form';
export type { FormInputProps } from './FormInput';
export type { FormSelectProps } from './FormSelect';
// ...其他类型
```

### 3.2 ui-types 类型导出结构

```typescript
// ui-types/src/index.ts

// 基础组件Props
export type { InputProps } from './form/base';
export type { SelectProps } from './form/base';
export type { CheckboxProps } from './form/base';
// ...

// Form字段组件Props
export type { FormFieldProps } from './form/field';
export type { FormInputProps } from './form/field';
export type { FormSelectProps } from './form/field';
// ...

// Schema相关
export type { FieldType, SchemaField, FormSchema, FormRef } from './form/schema';
```

### 3.3 使用示例

```typescript
// ========== 方式1: 使用Schema渲染 ==========
import { Form } from '@ui-pc';
import type { FormSchema, FormRef } from '@ui-types';

const schema: FormSchema = {
  fields: [
    {
      type: 'input',
      name: 'username',
      label: '用户名',
      required: true,
      props: { placeholder: '请输入用户名' }
    },
    {
      type: 'select',
      name: 'role',
      label: '角色',
      props: {
        options: [
          { label: '管理员', value: 'admin' },
          { label: '用户', value: 'user' }
        ]
      }
    }
  ],
  actions: {
    submitText: '提交',
    onSubmit: (values) => console.log(values)
  }
};

const App = () => {
  const formRef = React.useRef<FormRef>(null);

  return <Form schema={schema} formRef={formRef} />;
};

// ========== 方式2: 使用FormXxx组件 ==========
import { FormInput, FormSelect } from '@ui-pc';
import { Button } from '@ui-pc';
import { Form as AntForm } from 'antd';

const App = () => {
  const [form] = AntForm.useForm();

  return (
    <AntForm form={form}>
      <FormInput
        name="username"
        label="用户名"
        required
        inputProps={{ placeholder: '请输入用户名' }}
      />
      <FormSelect
        name="role"
        label="角色"
        selectProps={{
          options: [
            { label: '管理员', value: 'admin' },
            { label: '用户', value: 'user' }
          ]
        }}
      />
    </AntForm>
  );
};

// ========== 方式3: 混合使用 ==========
import { Form, FormInput } from '@ui-pc';
import { CustomField } from './CustomField';

const schema: FormSchema = {
  fields: [
    {
      type: 'input',
      name: 'username',
      label: '用户名'
    },
    {
      type: 'custom',
      name: 'custom',
      label: '自定义字段',
      render: (field) => <CustomField {...field} />
    }
  ]
};
```

---

## 四、构建与配置方案

### 4.1 pnpm-workspace.yaml

```yaml
packages:
  - 'apps/*'
  - 'bs-components/*'
  - 'ui-components/*'
  - 'packages/*'
```

### 4.2 根package.json

```json
{
  "name": "coding-web-monorepo",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev:pc": "pnpm --filter app-pc dev",
    "dev:mobile": "pnpm --filter app-mobile dev",
    "build:pc": "pnpm --filter app-pc build",
    "build:mobile": "pnpm --filter app-mobile build",
    "build:all": "pnpm -r --filter './apps/**' build",
    "build:ui": "pnpm -r --filter './ui-components/**' build",
    "lint": "eslint . --ext .ts,.tsx",
    "format": "prettier --write \"**/*.{ts,tsx,json,md}\"",
    "type-check": "tsc --noEmit"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "typescript": "^5.6.0",
    "prettier": "^3.4.0",
    "eslint": "^9.15.0",
    "@typescript-eslint/eslint-plugin": "^8.15.0",
    "@typescript-eslint/parser": "^8.15.0"
  }
}
```

### 4.3 Rsbuild配置示例 (app-pc/rsbuild.config.ts)

```typescript
import { defineConfig } from '@rslib/core';
import { pluginReact } from '@rslib/plugin-react';

export default defineConfig({
  source: {
    entry: {
      index: './src/index.tsx',
    },
  },
  lib: [
    {
      bundle: false,
      dts: true,
      format: 'esm',
      output: {
        distPath: {
          root: './dist',
        },
      },
    },
  ],
  plugins: [pluginReact()],
  server: {
    port: 3000,
  },
});
```

---

## 五、核心依赖版本规划

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "antd": "^5.22.0",
    "antd-mobile": "^5.38.0",
    "@rslib/core": "^0.3.0",
    "@rsbuild/core": "^1.1.0",
    "dayjs": "^1.11.10",
    "axios": "^1.7.0"
  },
  "devDependencies": {
    "typescript": "^5.6.0",
    "pnpm": "^9.15.0",
    "@types/node": "^22.10.0"
  }
}
```

---

## 六、开发工作流程

### 6.1 新建业务模块流程

```
1. 在 bs-components/ 下创建新模块包，如 salary-pc/
2. 初始化 package.json，配置依赖：
   {
     "name": "@bs/salary-pc",
     "dependencies": {
       "@ui-pc": "workspace:*",
       "@ui-types": "workspace:*",
       "@packages/utils": "workspace:*"
     }
   }
3. 在 src/ 下开发业务组件，从 ui-pc 导入所需组件
4. 在 src/index.ts 导出业务组件
5. 在 app-pc 的 package.json 中添加依赖：
   {
     "dependencies": {
       "@bs/salary-pc": "workspace:*"
     }
   }
6. 在 app-pc 中使用
```

### 6.2 新增表单字段类型流程

```
1. 在 ui-types/src/form/base.ts 添加基础组件Props类型
2. 在 ui-types/src/form/field.ts 添加 FormXxxProps类型
3. 在 ui-types/src/form/schema.ts 的 FieldType 中添加新类型
4. 在 ui-pc/src/ 下创建基础组件（如 Input.tsx）
5. 在 ui-pc/src/ 下创建 Form字段组件（如 FormInput.tsx）
6. 在 ui-pc/src/Form/Form.tsx 的 FIELD_COMPONENTS 中注册
7. 在 ui-pc/src/index.ts 导出新组件
```

### 6.3 组件开发依赖关系

```
开发顺序：
1. 先开发 ui-types（类型定义）
2. 再开发 ui-pc/ui-mobile（UI组件实现）
3. 然后开发 packages（工具库）
4. 最后开发 bs-components/*（业务组件）
5. 最终开发 apps/*（应用）

内部组件开发顺序：
1. 基础组件（Input, Select...）
2. Form字段组件（FormInput, FormSelect...）
3. Form容器组件
```

---

## 七、待确认的设计决策

| 序号 | 决策项 | 选项 | 说明 |
|------|--------|------|------|
| 1 | 路由方案 | React Router v6 / TanStack Router | 建议：React Router v6 |
| 2 | 状态管理 | Zustand / Redux Toolkit / Jotai | 建议：Zustand（轻量） |
| 3 | HTTP库 | Axios / Fetch API | 建议：Axios（功能完整） |
| 4 | 表单验证 | SchemaForm内置 / Yup / Zod | 建议：SchemaForm内置 + 可选Zod |
| 5 | 样式方案 | CSS-in-JS / CSS Modules | 建议：CSS Modules |
| 6 | 移动端适配 | 响应式 / 独立构建 | 建议：独立构建（更清晰） |

---

## 八、核心设计原则

1. **分层清晰** - apps → bs-components → ui-components → packages，依赖方向单向
2. **类型共享** - PC/移动端共享 ui-types 类型定义，确保表单Schema统一
3. **按需加载** - UI组件支持按需引入，减少打包体积
4. **可扩展性** - 通过注册机制支持自定义字段类型
5. **两端独立** - PC/移动端独立构建，各自优化
6. **组件三层封装** - 基础组件 → Form字段组件 → Form容器组件，职责分离
7. **业务模块独立** - 每个业务模块（salary-pc, user-pc等）都是独立包，可独立开发测试

---

## 九、包命名规范

| 包类型 | 命名规范 | 示例 |
|--------|----------|------|
| 应用 | `app-{platform}` | `app-pc`, `app-mobile` |
| 业务模块 | `{module}-{platform}` | `salary-pc`, `user-mobile` |
| UI组件库 | `ui-{platform}` | `ui-pc`, `ui-mobile` |
| 类型定义 | `ui-types` | `ui-types` |
| 工具库 | `{name}` | `utils`, `api`, `form-core` |
