# 流程图绘制规则

适用于 `src/content/docs/*.mdx` 中的流程图。基础结构参考 [Interaction](src/content/docs/interaction.mdx)，复杂分支参考 [Navigation](src/content/docs/navigation.mdx)。复用 [page-flow.css](src/page-flow.css) 中的样式。

## 组织流程

- 主流程从上到下排列。每个节点只写一个动作或判断，标题用简短英文，补充条件、执行线程或结果放在 `<small>` 中。
- 把细节放进默认收起的 `<details class="subflow not-content">`。用 `<summary>` 概括该阶段，紧接一个 `<div class="subflow-body">`。收起后仍应能读懂主流程。
- 两条路径用 `.fork` 并排展示，每列用 `.route` 包裹。互斥分支在首节点写明条件，例见下方的 Hit 和 Miss。并行任务写明各自的工作。共同后续步骤只在 `.fork` 之后写一次。
- 连续判断且每步都有独立出口时，参考 Navigation 的 `.cache-decisions` 和 `.cache-step`。左列写判断，右列写出口，下一行的 `data-path` 标明从上一步继续向下的条件。
- 若右侧分支需要独立展开，参考 Navigation 的 `.fork.response-paths`，右列直接放 `details.subflow`。该布局在窄屏下会让展开内容占满两列。

## MDX 示例

```mdx
<figure class="page-flow not-content" aria-label="Resource lookup flow">
  <div class="subflow-body">
    <span>Request a resource</span>
    <details class="subflow not-content">
      <summary>Find a response<small>Is a fresh cached response available?</small></summary>
      <div class="subflow-body">
        <div class="fork">
          <div class="route">
            <span>Hit · Reuse the cached response</span>
          </div>
          <div class="route">
            <span>Miss · Request the resource from the server</span>
          </div>
        </div>
      </div>
    </details>
    <span>Process the response</span>
  </div>
</figure>
```

## 样式与检查

- 为每张图提供描述内容的 `aria-label`。保留示例中的 `not-content` 和父子层级，CSS 依赖直接子元素和相邻元素绘制连线。不要手写节点间的箭头或用空节点占位。
- 新增样式放在 `src/page-flow.css` 中，限定在流程图范围内，颜色使用 Starlight 主题变量。
- 修改后运行 `pnpm run build`，在桌面和窄屏预览浅色、深色主题。用键盘展开和收起子流程，检查文字换行、连线对齐、分支汇合和横向溢出。若有跨页链接，确认能定位到对应节点。
