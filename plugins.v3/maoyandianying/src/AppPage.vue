<script>
// 插件全页入口（./AppPage）与数据页（./Page）共用同一份榜单组件。
// 不能直接在 vite federation exposes 里把两个入口指向同一个源文件：
// vite-plugin-federation 会生成未替换的 import 占位符，导致 Page 也加载失败。
// 因此这里用一个独立文件重导出 HeatList，保证两个联邦入口各有一个源文件。
import HeatList from './components/HeatList.vue'

export default HeatList
</script>
