<template>
    <div style="width:100vw; height:100vh;">
        <json-editor-vue class="editor" v-model="data" />
        参数
        <table border="1" style="width:100%;  border-collapse: collapse;">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Default</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>modelValue</td>
                    <td>Object</td>
                    <td>要编辑的json值</td>
                    <td>--</td>
                </tr>
                <tr>
                    <td>options</td>
                    <td>Object</td>
                    <td>jsoneditor 的options，参考configuration-options</td>
                    <td>--</td>
                </tr>
                <tr>
                    <td>currentMode</td>
                    <td>String</td>
                    <td>当前编辑模式</td>
                    <td>code</td>
                </tr>
                <tr>
                    <td>language</td>
                    <td>Array</td>
                    <td>语言</td>
                    <td>en</td>
                </tr>
            </tbody>
        </table>
        事件
        <table border="1" style="width:100%;  border-collapse: collapse;">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Description</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>update:modelValue</td>
                    <td>(json: Object) => void</td>
                    <td>json 更新</td>
                </tr>
                <tr>
                    <td>change</td>
                    <td>(json: Object) => void;</td>
                    <td>json 更新</td>
                </tr>
                <tr>
                    <td>textSelectionChange</td>
                    <td>(editor:Editor, start: number, end: number, text: string) => void;</td>
                    <td>选择文本时触发的回调函数</td>
                </tr>
                <tr>
                    <td>selectionChange</td>
                    <td>(editor:Editor, start: number, end: number) => void;</td>
                    <td>选择节点时触发的回调函数</td>
                </tr>
                <tr>
                    <td>focus</td>
                    <td>(editor:Editor, target: HTMLElement) => void;</td>
                    <td>获取焦点</td>
                </tr>
                <tr>
                    <td>blur</td>
                    <td>(editor:Editor, target: HTMLElement) => void;</td>
                    <td>失去焦点</td>
                </tr>
                <tr>
                    <td>colorPicker</td>
                    <td>(editor:Editor, parent: any, color: string, onChange: any) => void;</td>
                    <td>当用户点击颜色时触发回调函数</td>
                </tr>
                <tr>
                    <td>validationError</td>
                    <td>(editor:Editor, errors: ValidationError[]) => void;</td>
                    <td>如果发现任何类型的错误，则会使用错误数据调用此回调</td>
                </tr>
            </tbody>
        </table>
    </div>

</template>
<script>
// 导入模块
import JsonEditorVue from 'json-editor-vue3'

export default {
    name: 'app',
    components: {
        JsonEditorVue
    },
    data() {
        return {
            data: {
                "hello": "vue"
            }
        }
    },
    methods: {}
}
</script>
<style lang="scss" scoped>
.editor {
    width: 100%;
    height: 50%;
}
</style>
