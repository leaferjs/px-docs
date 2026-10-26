<script setup>
import Case from '/component/Case.vue'
</script>

# PxGrow Trial

PxGrow Trial —— 30 天体验 PxGrow 全量专业图形能力，探索 AI 时代的无限画布与图形应用开发。

## 📆 更新日志

当前为 v1.0.0，[查看更新日志](./update.md)。

## 📦 安装插件（本地安装）

本插件不发布于公开 NPM 仓库，通过本地 `.tgz` 文件安装使用，需 [获取插件](https://www.pxgrow.com/plugin/view/?id=10028) 授权后才能使用。

### 第一步：获取插件包

申请试用后，你将获得一个名为 `pxgrow-trial-1.0.0.tgz` 的安装包。

将该文件放置在你的项目根目录下的 `pxgrow` 文件夹中统一管理，安装后请勿删除。

### 第二步：本地安装命令

根据你使用的包管理器，选择以下方式之一：

::: code-group

```sh [npm]
npm install ./pxgrow/pxgrow-trial-1.0.0.tgz
```

```sh [pnpm]
pnpm add ./pxgrow/pxgrow-trial-1.0.0.tgz
```

```sh [yarn]
yarn add ./pxgrow/pxgrow-trial-1.0.0.tgz
```

```sh [bun]
bun add ./pxgrow/pxgrow-trial-1.0.0.tgz
```

:::

将在 package.json 中自动增加本地依赖:

`"@pxgrow/trial": "file:pxgrow/pxgrow-trial-1.0.0.tgz"`

---

或通过 script 标签引入，使用全局变量 PxGrow 访问所有插件内部功能。

需解压 `pxgrow-trial-1.0.0.tgz` 文件，复制 `package/dist/trial.js` 使用。

::: code-group

```html [web]
<script src="/lib/pxgrow/trial.js"></script>
<script>
  const { FlowEditTool } = PxGrow
</script>
```

:::

## 映射包名

PxGrow Trial 已将所有子包合并为一个全量包 `@pxgrow/trial`。通过配置模块别名，可以保留原有的子包 `import` 路径，无需修改业务代码。

### Vite

在 `vite.config.ts` 中添加：

```ts
import { defineConfig } from 'vite'

const packages = [
  'license',
  'clipper',
  'tiler',
  'path-editor',
  'gradient-editor',
  'shape-editor',
  'points-editor',
  'linker-editor',
  'mask-editor',
  'motion-editor',
  'path-node',
  'ruler',
  'flow-editor',
  'viewport-lighter',
  'image-lighter',
  'vector-lighter',
  'regions-lighter',
]

export default defineConfig({
  resolve: {
    alias: packages.map((name) => ({
      find: `@pxgrow/${name}`,
      replacement: '@pxgrow/trial',
    })),
  },
})
```

### Rollup

使用已安装的 `@rollup/plugin-alias`：

```ts
import alias from '@rollup/plugin-alias'
import { nodeResolve } from '@rollup/plugin-node-resolve'

const packages = [
  'license',
  'clipper',
  'tiler',
  'path-editor',
  'gradient-editor',
  'shape-editor',
  'points-editor',
  'linker-editor',
  'mask-editor',
  'motion-editor',
  'path-node',
  'ruler',
  'flow-editor',
  'viewport-lighter',
  'image-lighter',
  'vector-lighter',
  'regions-lighter',
]

export default {
  plugins: [
    alias({
      entries: packages.map((name) => ({
        find: `@pxgrow/${name}`,
        replacement: '@pxgrow/trial',
      })),
    }),
    nodeResolve(),
  ],
}
```

### Webpack / Rspack

在配置文件中添加 `resolve.alias`：

```js
const packages = [
  'license',
  'clipper',
  'tiler',
  'path-editor',
  'gradient-editor',
  'shape-editor',
  'points-editor',
  'linker-editor',
  'mask-editor',
  'motion-editor',
  'path-node',
  'ruler',
  'flow-editor',
  'viewport-lighter',
  'image-lighter',
  'vector-lighter',
  'regions-lighter',
]

module.exports = {
  resolve: {
    alias: Object.fromEntries(
      packages.map((name) => [`@pxgrow/${name}$`, '@pxgrow/trial']),
    ),
  },
}
```

### Rolldown / esbuild / 其他编译工具

请使用对应工具提供的模块别名配置，将上述所有 `@pxgrow/*` 子包映射到 `@pxgrow/trial`。具体配置格式以所用工具的官方文档为准。

### TypeScript 类型提示

如果编辑器提示找不到模块或类型，在 `tsconfig.json` 的 `compilerOptions` 中添加 `paths`。以下配置适用于 TypeScript 5.x 等支持 `paths` 的版本：

```json
{
  "compilerOptions": {
    "paths": {
      "@pxgrow/license": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/clipper": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/tiler": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/path-editor": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/gradient-editor": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/shape-editor": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/points-editor": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/linker-editor": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/mask-editor": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/motion-editor": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/path-node": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/ruler": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/flow-editor": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/viewport-lighter": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/image-lighter": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/vector-lighter": ["./node_modules/@pxgrow/trial"],
      "@pxgrow/regions-lighter": ["./node_modules/@pxgrow/trial"]
    }
  }
}
```

如果 `tsconfig.json` 已有 `compilerOptions`，只需合并 `paths` 配置，不要覆盖原有选项。若项目使用 pnpm、Yarn PnP 或 Monorepo，请按实际包路径调整映射目标。

**注意事项：**

- 编译工具别名和 TypeScript `paths` 需要分别配置。
- `@pxgrow/trial` 必须导出各子包原有的 API，并提供相应的类型声明。
- 上述 TypeScript 配置假设包入口可被正确解析；如果类型声明位于独立的 `.d.ts` 文件，请将映射目标指向对应声明文件。
- Rollup、Vite 等工具的别名只改变模块解析路径，不会自动转换 API 或区分原子包的导出。
