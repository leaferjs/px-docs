// #Flow Editor [编辑自动布局元素]
import { App, Frame } from 'leafer-ui'
import '@leafer-in/editor' // 导入图形编辑器插件
import '@leafer-in/viewport' // 导入视口插件 (可选)
import '@leafer-in/bright' // 导入视口插件 (可选)
import '@leafer-in/export' // 导入视口插件 (可选)
import { Flow } from '@leafer-in/flow' // 导入视口插件 (可选)

import '@pxgrow/flow-editor' // 导入自动布局编辑插件 // [!code hl]

const app = new App({
    view: window, editor: { bright: true, skipNested: true }, fill: 'gray'
})

const frame = new Frame(
    {
        flow: 'y',
        x: 200,
        y: 50,
        width: 400,
        height: 600,
        children: [
            new Flow({ fill: 'black', editable: true, autoWidth: 1, height: 100 }), //width: 50,
            new Flow({
                flow: 'x',
                autoWidth: 1, autoHeight: 1, // width: 50, height: 50,
                //  padding: 10,
                editable: true,
                fill: 'gray',
                children: [
                    new Flow({ flow: 'y', fill: '#FF4B4B', editable: true, width: 100, height: 50, padding: 10 }), //autoHeight: 1,
                ]
            }),
            new Flow({ fill: 'black', editable: true, autoWidth: 1, width: 50, height: 50 }),
        ]
    })


app.tree.add(frame)


