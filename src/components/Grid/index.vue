<script setup lang="ts" name="Grid">
import {
  type VNode,
  type VNodeArrayChildren,
  computed,
  onActivated,
  onMounted,
  onDeactivated,
  onUnmounted,
  onBeforeMount,
  provide,
  ref,
  useSlots,
  watch,
} from "vue";

import type { BreakPoint } from "./interface/index";
import type { GridProps } from "./types";

const props = withDefaults(defineProps<GridProps>(), {
  cols: () => ({ xs: 1, sm: 2, md: 2, lg: 3, xl: 4 }),
  collapsed: false,
  collapsedRows: 1,
  gap: 0,
});

/** 当前响应式断点 */
const breakPoint = ref<BreakPoint>("xl");
/** 当前开始隐藏的栅格索引 */
const hiddenIndex = ref(-1);

const slots = useSlots().default?.() ?? [];

//监听屏幕变化
const resize = (e: UIEvent) => {
  const width = (e.target as Window).innerWidth;
  switch (!!width) {
    case width < 768:
      breakPoint.value = "xs";
      break;
    case width >= 768 && width < 992:
      breakPoint.value = "sm";
      break;
    case width >= 992 && width < 1200:
      breakPoint.value = "md";
      break;
    case width >= 1200 && width < 1920:
      breakPoint.value = "lg";
      break;
    case width >= 1920:
      breakPoint.value = "xl";
      break;
  }
};

//提供栅格间距
provide("gap", Array.isArray(props.gap) ? props.gap[0] : props.gap);
provide("breakPoint", breakPoint);
provide("shouldHiddenIndex", hiddenIndex);
const gridCols = computed(() => {
  if (typeof props.cols === "object") return props.cols[breakPoint.value] ?? props.cols;
  return props.cols;
});
provide("cols", gridCols);

/** @description 计算开始折叠的字段索引 */
const findIndex = () => {
  const fields: VNodeArrayChildren = [];
  let suffix: VNode | null = null;
  slots.forEach((slot: any) => {
    //查找后缀栅格项
    if (typeof slot.type === "object" && slot.type.name === "GridItem" && slot.props?.suffix !== undefined) {
      suffix = slot;
    }
    //提取插槽中的子节点
    if (typeof slot.type === "symbol" && Array.isArray(slot.children)) fields.push(...slot.children);
  });

  //计算后缀栅格占用列数
  let suffixCols = 0;
  if (suffix) {
    suffixCols =
      ((suffix as VNode).props![breakPoint.value]?.span ?? (suffix as VNode).props?.span ?? 1) +
      ((suffix as VNode).props![breakPoint.value]?.offset ?? (suffix as VNode).props?.offset ?? 0);
  }
  try {
    let find = false;
    fields.reduce((prev = 0, current, index) => {
      prev +=
        ((current as VNode)!.props![breakPoint.value]?.span ?? (current as VNode)!.props?.span ?? 1) +
        ((current as VNode)!.props![breakPoint.value]?.offset ?? (current as VNode)!.props?.offset ?? 0);
      if (Number(prev) > props.collapsedRows * gridCols.value - suffixCols) {
        hiddenIndex.value = index;
        find = true;
        throw "find it";
      }
      return prev;
    }, 0);
    if (!find) hiddenIndex.value = -1;
  } catch {
    //通过中断 reduce 提前结束查找
  }
};

onBeforeMount(() => props.collapsed && findIndex());
onMounted(() => {
  resize({ target: { innerWidth: window.innerWidth } } as unknown as UIEvent);
  window.addEventListener("resize", resize);
});
onActivated(() => {
  resize({ target: { innerWidth: window.innerWidth } } as unknown as UIEvent);
  window.addEventListener("resize", resize);
});
onUnmounted(() => {
  window.removeEventListener("resize", resize);
});
onDeactivated(() => {
  window.removeEventListener("resize", resize);
});

watch(
  () => breakPoint.value,
  () => {
    if (props.collapsed) findIndex();
  },
);

watch(
  () => props.collapsed,
  (value) => {
    if (value) return findIndex();
    hiddenIndex.value = -1;
  },
);

const gridGap = computed(() => {
  if (typeof props.gap === "number") return `${props.gap}px`;
  if (Array.isArray(props.gap)) return `${props.gap[1]}px ${props.gap[0]}px`;
  return "unset";
});

const style = computed(() => {
  return {
    display: "grid",
    gridGap: gridGap.value,
    gridTemplateColumns: `repeat(${gridCols.value}, minmax(0, 1fr))`,
  };
});

defineExpose({ breakPoint });
</script>

<template>
  <div :style="style">
    <slot></slot>
  </div>
</template>
