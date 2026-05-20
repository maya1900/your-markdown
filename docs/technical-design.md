# Markdown 笔记应用技术文档

## 技术栈

- React：应用视图和交互。
- TypeScript：类型约束，减少运行时错误。
- Vite：开发服务器和构建工具。
- Tailwind CSS：样式系统和响应式布局。
- react-markdown：Markdown 渲染。
- react-syntax-highlighter：代码块语法高亮。
- lucide-react：统一图标。
- LocalStorage：本地持久化。

## 数据模型

```ts
export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}
```

字段说明：
- `id`：笔记唯一标识。
- `title`：用户输入标题。
- `content`：Markdown 正文。
- `createdAt`：创建时间 ISO 字符串。
- `updatedAt`：更新时间 ISO 字符串。

## 存储设计

LocalStorage keys:
- `your-markdown.notes.v1`：笔记数组。
- `your-markdown.active-note-id.v1`：当前选中笔记 ID。

读取策略：
- 解析成功且结构合法时使用本地数据。
- 数据缺失或结构非法时使用默认示例笔记。
- 捕获 LocalStorage 异常，避免页面崩溃。

写入策略：
- 每次笔记列表或当前选中 ID 变化时同步写入。
- 更新笔记时只修改目标笔记并刷新 `updatedAt`。

## 组件划分

```text
src/
  App.tsx
  components/
    NoteList.tsx
    EditorPane.tsx
    PreviewPane.tsx
    EmptyState.tsx
  lib/
    notes.ts
    storage.ts
  main.tsx
  index.css
```

组件职责：
- `App`：应用状态、搜索、新建、更新、删除和布局编排。
- `TopBar`：应用标题栏、当前笔记状态和导出入口。
- `NoteList`：搜索框、笔记列表、列表删除按钮。
- `EditorPane`：标题输入和 Markdown textarea。
- `PreviewPane`：Markdown 渲染和代码高亮。
- `EmptyState`：无笔记或搜索无结果时的引导状态。
- `notes`：默认笔记、ID、日期格式、摘要工具。
- `storage`：LocalStorage 读写和结构校验。
- `export`：Markdown 文件导出和 PDF 打印导出。
- `previewThemes`：预览主题定义、主题 ID 类型和校验。

## UI 设计策略

遵循 impeccable product register：
- 产品 UI 服务于任务，不做营销页式装饰。
- 使用 restrained 色彩策略，植物绿作为少量强调色。
- 以纸张色、浅边框、细腻阴影和系统字体建立日系文具感。
- 避免大面积渐变、玻璃拟态和重复卡片网格。

桌面布局：
- 左列：笔记管理和搜索。
- 中列：编辑器。
- 右列：实时预览。

窄屏布局：
- 三个区域垂直排列，保持编辑和预览都可用。

## 滚动同步

编辑器和预览区使用滚动比例同步：
- 编辑器滚动时计算 `scrollTop / (scrollHeight - clientHeight)`。
- 将比例应用到预览区的可滚动高度。
- 预览滚动同理反向同步。
- 使用 ref 标记内部同步状态，避免两侧滚动事件互相递归触发。

## 导出设计

Markdown 导出：
- 将当前笔记内容保存为 `.md` 文件。
- 如果正文第一行不包含当前标题，则导出时自动补上一级标题。

PDF 导出：
- 复用预览区域已渲染的 HTML。
- 打开打印窗口并调用浏览器打印流程，用户可选择“另存为 PDF”。
- 打印样式保持纸张底色、代码块、引用、表格的可读性。

## Markdown 渲染

`react-markdown` 使用自定义组件覆盖：
- `code`：识别 `language-*` class，块级代码使用 `SyntaxHighlighter`。
- `a`：外链安全属性。
- `table`：横向滚动容器。

## 预览主题

预览主题只作用于 `.markdown-preview`，通过 `data-preview-theme` 切换 CSS 变量，不影响编辑器、笔记列表和应用外壳。主题偏好使用 `your-markdown.preview-theme.v1` 存储到 LocalStorage。

当前主题：
- 和纸：默认暖纸张风格。
- 森林：自然绿色系，适合轻量知识笔记。
- 墨迹：偏冷灰蓝，适合长文阅读。
- 樱草：柔和暖粉，适合草稿和日常记录。

## 错误与边界状态

- 无笔记：展示新建入口。
- 搜索无结果：提示用户更换关键词。
- 删除当前笔记：选择更新时间最近的剩余笔记。
- 标题为空：列表中显示“未命名笔记”，但输入框允许为空。

## 验证计划

1. `npm run build`：验证 TypeScript 和生产构建。
2. 浏览器检查：
   - 首次打开显示默认笔记。
   - 新建、编辑、刷新后数据仍在。
   - 搜索过滤正确。
   - 删除笔记后选择状态合理。
   - Markdown 和代码高亮渲染正常。
3. 响应式检查：桌面和移动宽度下无明显重叠或溢出。
