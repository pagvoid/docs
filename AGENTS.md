# 流程图绘制规则

适用于 `src/content/docs/**/*.mdx` 中的流程图。复用 [page-flow.css](src/page-flow.css) 中的样式。

## 文件与锚点

- 一篇文章包含多张独立流程图时，参考 [How Browsers Work](src/content/docs/how-browsers-work.mdx)。主文件定义章节标题，从同名子目录导入 `_*.mdx`，在对应标题下渲染。模块内放引导文字和流程图。
- 同一篇文章的所有模块共享页面锚点。给需要跳转到的节点设置页内唯一的 `id`，同页链接使用 `href="#节点ID"`。修改 `id` 时同步更新引用。
- How Browsers Work 的目录还包含手动添加的节点。调整这些节点或所属章节时，同步检查 [文章模板](src/pages/[...slug]/index.astro) 中的 `flowHeadings`，确保键名对应章节锚点，条目的 `slug` 和 `text` 对应节点 ID 和标题。

## 组织流程

- 主流程从上到下排列。每个节点只写一个动作或判断，标题用简短英文，补充条件、执行线程或结果放在 `<small>` 中。
- 参考 [Interaction](src/content/docs/how-browsers-work/_interaction.mdx)，把细节放进默认收起的 `<details class="subflow not-content">`。用 `<summary>` 概括该阶段，紧接一个 `<div class="subflow-body">`。收起后仍应能读懂主流程。
- 两条路径用 `.fork` 并排展示。单节点列可直接放 `<span>`，多节点列用 `.route` 包裹。互斥分支在首节点写明条件，例见下方的 Hit 和 Miss。并行任务参考 [Rendering](src/content/docs/how-browsers-work/_rendering.mdx)，写明各自的工作。共同后续步骤只在 `.fork` 之后写一次。
- 连续判断有多个出口时，参考 [Navigation](src/content/docs/how-browsers-work/_navigation.mdx) 的 `.cache-decisions` 和 `.cache-step`。左列写判断或操作，有出口时在右列写结果。下一行的 `data-path` 标明从上一步继续向下的条件。
- 若右侧分支需要独立展开，参考 Navigation 的 `.fork.response-paths`，右列直接放 `details.subflow`。该布局在窄屏下会让展开内容占满两列。

## MDX 示例

```mdx
<figure class="page-flow not-content not-prose" aria-label="Resource lookup flow">
  <div class="subflow-body">
    <span>Request a resource</span>
    <details class="subflow not-content">
      <summary>Find a response<small>Is a fresh cached response available?</small></summary>
      <div class="subflow-body">
        <div class="fork">
          <span>Hit · Reuse the cached response</span>
          <span>Miss · Request the resource from the server</span>
        </div>
      </div>
    </details>
    <span>Process the response</span>
  </div>
</figure>
```

## 样式与检查

- 为每张图提供描述内容的 `aria-label`。保留示例中的 `not-content`、`not-prose` 和父子层级。CSS 依赖直接子元素和相邻元素绘制连线。不要手写节点间的箭头或用空节点占位。
- 新增样式放在 `src/page-flow.css` 中，限定在 `.page-flow` 范围内。复用图内已有的颜色变量。需要新颜色时，基于项目主题变量 `--foreground`、`--background` 和 `--muted-foreground` 定义。
- 修改流程图或相关样式后运行 `pnpm run build`，在桌面和窄屏预览浅色、深色主题。用键盘展开和收起子流程，检查文字换行、连线对齐、分支汇合和横向溢出。
- 涉及锚点时，分别测试点击页内链接和直接打开带锚点的网址。确认文章模板中的 `revealTarget()` 会展开目标所在的折叠层级，并将目标滚动到可见位置。
