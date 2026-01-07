-----
1. 在bs-components模块下的salary、user都是子模块而不是bs-pc下的代码文件夹。
2. form的封装过程，分为Input/Checkbox/Radio等基础组件->FormInput/FormCheckbox/FormRadio等表单组件->Form组件，form组件提供formAction的ref对象来实现对form的控制能力（参考antd的实现逻辑）。属性的定义上也是分为 基础组件的props form组件的props以及form组件的props，form组件提供对schame的渲染能力。
-----
所有package.json中的名称 name 
名称为@coding-web/root

各自模块的依赖采用@/的方式引入。对于内部的其他的模块以来则通过 @coding-web/ui-pc:workspackes:* 的方式依赖。而不是修改alis的方式