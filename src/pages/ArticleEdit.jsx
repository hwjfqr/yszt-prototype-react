import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Input, Select, Space, DatePicker, Tag, Checkbox, Row, Col, message } from 'antd';
import {
  ArrowLeftOutlined, EyeOutlined, SaveOutlined, SendOutlined,
  BoldOutlined, ItalicOutlined, UnderlineOutlined,
  FileTextOutlined, PictureOutlined, StockOutlined, CloseOutlined,
} from '@ant-design/icons';

const { Option } = Select;
const { TextArea } = Input;

const columnOptions = ['早评', '行业研究', '策略分析', '市场复盘', '个股精研', '宏观解读'];
const tagOptions = ['A股', '策略', '科技', '半导体', '新能源', '医药', 'AI', '宏观', '个股'];
const themeOptions = ['大盘分析', '行业研究', '个股精研', '交易策略', '市场复盘'];
const industryOptions = ['半导体', '新能源', '医药生物', '消费', '金融', 'AI'];
const stockSuggestions = ['600519 贵州茅台', '000858 五粮液', '300750 宁德时代', '688981 中芯国际'];
const productGroupOptions = ['掘金会员', '趋势大师', '价值精选', '基础会员', '热点追踪', '量化智投'];

export default function ArticleEdit() {
  const nav = useNavigate();
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [source, setSource] = useState('');
  const [summary, setSummary] = useState('');
  const [editorContent, setEditorContent] = useState('');
  const [column, setColumn] = useState(undefined);
  const [tags, setTags] = useState([]);
  const [theme, setTheme] = useState(undefined);
  const [industry, setIndustry] = useState(undefined);
  const [publishDate, setPublishDate] = useState(null);
  const [scheduledPublish, setScheduledPublish] = useState(false);
  const [relatedStocks, setRelatedStocks] = useState([]);
  const [selectedProductGroups, setSelectedProductGroups] = useState([]);
  const [reviewNote, setReviewNote] = useState('');

  const [referencedMaterials, setReferencedMaterials] = useState([
    { id: 'm1', name: 'A股走势图_0527.png', type: 'image' },
    { id: 'm2', name: '半导体产业链分析.pdf', type: 'pdf' },
  ]);

  const removeMaterial = (id) => {
    setReferencedMaterials((prev) => prev.filter((m) => m.id !== id));
  };

  const execCommand = (cmd, val) => {
    document.execCommand(cmd, false, val);
    const editor = document.getElementById('rich-editor');
    if (editor) setEditorContent(editor.innerHTML);
  };

  const handlePreview = () => {
    message.info('预览功能');
  };

  const handleSaveDraft = () => {
    message.success('草稿已保存');
  };

  const handleSubmitReview = () => {
    message.success('已提交审核');
  };

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">编辑资讯</h1>
        <Space>
          <Button icon={<EyeOutlined />} onClick={handlePreview}>预览</Button>
          <Button icon={<SaveOutlined />} onClick={handleSaveDraft}>保存草稿</Button>
          <Button type="primary" icon={<SendOutlined />} onClick={handleSubmitReview}>提交审核</Button>
        </Space>
      </div>

      <Row gutter={16}>
        {/* Left - Editor Area */}
        <Col flex="auto">
          <Card size="small" title="编辑区域">
            {/* Title */}
            <div style={{ marginBottom: 16 }}>
              <Input
                size="large"
                placeholder="请输入资讯标题"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ fontSize: 18, fontWeight: 600 }}
              />
            </div>

            {/* Author + Source Row */}
            <Row gutter={16} style={{ marginBottom: 16 }}>
              <Col span={12}>
                <Input
                  placeholder="作者"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  addonBefore="作者"
                />
              </Col>
              <Col span={12}>
                <Input
                  placeholder="来源"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  addonBefore="来源"
                />
              </Col>
            </Row>

            {/* Summary */}
            <div style={{ marginBottom: 16 }}>
              <TextArea
                rows={3}
                placeholder="请输入摘要（将显示在列表页和分享中）"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
              />
            </div>

            {/* Rich Text Editor */}
            <div style={{ marginBottom: 12, fontWeight: 600, fontSize: 14 }}>正文内容</div>
            <div className="editor-wrap">
              <div className="editor-toolbar">
                <Button type="text" size="small" icon={<BoldOutlined />}
                  onClick={() => execCommand('bold')} title="加粗" />
                <Button type="text" size="small" icon={<ItalicOutlined />}
                  onClick={() => execCommand('italic')} title="斜体" />
                <Button type="text" size="small" icon={<UnderlineOutlined />}
                  onClick={() => execCommand('underline')} title="下划线" />
                <span style={{ width: 1, height: 20, background: '#d9d9d9', margin: '0 6px', display: 'inline-block' }} />
                <Button type="text" size="small" onClick={() => execCommand('formatBlock', '<h1>')}>
                  H1
                </Button>
                <Button type="text" size="small" onClick={() => execCommand('formatBlock', '<h2>')}>
                  H2
                </Button>
                <Button type="text" size="small" onClick={() => execCommand('formatBlock', '<h3>')}>
                  H3
                </Button>
                <span style={{ width: 1, height: 20, background: '#d9d9d9', margin: '0 6px', display: 'inline-block' }} />
                <Button type="text" size="small" onClick={() => execCommand('insertUnorderedList')}>
                  无序列表
                </Button>
                <Button type="text" size="small" onClick={() => execCommand('insertOrderedList')}>
                  有序列表
                </Button>
                <span style={{ width: 1, height: 20, background: '#d9d9d9', margin: '0 6px', display: 'inline-block' }} />
                <Button type="text" size="small" icon={<PictureOutlined />} onClick={() => message.info('插入图片')}>
                  插入图片
                </Button>
                <Button type="text" size="small" icon={<FileTextOutlined />} onClick={() => message.info('插入素材')}>
                  插入素材
                </Button>
                <Button type="text" size="small" icon={<StockOutlined />} onClick={() => message.info('插入股票')}>
                  插入股票
                </Button>
              </div>
              <div
                id="rich-editor"
                className="editor-body"
                contentEditable
                suppressContentEditableWarning
                onInput={(e) => setEditorContent(e.currentTarget.innerHTML)}
                placeholder="请在此输入正文内容..."
              />
            </div>

            {/* Referenced Materials */}
            <div style={{ marginTop: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 14 }}>已引用素材</div>
              <Space wrap>
                {referencedMaterials.map((m) => (
                  <Tag
                    key={m.id}
                    closable
                    closeIcon={<CloseOutlined style={{ fontSize: 10 }} />}
                    onClose={() => removeMaterial(m.id)}
                    color="blue"
                  >
                    {m.name}
                  </Tag>
                ))}
                {referencedMaterials.length === 0 && (
                  <span style={{ color: '#999', fontSize: 13 }}>暂无引用素材</span>
                )}
              </Space>
            </div>
          </Card>
        </Col>

        {/* Right - Settings Sidebar */}
        <Col style={{ width: 320, flexShrink: 0 }}>
          {/* Card 1: 发布设置 */}
          <Card size="small" title="发布设置">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <div style={{ marginBottom: 4, fontSize: 13, color: '#666' }}>栏目</div>
                <Select
                  placeholder="选择栏目"
                  value={column}
                  onChange={setColumn}
                  style={{ width: '100%' }}
                  allowClear
                >
                  {columnOptions.map((c) => (
                    <Option key={c} value={c}>{c}</Option>
                  ))}
                </Select>
              </div>

              <div>
                <div style={{ marginBottom: 4, fontSize: 13, color: '#666' }}>标签</div>
                <Select
                  mode="multiple"
                  placeholder="选择标签"
                  value={tags}
                  onChange={setTags}
                  style={{ width: '100%' }}
                  allowClear
                >
                  {tagOptions.map((t) => (
                    <Option key={t} value={t}>{t}</Option>
                  ))}
                </Select>
              </div>

              <div>
                <div style={{ marginBottom: 4, fontSize: 13, color: '#666' }}>主题</div>
                <Select
                  placeholder="选择主题"
                  value={theme}
                  onChange={setTheme}
                  style={{ width: '100%' }}
                  allowClear
                >
                  {themeOptions.map((t) => (
                    <Option key={t} value={t}>{t}</Option>
                  ))}
                </Select>
              </div>

              <div>
                <div style={{ marginBottom: 4, fontSize: 13, color: '#666' }}>行业</div>
                <Select
                  placeholder="选择行业"
                  value={industry}
                  onChange={setIndustry}
                  style={{ width: '100%' }}
                  allowClear
                >
                  {industryOptions.map((i) => (
                    <Option key={i} value={i}>{i}</Option>
                  ))}
                </Select>
              </div>

              <div>
                <div style={{ marginBottom: 4, fontSize: 13, color: '#666' }}>发布日期</div>
                <DatePicker
                  value={publishDate}
                  onChange={setPublishDate}
                  style={{ width: '100%' }}
                  placeholder="选择发布日期"
                />
              </div>

              <div>
                <Checkbox
                  checked={scheduledPublish}
                  onChange={(e) => setScheduledPublish(e.target.checked)}
                >
                  定时发布
                </Checkbox>
                {scheduledPublish && (
                  <DatePicker
                    showTime
                    style={{ width: '100%', marginTop: 8 }}
                    placeholder="选择定时发布时间"
                  />
                )}
              </div>

              <div>
                <div style={{ marginBottom: 4, fontSize: 13, color: '#666' }}>关联股票</div>
                <Select
                  mode="multiple"
                  placeholder="选择关联股票"
                  value={relatedStocks}
                  onChange={setRelatedStocks}
                  style={{ width: '100%' }}
                  allowClear
                >
                  {stockSuggestions.map((s) => (
                    <Option key={s} value={s}>{s}</Option>
                  ))}
                </Select>
              </div>
            </div>
          </Card>

          {/* Card 2: 关联产品服务组 */}
          <Card size="small" title="关联产品服务组">
            <Checkbox.Group
              value={selectedProductGroups}
              onChange={setSelectedProductGroups}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {productGroupOptions.map((pg) => (
                  <Checkbox key={pg} value={pg}>{pg}</Checkbox>
                ))}
              </div>
            </Checkbox.Group>
          </Card>

          {/* Card 3: 审核说明 */}
          <Card size="small" title="审核说明">
            <TextArea
              rows={4}
              placeholder="提交审核时可附加说明信息..."
              value={reviewNote}
              onChange={(e) => setReviewNote(e.target.value)}
            />
          </Card>
        </Col>
      </Row>
    </>
  );
}
