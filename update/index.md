# PxGrow 更新日志

## 2026 / 12 / 08

> **v1.2.8**

### [Flow Editor 插件](/plugin/official/flow-editor/index.md)

> v1.0.0

#### 🌱 新增

\- 🌸 支持显示 gap 属性控制点，[可配置样式或隐藏](../plugin/official/flow-editor/index.md#设置-gap-控制点样式)

## 2026 / 11 / 10

> **v1.2.7**

### [Path Node 插件](/plugin/official/path-node/index.md)

> v1.0.3

#### 🌱 新增

\-🌸 支持编辑正交折线类型的连线元素节点

\-🌸 支持编辑直线类型的连线元素

#### 🌷 感谢反馈

@Link

## 2026 / 10 / 26

> **v1.2.6**

### [Flow Editor 插件](/plugin/official/flow-editor/index.md)

> v1.0.0-beta.6

#### 🌱 新增

\- 🌸 增加 groupOpening 配置，双击打开组元素内部时，移动子元素可不显示插入光标

#### 🪲 修复

\- 🌸 修复根 Flow 节点也能被切分的问题

#### 🌷 感谢反馈

@闰土

## 2026 / 10 / 08

> **v1.2.5**

### [Path Node 插件](/plugin/official/path-node/index.md)

> v1.0.2

#### 🪲 修复

\- 🌸 节点添加点在鼠标移动后，状态不能马上回到正常状态的问题

#### 🌷 感谢反馈

@闰土

### [Points Editor 插件](/plugin/official/points-editor/index.md)

### [Shape Editor 插件](/plugin/official/shape-editor/index.md)

### [Motion Editor 插件](/plugin/official/motion-editor/index.md)

> v1.0.1

#### 🌿 优化

\- 🌸 元素锁定后不加载编辑工具

#### 🌷 感谢反馈

@闰土

## 2026 / 09 / 28

### [Flow Editor 插件](/plugin/official/flow-editor/index.md)

> v1.0.0-beta.2

#### 🌱 新增

\- 🌸 完善优化 syncResize 逻辑

\- 🌸 元素增加 syncResize 配置，可阻止同步 resize

### [Image Lighter 插件](/plugin/official/image-lighter/index.md)

> v1.1.6

#### 🌱 新增

\- 🌸 LOD 图片可设置支持的层级范围，方便使用云存储的私有图片

#### 🌷 感谢反馈

@小志

### [Video 插件](/plugin/official/video/index.md)

> v1.0.0-beta.3

#### 🪲 修复

\- 暂停时设置 currentTime 没渲染的问题

\- 暂停后直接执行 forceUpdate() 没有暂停播放的问题

#### 🌷 感谢反馈

@张老爷

## 2026 / 09 / 17

> **v1.2.3**

### [Flow Editor 插件](/plugin/official/flow-editor/index.md)

> v1.0.0-alpha

依赖于 LeaferJS [ v2.2.11](https://www.leaferjs.com/ui/update/#_2026-09-17)

#### 🌱 上线首个内侧版本

## 2026 / 08 / 04

> **v1.2.2**

### [Path Node 插件](/plugin/official/path-node/index.md)

> v1.0.1

#### 🌱 新增

\- 🌸 增加 addPointTrigger 配置，可配置 'press' 或 'drag' 方式添加点

#### 🌷 感谢反馈

@闰土

### [Path Editor 插件](/plugin/official/path-editor/index.md)

> v1.1.4

#### 🌿 优化

\- 🌸 还原拆分 [Path Node 插件](/plugin/official/path-node/index.md) 后意外变化的逻辑：多选拖动功能、添加点的方式

#### 🌷 感谢反馈

@闰土

## 2026 / 08 / 03

> **v1.2.1**

### [Linker 插件](/plugin/official/linker/index.md)

> v1.0.2

#### 🌱 新增

\-🌸 增加 [points](/plugin/official/linker/index.md#points-number-ipointdata) 属性，可添加途径点坐标

\-🌸 增加 [curve](/plugin/official/linker/index.md#curve-ipointscurvedata) 属性，可控制曲线的曲率，或自定义平滑方式

### [Motion Text 插件](/plugin/official/motion-text/index.md)

> v1.0.0-beta.2

依赖于 LeaferJS [ v2.2.9](https://www.leaferjs.com/ui/update/#_2026-08-03)

#### 🌱 新增

\-🌸 支持 [motionAround](https://www.leaferjs.com/ui/reference/UI/motion.html#motionaround-ialign-iunitpointdata) 属性

### [Path Editor 插件](/plugin/official/path-editor/index.md)

> v1.1.3

依赖于 LeaferJS [ v2.2.9](https://www.leaferjs.com/ui/update/#_2026-08-03)

#### 🌱 新增

\-🌸 支持配置 showAddPoints 为 'all' 显示所有中间的添加点

\-🌸 支持配置 addPoint 对象为添加点样式

#### 🌿 优化

\-🌸 拆分出 [Path Node 插件](/plugin/official/path-node/index.md), 让 [Linker Editor 插件](/plugin/official/linker-editor/index.md)、[Points Editor 插件](/plugin/official/points-editor/index.md)可以共用节点代码

\-🌸 简化配置逻辑代码，共用主版本编辑工具的属性、方法，减少代码量

### [Path Node 插件](/plugin/official/path-node/index.md)

> v1.0.0

依赖于 LeaferJS [ v2.2.9](https://www.leaferjs.com/ui/update/#_2026-08-03)

#### 🌱 上线首个正式版本

从 [Path Editor 插件](/plugin/official/path-editor/index.md) 中拆分出来的成熟代码

### [Linker Editor 插件](/plugin/official/linker-editor/index.md)

> v1.0.0

依赖于 LeaferJS [ v2.2.9](https://www.leaferjs.com/ui/update/#_2026-08-03)

#### 🌱 新增

\-🌸 支持拖拽添加途径节点

\-🌸 支持双击途径点添加文本

#### 🌿 优化

\-🌸 简化配置逻辑代码，共用主版本编辑工具的属性、方法，减少代码量

### [Points Editor 插件](/plugin/official/points-editor/index.md)

> v1.0.0

依赖于 LeaferJS [ v2.2.9](https://www.leaferjs.com/ui/update/#_2026-08-03)

#### 🌱 新增

\-🌸 支持配置 showAddPoints 为 'all' 显示所有中间的添加点

\-🌸 支持配置 addPoint 对象为添加点样式

#### 🌿 优化

\-🌸 简化配置逻辑代码，共用主版本编辑工具的属性、方法，减少代码量

### [Motion Editor 插件](/plugin/official/motion-editor/index.md)

> v1.0.0

依赖于 LeaferJS [ v2.2.9](https://www.leaferjs.com/ui/update/#_2026-08-03)

#### 🌱 新增

\-🌸 支持获取离某个坐标最近的运动点motion，可用于给路径添加运动文本、元素

\-🌸 支持单独选中并拖拽运动文本、元素

#### 🌿 优化

\-🌸 简化配置逻辑代码，共用主版本编辑工具的属性、方法，减少代码量

### [Mask Editor 插件](/plugin/official/mask-editor/index.md)

> v1.0.0

依赖于 LeaferJS [ v2.2.9](https://www.leaferjs.com/ui/update/#_2026-08-03)

#### 🌱 新增

\-🌸 经用户生产环境使用，验证无明显问题，发布正式版本

#### 🌿 优化

\-🌸 简化配置逻辑代码，共用主版本编辑工具的属性、方法，减少代码量

### [Shape Editor 插件](/plugin/official/shape-editor/index.md)

> v1.0.0

依赖于 LeaferJS [ v2.2.9](https://www.leaferjs.com/ui/update/#_2026-08-03)

#### 🌱 新增

\-🌸 经用户生产环境使用，验证无明显问题，发布正式版本

#### 🌿 优化

\-🌸 简化配置逻辑代码，共用主版本编辑工具的属性、方法，减少代码量

### [Ruler 插件](/plugin/official/ruler/index.md)

> v1.0.0

#### 🌱 新增

\-🌸 经用户生产环境使用，验证无明显问题，发布正式版本

### [Clipper 插件](/plugin/official/clipper/index.md)

> v1.1.1

依赖于 LeaferJS [ v2.2.9](https://www.leaferjs.com/ui/update/#_2026-08-03)

#### 🌿 优化

\-🌸 简化配置逻辑代码，共用主版本编辑工具的属性、方法，减少代码量

### [Tiler 插件](/plugin/official/tiler/index.md)

> v1.0.2

依赖于 LeaferJS [ v2.2.9](https://www.leaferjs.com/ui/update/#_2026-08-03)

#### 🌿 优化

\-🌸 简化配置逻辑代码，共用主版本编辑工具的属性、方法，减少代码量

### [Gradient Editor 插件](/plugin/official/gradient-editor/index.md)

> v1.0.2

依赖于 LeaferJS [ v2.2.9](https://www.leaferjs.com/ui/update/#_2026-08-03)

#### 🌿 优化

\-🌸 简化配置逻辑代码，共用主版本编辑工具的属性、方法，减少代码量

## 2026 / 07 / 24

> **v1.2.0**

### [Ruler 插件](/plugin/official/ruler/index.md)

> v1.0.0-beta.2

#### 🌱 新增

\- 🌸 增加参考线功能

\- 🌸 支持自定义标尺单位，提供常见单位类型及单位转换方法

#### 🌷 感谢反馈

@Link

### [Film 插件](/plugin/official/film/index.md)

> v1.0.1

依赖于 LeaferJS [ v2.2.5](https://www.leaferjs.com/ui/update/#_2026-07-24)

#### 🌱 新增

\- 🌸 支持在其他基础元素中通过fill对象播放动图

#### 🌷 感谢反馈

@张老爷

### [Video 插件](/plugin/official/video/index.md)

> v1.0.0-beta.2

依赖于 LeaferJS [ v2.2.5](https://www.leaferjs.com/ui/update/#_2026-07-24)

#### 🌱 新增

\- 🌸 支持在其他基础元素中通过fill对象播放视频

### [Path Editor 插件](/plugin/official/path-editor/index.md)

> v1.1.2

#### 🌿 优化

\- 🌸 过滤重复的 M、L 坐标节点，避免椭圆元素首尾连接处会分成两个重复节点的问题

## 2026 / 07 / 17

> **v1.1.9**

### [Ruler 插件](/plugin/official/ruler/index.md)

> v1.0.0-beta

#### 🌱 上线首个测试版本

### [Video 插件](/plugin/official/video/index.md)

> v1.0.0-beta

#### 🌱 上线首个测试版本

## 2026 / 07 / 14

> **v1.1.8**

### [Linker 插件](/plugin/official/linker/index.md)

> v1.0.1

#### 🪲 修复

\- 🌸 连线元素被多层包裹后，拖动自动连线方向的元素，会导致连线偶发不渲染的问题

#### 🌷 感谢反馈

@black

### [Linker Editor 插件](/plugin/official/linker-editor/index.md)

> v1.0.0-beta

#### 🌱 上线首个测试版本

### [Mask Editor 插件](/plugin/official/mask-editor/index.md)

> v1.0.0-beta

#### 🌱 上线首个测试版本

### [Motion Editor 插件](/plugin/official/motion-editor/index.md)

> v1.0.0-beta

#### 🌱 上线首个测试版本

## 2026 / 07 / 10

> **v1.1.7**

### [Motion Text 插件](/plugin/official/motion-text/index.md)

> v1.0.0-beta

#### 🌱 上线首个测试版本

## 2026 / 07 / 07

> **v1.1.6**

### [Points Editor 插件](/plugin/official/points-editor/index.md)

> v1.0.0-beta

#### 🌱 上线首个测试版本

## 2026 / 06 / 30

> **v1.1.5**

### [Shape Editor 插件](/plugin/official/shape-editor/index.md)

> 1.0.0-beta

依赖于 LeaferJS [ v2.1.9](https://www.leaferjs.com/ui/update/#_2026-06-30)

#### 🌱 新增

\- 🌸 新增 Rect 元素编辑工具，可编辑圆角大小

#### 🪲 修复

\- 🌸 Ellipse 编辑工具控制点支持设置 locked 属性，控制是否允许拖动

#### 🌷 感谢反馈

@闰土

### [Path Editor 插件](/plugin/official/path-editor/index.md)

> v1.1.1

###### 🌱 新增

\- 🌸 首尾节点创建时拉出手柄不进行对称控制

#### 🌷 感谢反馈

@小志

## 2026 / 06 / 23

> **v1.1.4**

### [Clipper 插件](/plugin/official/clipper/index.md)

> v1.1.0

#### 🪲 修复

\- 🌸 限制拖拽范围时，移动裁剪框出区域回弹后，裁剪内容未更新的问题

#### 🌷 感谢反馈

@风

## 2026 / 06 / 16

> **v1.1.3**

### [Gradient Editor 插件](/plugin/official/gradient-editor/index.md)

> v1.0.1

#### 🪲 修复

\- 🌸 特殊路径元素下渐变编辑器位置会偏移的问题

#### 🌷 感谢反馈

@小志

### [Image Lighter 插件](/plugin/official/image-lighter/index.md)

> v1.1.3

###### 🪲 修复

\- 🌸 优化缩放比较小时，纹理可能会模糊的问题

### [Shape Editor 插件](/plugin/official/shape-editor/index.md)

> v1.0.0-alpha

#### 🌱 上线首个内测版本

## 2026 / 06 / 12

> **v1.1.2**

<!-- ### [Stroke Brush 插件](/plugin/official/stroke-brush/index.md)

> v1.0.0

#### 🌱 上线首个正式版本 -->

### [Image Lighter 插件](/plugin/official/image-lighter/index.md)

> v1.1.2

#### 🌱 新增

\- 🌸 支持 brush 纹理透明度扩展

## 2026 / 06 / 02

> **v1.1.1**

### [Image Lighter 插件](/plugin/official/image-lighter/index.md)

> v1.1.1

#### 🌱 新增

\- 🌸 支持 brush 高性能纹理扩展

#### 🌷 感谢反馈

@闰土

### [Image Filter 插件](/plugin/official/image-filter/index.md)

> v1.0.0 发布正式版

### [Linker 插件](/plugin/official/linker/index.md)

> v1.0.0 发布正式版

### [Transition 插件](/plugin/official/transition/index.md)

> v1.0.0 发布正式版

### [Stroke Sides 插件](/plugin/official/stroke-sides/index.md)

> v1.0.0 发布正式版

## 2026 / 05 / 26

> **v1.1.0**

### [Image Lighter 插件](/plugin/official/image-lighter/index.md)

> v1.1.0

#### 🌱 新增

\- 🌸 支持 brush 纹理扩展

#### 🌷 感谢反馈

@闰土

## 2026 / 04 / 20

> **v1.0.9**

### [Stroke Sides 插件](/plugin/official/stroke-sides/index.md)

> v1.0.0-beta

依赖于 LeaferJS [ v2.1.0](https://www.leaferjs.com/ui/update/#_2026-04-20)

#### 🌱 上线首个版本

#### 🌷 [申请开发插件](https://www.pxgrow.com/docs/plugin/apply.html)

@小志

### [Path Editor 插件](/plugin/official/path-editor/index.md)

> v1.0.9

###### 🪲 修复

\- 🌸 dataType采用node时，创建节点后控制台会报错的问题

\- 🌸 创建节点过程中，删除节点后再创建节点可能会不符合预期的问题

#### 🌷 感谢反馈

@闰土 @小志

## 2026 / 04 / 03

### [Path Editor 插件](/plugin/official/path-editor/index.md)

> v1.0.8

依赖于 LeaferJS [ v2.0.7](https://www.leaferjs.com/ui/update/#_2026-04-03)

#### 🌱 新增

\- 🌸 支持曲线与折线、折线与曲线之间的圆角。

\- 🌸 支持给节点单独[设置圆角](/plugin/official/path-editor/index.md#单独设置节点圆角)

#### 🌷 感谢反馈

@闰土

### [Image Lighter 插件](/plugin/official/image-lighter/index.md)

> v1.0.9

#### 🪲 修复

\- 🌸 优化透明SVG切片图的显示问题

#### 🌷 感谢反馈

@闰土

## 2026 / 03 / 30

### [Transition 插件](/plugin/official/transition/index.md)

> v1.0.0-beta

#### 🌱 上线首个版本

\- 🌸 轻松实现渐变颜色过渡动画

### [Linker 插件](/plugin/official/linker/index.md)

> v1.0.0-beta.4

#### 🌱 新增

\- 🌸 自动创建连接点支持 [多种模式](/plugin/official/linker/index.md#关键方法)，可控制只吸附4个方向、8个方向、任意点

\- 🌸 拖拽创建连线元素 [示例](/plugin/official/linker/index.md#拖拽创建连线元素)

\- 🌸 带流动动画的连线元素 [示例](/plugin/official/linker/index.md#带流动动画的连线元素)

#### 🪲 修复

\- 通过方法自动创建连接点，方向不准确的问题

#### 🌷 感谢反馈

@CML

## 更早的更新

2026年03月30日之前的更新分布在每个插件包内（插件包内有独立的更新日志）。
