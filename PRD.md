需要开发一个前端的框架，采用pnpm monorepo技术实现。系统包括移动端+电脑端，采用rsbuild构建，基于react18+ts+antd构建。

项目分为几个模块：

```
    apps                # 界面展示模块
        app-pc          # 电脑端系统界面
        app-mobile      # 手机端系统界面
    bs-components       # 业务组件库
        bs-pc           # 电脑端业务组件库
            salary      # PC薪酬模块业务组件
            user        # PC用户模块业务组件
            xxx         # PCxxx模块业务组件    
        bs-mobile       # 移动端业务组件库
            salary      # 移动端薪酬模块业务组件
            user        # 移动端用户模块业务组件
            xxx         # 移动端xxx模块业务组件    
    ui-components       # UI组件库，对antd组件进行二次封装
        ui-pc           # 电脑端组件库
        ui-mobile       # 移动端组件库
        ui-types        # UI组件库公共属性定义
    packages            # 其他的依赖库，为移动端和PC端提供支持的模块
        utils           # 常用工具类
        api             # http请求的工具库
        xxx             # 其他的工具库
```

针对ui-components组件库下的表单组件需要进行二次封装：
1. 实现表单字段格式数据的统一,在PC和移动端两端中
2. 支持scheme json格式的表单渲染

针对表单的渲染支持的类型格式如下：

```
 {
    type: 'input',
    props: {
        required: true,
        name: ['user', 'name'],
        label: '姓名',
        placeholder: '请输入姓名',
        rules:[
            {
                required: true,
                message: '姓名不能为空',
                validator: async (rule, value) => {
                    if (!value) {
                        return Promise.reject('姓名不能为空');
                    }
                    return Promise.resolve();
                }
            }
        ]
    }
}
```


开发的核心是packages和ui-components组件库，bs-components和apps将会根据需求来开发。而ui-components和packages则为上层业务框架提供组件能力支撑。

