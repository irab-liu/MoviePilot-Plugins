import { importShared } from './__federation_fn_import-JrT3xvdd.js';

const {resolveComponent:_resolveComponent,createVNode:_createVNode,createTextVNode:_createTextVNode,withCtx:_withCtx,createElementVNode:_createElementVNode,openBlock:_openBlock,createElementBlock:_createElementBlock} = await importShared('vue');


const _hoisted_1 = { class: "atm-config" };
const _hoisted_2 = { class: "d-flex align-center mb-4" };

const {reactive,ref,watch} = await importShared('vue');



const _sfc_main = {
  __name: 'Config',
  props: {
  api: { type: Object, default: () => ({}) },
  pluginId: { type: String, default: '' },
  initialConfig: { type: Object, default: () => ({}) },
},
  emits: ['save', 'close', 'switch'],
  setup(__props, { emit: __emit }) {

/**
 * Agent 定时任务管理插件配置页。
 *
 * 按官方 App 插件接入指南：Vue 配置页通过 `emit('save', completeConfig)`
 * 交给宿主保存，`emit('close')` 关闭，`emit('switch')` 可切换到数据页。
 * 插件不在配置页自行 POST /config，避免与宿主保存流程重复。
 */
const props = __props;
const emit = __emit;

const form = reactive({
  enabled: true,
});

/** 同步宿主传入的初始配置。 */
watch(
  () => props.initialConfig,
  (config) => {
    if (!config) return
    form.enabled = config.enabled !== false;
  },
  { immediate: true, deep: true },
);

const saving = ref(false);

/** 提交配置给宿主保存。 */
function saveConfig() {
  saving.value = true;
  try {
    emit('save', { enabled: !!form.enabled });
  } finally {
    // 宿主保存是异步流程，短暂置灰避免重复点击。
    setTimeout(() => {
      saving.value = false;
    }, 600);
  }
}

return (_ctx, _cache) => {
  const _component_v_spacer = _resolveComponent("v-spacer");
  const _component_v_btn = _resolveComponent("v-btn");
  const _component_v_card_title = _resolveComponent("v-card-title");
  const _component_v_alert = _resolveComponent("v-alert");
  const _component_v_switch = _resolveComponent("v-switch");
  const _component_v_card_text = _resolveComponent("v-card-text");
  const _component_v_card_actions = _resolveComponent("v-card-actions");
  const _component_v_card = _resolveComponent("v-card");

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createVNode(_component_v_card, {
      variant: "outlined",
      rounded: "lg"
    }, {
      default: _withCtx(() => [
        _createVNode(_component_v_card_title, { class: "d-flex align-center" }, {
          default: _withCtx(() => [
            _cache[2] || (_cache[2] = _createTextVNode(" Agent 定时任务管理 ", -1)),
            _createVNode(_component_v_spacer),
            _createVNode(_component_v_btn, {
              size: "small",
              variant: "text",
              icon: "mdi-close",
              onClick: _cache[0] || (_cache[0] = $event => (emit('close')))
            })
          ]),
          _: 1
        }),
        _createVNode(_component_v_card_text, null, {
          default: _withCtx(() => [
            _createVNode(_component_v_alert, {
              type: "info",
              variant: "tonal",
              class: "mb-4",
              density: "compact"
            }, {
              default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
                _createTextVNode(" 本插件只提供 Agent 自主定时任务的管理界面，不新建调度器。启用后可在左侧「系统」分组找到入口。 ", -1)
              ]))]),
              _: 1
            }),
            _createElementVNode("div", _hoisted_2, [
              _createVNode(_component_v_switch, {
                modelValue: form.enabled,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.enabled) = $event)),
                color: "primary",
                density: "compact",
                "hide-details": "",
                label: "启用插件",
                class: "mr-4"
              }, null, 8, ["modelValue"])
            ])
          ]),
          _: 1
        }),
        _createVNode(_component_v_card_actions, { class: "px-4 pb-4" }, {
          default: _withCtx(() => [
            _createVNode(_component_v_spacer),
            _createVNode(_component_v_btn, {
              color: "primary",
              loading: saving.value,
              onClick: saveConfig
            }, {
              default: _withCtx(() => [...(_cache[4] || (_cache[4] = [
                _createTextVNode("保存", -1)
              ]))]),
              _: 1
            }, 8, ["loading"])
          ]),
          _: 1
        })
      ]),
      _: 1
    })
  ]))
}
}

};

export { _sfc_main as default };
