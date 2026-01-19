import { useEffect, useCallback, useState, useRef } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { message } from 'antd';
import { useRequest } from 'ahooks';
import type { CanvasData, Template } from '@/shared/types';
import { useEditorStore } from '../store/editorStore';
import { saveArtworkFromEditor } from '@/shared/services/publishService';
import { getArtworkDetail, updateArtwork } from '@/shared/api/artwork';
import { getTemplate, updateTemplate } from '@/shared/services/templateService';
import { Toolbar } from '../components/Toolbar';
import { ElementPanel, PropertyPanel } from '../components/Sidebar';
import { EditorCanvas, type EditorCanvasRef } from '../components/Canvas';
import { PublishModal } from '../components/PublishModal';
import { SaveAsTemplateModal } from '../components/SaveAsTemplateModal';
import { ExportImageModal } from '../components/ExportImageModal';
import { DebugPanel } from '../components/DebugPanel';
import styles from './Editor.module.scss';

const Editor = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    loadCanvasData,
    getCanvasData,
    undo,
    redo,
    copyElements,
    pasteElements,
    selectAll,
    deleteSelectedElements,
    zoom,
    setZoom,
    canvasSize,
    resetCanvas,
  } = useEditorStore();
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [templateModalOpen, setTemplateModalOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const canvasRef = useRef<EditorCanvasRef>(null);
  const [artworkTitle, setArtworkTitle] = useState<string>('');
  const [templateData, setTemplateData] = useState<Template | null>(null);
  const [isPublished, setIsPublished] = useState<boolean>(false); // 记录作品是否已发布

  // 当前编辑模式：模板(template) 或 作品(artwork)，默认模板模式
  const mode = (searchParams.get('type') as 'template' | 'artwork' | null) ?? 'template';

  // 加载模板数据
  const { run: loadTemplate } = useRequest(
    async (templateId: string) => {
      try {
        const template = await getTemplate(templateId);
        console.log(template, "template")
        if (template && template.canvasData) {
          // 确保 canvasData 是符合 CanvasData 类型的对象
          const data = typeof template.canvasData === 'string'
            ? JSON.parse(template.canvasData)
            : template.canvasData;

          loadCanvasData(data as CanvasData);
          setTemplateData(template); // 保存模板数据用于回显
          message.success('模板加载成功');
        }
      } catch (error) {
        console.error('加载模板失败:', error);
        message.error('加载模板失败');
      }
    },
    {
      manual: true,
    }
  );

  // 加载作品数据
  const { run: loadArtwork } = useRequest(
    async (artworkId: string) => {
      try {
        const artwork = await getArtworkDetail(artworkId);
        if (artwork && artwork.canvasData) {
          const data = typeof artwork.canvasData === 'string'
            ? JSON.parse(artwork.canvasData)
            : artwork.canvasData;

          loadCanvasData(data as CanvasData);
          setArtworkTitle(artwork.title); // 保存作品标题用于回显
          setIsPublished(artwork.isPublished || false); // 记录发布状态

          // 如果作品已发布，显示警告
          if (artwork.isPublished) {
            message.warning({
              content: '此作品已发布，为保证用户访问的一致性，无法编辑。如需修改，请先下线或复制后编辑。',
              duration: 5,
            });
          } else {
            message.success('作品加载成功');
          }
        }
      } catch (error) {
        console.error('加载作品失败:', error);
        message.error('加载作品失败');
      }
    },
    {
      manual: true,
    }
  );

  // 更新模板数据
  const { run: saveTemplate } = useRequest(
    async () => {
      if (!id) return;
      try {
        const data = getCanvasData();
        await updateTemplate(id, { canvasData: data });
        message.success('保存成功');
      } catch (error) {
        console.error('保存失败:', error);
        message.error('保存失败');
      }
    },
    {
      manual: true,
    }
  );

  // 更新作品数据
  const { run: saveArtwork } = useRequest(
    async () => {
      if (!id) return;

      // 检查是否已发布
      if (isPublished) {
        message.error('已发布的作品不允许修改，请先下线或复制后编辑');
        return;
      }

      try {
        const data = getCanvasData();
        await updateArtwork(id, { canvasData: data });
        message.success('保存成功');
      } catch (error) {
        console.error('保存作品失败:', error);
        message.error('保存作品失败');
      }
    },
    {
      manual: true,
    }
  );

  const handleSaveAsSuccess = useCallback((newId: string) => {
    // 保存成功后跳转到新模板的编辑页
    navigate(`/editor/${newId}`, { replace: true });
  }, [navigate]);

  const handlePreview = useCallback(() => {
    const data = getCanvasData();
    localStorage.setItem('previewData', JSON.stringify(data));
    window.open('/preview', '_blank');
  }, [getCanvasData]);

  const handleSaveArtwork = useCallback(
    async (config: { title: string }) => {
      // 检查是否已发布
      if (mode === 'artwork' && id && isPublished) {
        message.error('已发布的作品不允许修改，请先下线或复制后编辑');
        return Promise.reject(new Error('已发布的作品不允许修改'));
      }

      const canvasData = getCanvasData();
      const artworkId = mode === 'artwork' && id ? id : undefined;
      const result = await saveArtworkFromEditor(canvasData, config, artworkId);

      if (!artworkId) {
        // 新建作品后跳转到编辑模式
        navigate(`/editor/${result.id}?type=artwork`, { replace: true });
      }

      return result;
    },
    [getCanvasData, id, mode, isPublished, navigate]
  );

  const handleExportImage = useCallback(
    async (format: 'png' | 'jpg', scale: number, quality: number) => {
      if (!canvasRef.current) {
        throw new Error('Canvas not ready');
      }
      await canvasRef.current.exportImage(format, scale, quality);
    },
    []
  );

  // 加载作品或模板数据
  useEffect(() => {
    if (id) {
      // 有 ID 时根据模式决定加载模板还是作品
      if (mode === 'artwork') {
        loadArtwork(id);
      } else {
        loadTemplate(id);
      }
    } else {
      // 新建时重置画布，确保是空白状态
      resetCanvas();
      setIsPublished(false);
    }

    // 组件卸载时重置画布，防止状态残留
    return () => {
      resetCanvas();
    };
  }, [id, mode, loadTemplate, loadArtwork, resetCanvas]);

  // 全局快捷键
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 防止在输入框中触发快捷键
      const isInputActive =
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA';

      // Ctrl/Cmd + Z 撤销
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      }
      // Ctrl/Cmd + Shift + Z 重做
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && e.shiftKey) {
        e.preventDefault();
        redo();
      }
      // Ctrl/Cmd + S 保存
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        // Ctrl+S 快捷键调用保存作品
        setPublishModalOpen(true);
      }

      // 以下快捷键仅在非输入框时生效
      if (isInputActive) return;

      // Ctrl/Cmd + C 复制
      if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
        e.preventDefault();
        copyElements();
      }
      // Ctrl/Cmd + V 粘贴
      if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
        e.preventDefault();
        pasteElements();
      }
      // Ctrl/Cmd + A 全选
      if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
        e.preventDefault();
        selectAll();
      }
      // Delete/Backspace 删除
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        deleteSelectedElements();
      }

      // Ctrl/Cmd + - 缩小
      if ((e.ctrlKey || e.metaKey) && (e.key === '-' || e.key === '_')) {
        e.preventDefault();
        setZoom(Math.max(0.1, zoom - 0.1));
      }
      // Ctrl/Cmd + = 放大
      if ((e.ctrlKey || e.metaKey) && (e.key === '=' || e.key === '+')) {
        e.preventDefault();
        setZoom(Math.min(4, zoom + 0.1));
      }
      // Ctrl/Cmd + 0 适应画布
      if ((e.ctrlKey || e.metaKey) && e.key === '0') {
        e.preventDefault();
        const availableWidth = window.innerWidth * 0.5;
        const availableHeight = window.innerHeight * 0.7;
        const scaleX = availableWidth / canvasSize.width;
        const scaleY = availableHeight / canvasSize.height;
        const fitZoom = Math.min(scaleX, scaleY, 1);
        setZoom(Math.max(0.1, Math.min(4, fitZoom)));
      }
      // Ctrl/Cmd + 1 实际大小 (100%)
      if ((e.ctrlKey || e.metaKey) && e.key === '1') {
        e.preventDefault();
        setZoom(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [redo, undo, copyElements, pasteElements, selectAll, deleteSelectedElements, zoom, setZoom, canvasSize]);

  return (
    <div className={styles.container}>
      <Toolbar
        onPreview={handlePreview}
        onPublish={() => setPublishModalOpen(true)}
        onSaveAsTemplate={() => setTemplateModalOpen(true)}
        onExportImage={() => setExportModalOpen(true)}
        isPublished={mode === 'artwork' && isPublished}
      />
      <main className={styles.main}>
        <ElementPanel />
        <EditorCanvas ref={canvasRef} />
        <PropertyPanel />
      </main>
      <PublishModal
        open={publishModalOpen}
        onClose={() => setPublishModalOpen(false)}
        onSave={handleSaveArtwork}
        initialTitle={artworkTitle}
        isEditing={mode === 'artwork' && !!id}
      />
      <SaveAsTemplateModal
        open={templateModalOpen}
        onClose={() => setTemplateModalOpen(false)}
        onSuccess={handleSaveAsSuccess}
        templateId={mode === 'template' && id ? id : undefined}
        initialData={templateData ? {
          title: templateData.title,
          description: templateData.description,
          category: templateData.category,
          tags: templateData.tags,
          isPublic: templateData.isPublic,
        } : undefined}
      />
      <ExportImageModal
        open={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        onExport={handleExportImage}
      />

      {/* 调试面板 */}
      <DebugPanel />
    </div>
  );
};

export default Editor;
