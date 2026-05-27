import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Tag, Button, Card, Select, Input, Space, Modal, Form, Tabs, Upload, message } from 'antd';
import {
  PlusOutlined, SearchOutlined, EyeOutlined, DownloadOutlined,
  EditOutlined, UploadOutlined, InboxOutlined,
} from '@ant-design/icons';

const { Option } = Select;
const { Dragger } = Upload;

const initialData = [
  {
    key: '1', title: 'A股早盘走势图_0527',
    type: '图片', category: '行情截图', tags: ['A股', '早盘', '走势图'],
    size: '2.4 MB', uploader: '李运营', uploadTime: '2026-05-27 08:30', status: '已上架',
  },
  {
    key: '2', title: '半导体产业研报2026Q2',
    type: 'PDF', category: '研究报告', tags: ['半导体', '研报', '行业'],
    size: '15.8 MB', uploader: '周研究员', uploadTime: '2026-05-26 14:00', status: '已上架',
  },
  {
    key: '3', title: '新能源投资策略讲解',
    type: '视频', category: '投资教学', tags: ['新能源', '策略', '教学'],
    size: '320 MB', uploader: '陈策略', uploadTime: '2026-05-25 09:00', status: '已上架',
  },
  {
    key: '4', title: '午间盘中解读录音0527',
    type: '音频', category: '直播回放', tags: ['盘中解读', '录音', '午评'],
    size: '48 MB', uploader: '李老师', uploadTime: '2026-05-27 12:30', status: '待审核',
  },
  {
    key: '5', title: 'K线技术分析基础课程',
    type: '视频', category: '投资教学', tags: ['K线', '技术分析', '课程'],
    size: '560 MB', uploader: '赵老师', uploadTime: '2026-05-24 16:00', status: '已上架',
  },
  {
    key: '6', title: '医药生物板块估值数据',
    type: 'PDF', category: '数据报告', tags: ['医药', '估值', '数据'],
    size: '3.2 MB', uploader: '李分析', uploadTime: '2026-05-27 10:00', status: '已下架',
  },
];

const typeMap = {
  '图片': 'blue',
  'PDF': 'red',
  '视频': 'purple',
  '音频': 'orange',
};
const statusMap = {
  '已上架': 'green',
  '待审核': 'orange',
  '已下架': 'default',
};

const categoryList = [
  { title: '行情截图', count: 128, color: '#1677ff' },
  { title: '研究报告', count: 56, color: '#52c41a' },
  { title: '投资教学', count: 89, color: '#faad14' },
  { title: '直播回放', count: 34, color: '#eb2f96' },
];

const uploadProps = {
  name: 'file',
  multiple: true,
  beforeUpload: () => false,
};

export default function MaterialCenter() {
  const nav = useNavigate();
  const [data] = useState(initialData);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState(undefined);
  const [statusFilter, setStatusFilter] = useState(undefined);

  const filteredData = data.filter((item) => {
    const matchSearch = !searchText || item.title.includes(searchText);
    const matchType = !typeFilter || item.type === typeFilter;
    const matchStatus = !statusFilter || item.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  const openUploadModal = () => {
    form.resetFields();
    setModalVisible(true);
  };

  const handleUploadSave = () => {
    form.validateFields().then(() => {
      setModalVisible(false);
      message.success('素材上传成功');
    });
  };

  const columns = [
    { title: '素材标题', dataIndex: 'title', width: 220, render: (v) => <strong>{v}</strong> },
    {
      title: '类型', dataIndex: 'type', width: 80,
      render: (v) => <Tag color={typeMap[v]}>{v}</Tag>,
    },
    { title: '分类', dataIndex: 'category', width: 100 },
    {
      title: '标签', dataIndex: 'tags', width: 200,
      render: (tags) => (
        <Space size={4} wrap>
          {tags.map((t) => (
            <Tag key={t} color="geekblue">{t}</Tag>
          ))}
        </Space>
      ),
    },
    { title: '大小', dataIndex: 'size', width: 80 },
    { title: '上传人', dataIndex: 'uploader', width: 90 },
    { title: '上传时间', dataIndex: 'uploadTime', width: 150 },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (v) => <Tag color={statusMap[v]}>{v}</Tag>,
    },
    {
      title: '操作', width: 200,
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />}>预览</Button>
          <Button type="link" size="small" icon={<DownloadOutlined />}>下载</Button>
          <Button type="link" size="small" icon={<EditOutlined />}>编辑</Button>
          <Button type="link" size="small" danger>
            {record.status === '已上架' ? '下架' : '上架'}
          </Button>
        </Space>
      ),
    },
  ];

  const tabItems = [
    { key: 'all', label: '全部素材' },
    { key: 'image', label: '图片' },
    { key: 'video', label: '视频' },
    { key: 'audio', label: '音频' },
    { key: 'pdf', label: 'PDF' },
    { key: 'category', label: '素材分类' },
  ];

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">素材库</h1>
        <Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={openUploadModal}>
            上传素材
          </Button>
        </Space>
      </div>

      <Tabs defaultActiveKey="all" items={tabItems} />

      <div className="filter-bar">
        <Input
          placeholder="搜索素材标题"
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          allowClear
        />
        <Select
          placeholder="类型筛选"
          value={typeFilter}
          onChange={setTypeFilter}
          allowClear
        >
          <Option value="图片">图片</Option>
          <Option value="PDF">PDF</Option>
          <Option value="视频">视频</Option>
          <Option value="音频">音频</Option>
        </Select>
        <Select
          placeholder="状态筛选"
          value={statusFilter}
          onChange={setStatusFilter}
          allowClear
        >
          <Option value="已上架">已上架</Option>
          <Option value="待审核">待审核</Option>
          <Option value="已下架">已下架</Option>
        </Select>
      </div>

      <Card size="small">
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="key"
          pagination={{ pageSize: 10, showTotal: (t) => `共 ${t} 条` }}
          size="middle"
        />
      </Card>

      {/* 素材分类管理 Card */}
      <Card title="素材分类管理" style={{ marginTop: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {categoryList.map((cat) => (
            <Card
              key={cat.title}
              size="small"
              hoverable
              style={{ textAlign: 'center' }}
              bodyStyle={{ padding: '20px 16px' }}
            >
              <div
                style={{
                  width: 48, height: 48, borderRadius: 8,
                  background: cat.color + '20', color: cat.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22, fontWeight: 700, margin: '0 auto 8px',
                }}
              >
                {cat.count}
              </div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{cat.title}</div>
              <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>共 {cat.count} 个素材</div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Upload Modal */}
      <Modal
        title="上传素材"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={handleUploadSave}
        width={560}
        destroyOnClose
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item>
            <Dragger {...uploadProps}>
              <p className="ant-upload-drag-icon">
                <InboxOutlined />
              </p>
              <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
              <p className="ant-upload-hint">支持单个或批量上传，图片/视频/音频/PDF</p>
            </Dragger>
          </Form.Item>
          <Form.Item name="title" label="素材标题" rules={[{ required: true, message: '请输入素材标题' }]}>
            <Input placeholder="请输入素材标题" />
          </Form.Item>
          <Form.Item name="category" label="分类" rules={[{ required: true, message: '请选择分类' }]}>
            <Select placeholder="请选择分类">
              {categoryList.map((c) => (
                <Option key={c.title} value={c.title}>{c.title}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="tags" label="标签">
            <Select mode="tags" placeholder="输入标签后按回车添加" />
          </Form.Item>
          <Form.Item name="scene" label="使用场景">
            <Input placeholder="如：早评配图、研报附件、教学视频等" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
