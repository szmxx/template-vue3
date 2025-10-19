import type { Directive } from 'vue'

const focus: Directive = {
  mounted(el) {
    // 确保元素可以聚焦
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.contentEditable === 'true') {
      el.focus()
    }
    else if (el.querySelector) {
      // 查找第一个可聚焦的子元素
      const focusable = el.querySelector('input, textarea, [contenteditable]')
      if (focusable) {
        focusable.focus()
      }
    }
  },
}

export default focus
