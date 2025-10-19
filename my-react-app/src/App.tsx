// 从 React 库中导入 useState 钩子，用于在函数组件中添加状态管理
import { useState } from 'react';
// 从相对路径导入 ToeatInput 组件，这是一个用于添加待办事项的输入组件
import ToeatInput from './components/ToeatInput';
// 从相对路径导入 ToeatList 组件，这是一个用于显示待办事项列表的组件
import ToeatList from './components/ToeatList';

// 定义并导出一个名为 Toeat 的 TypeScript 类型，它包含三个属性：id(数字类型，用于唯一标识每个待办事项)、text(字符串类型，表示待办事项的内容)、done(布尔类型，表示待办事项是否已完成)
export type Toeat = { id: number; text: string; done: boolean };

// 定义一个名为 App 的函数组件，这是整个应用的根组件
function App() {
    // 使用 useState 钩子创建一个状态变量：list(存储待办事项列表的数组，类型为 Toeat 数组)和 setList(更新 list 状态的函数)，初始值为空数组 []
    const [list, setList]=
        useState<Toeat[]>([]);
    // 定义 addToeat 函数，用于添加新的待办事项，接收一个字符串参数 text(待办事项内容)，使用展开运算符复制现有列表，并添加一个新项目，新项目包含：id(使用当前时间戳作为唯一标识)、text(传入的文本内容)、done(初始设为 false 表示未完成)
    const addToeat = (text: string)=>
        setList([...list, { id: Date.now(), text, done: false }]);
    // 定义 toggleToeat 函数，用于切换待办事项的完成状态，接收一个数字参数 id(待办事项的标识)，遍历列表，如果项目 id 匹配，则创建一个新对象，将 done 状态取反，否则保持原项目不变
    const toggleToeat = (id: number)=>
        setList(list.map(t => (t.id === id ? { ...t, done: !t.done } : t)));

    // 开始返回 JSX 元素，这是组件渲染的内容
    return(
    // 创建一个 div 容器，设置样式：最大宽度为 400 像素，水平居中(左右外边距自动)
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
        // 显示一个二级标题"极简 Toeat"
        <h2>极简 Toeat</h2>
        // 渲染 ToeatInput 组件，并将 addToeat 函数作为 onAdd 属性传递给它，用于处理添加新待办事项
        <ToeatInput onAdd={addToeat} />
        // 渲染 ToeatList 组件，并传递两个属性：toeats(当前的待办事项列表)和 onToggle(切换完成状态的函数)
        <ToeatList toeats={list} onToggle={toggleToeat} />
    </div>
    );
}

// 将 App 组件默认导出，使其可以在其他文件中被导入和使用
export default App;