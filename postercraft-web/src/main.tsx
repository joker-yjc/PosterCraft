import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// 注册所有元素
import { registerAllElements } from './modules/editor/elements'
import { registerAllPreviewElements } from './modules/preview/elements'

registerAllElements()
registerAllPreviewElements()

createRoot(document.getElementById('root')!).render(
  <App />,
)
