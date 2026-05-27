import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Tag, Button, Card, Select, Input, Space, Modal, Form, Tabs } from 'antd';
import { PlusOutlined, EditOutlined, StopOutlined, LinkOutlined, SearchOutlined } from '@ant-design/icons';

const { Option } = Select;
const { TextArea } = Input;

const initialData = [
  {
    key: '1', code: 'LR001', name: 'A股掘金室', cover: 'cover_001.jpg',
    productGroup: '掘金会员', summary: '专注A股短线掘金，每日盘中实时解读',
    sort: 1, status: '启用',
  },
  {
    key: '2', code: 'LR002', name: '趋势交易厅', cover: 'cover_002.jpg',
    productGroup: '趋势大师', summary: '把握趋势行情，中长线交易策略分享',
    sort: 2, status: '启用',
  },
  {
    key: '3', code: 'LR003', name: '价值投资室', cover: 'cover_003.jpg',
    productGroup: '价值精选', summary: '深度基本面研究，长期价值投资理念',
    sort: 3, status: '启用',
  },
  {
    key: '4', code: 'LR004', name: '新手学堂', cover: 'cover_004.jpg',
    productGroup: '基础会员', summary: '零基础入门股票投资，系统化学习课程',
    sort: 4, status: '启用',
  },
  {
    key: '5', code: 'LR005', name: '热点追击室', cover: 'cover_005.jpg',
    productGroup: '热点追踪', summary: '紧跟市场热点，捕捉短线投机机会',
    sort: 5, status: '停用',
  },
  {
    key: '6', code: 'LR006', name: '量化策略室', cover: 'cover_006.jpg',
    productGroup: '量化智投', summary: '量化模型驱动，AI选股策略分享',
    sort: 6, status: '启用',
  },
];

const statusMap = { '启用': 'green', '停用': 'red' };

const productGroupOptions = ['掘金会员', '趋势大师', '价值精选', '基础会员', '热点追踪', '量化智投'];

export default function LiveRoomList() {
  const nav = useNavigate();
  const [data, setData] = useState(initialData);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState(undefined);
  const [groupFilter, setGroupFilter] = useState(undefined);
  const [form] = Form.useForm();

  const filteredData = data.filter((item) => {
    const matchSearch = !searchText || item.name.includes(searchText) || item.code.includes(searchText);
    const matchStatus = !statusFilter || item.status === statusFilter;
    const matchGroup = !groupFilter || item.productGroup === groupFilter;
    return matchSearch && matchStatus && matchGroup;
  });

  const openAddModal = () => {
    setEditingRoom(null);
    form.resetFields();
    form.setFieldsValue({ status: '启用', sort: data.length + 1 });
    setModalVisible(true);
  };

  const openEditModal = (record) => {
    setEditingRoom(record);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      if (editingRoom) {
        setData((prev) =>
          prev.map((item) => (item.key === editingRoom.key ? { ...item, ...values } : item))
        );
      } else {
        const newRoom = {
          key: String(Date.now()),
          code: values.code,
          name: values.name,
          cover: values.cover || 'default_cover.jpg',
          productGroup: values.productGroup,
          summary: values.summary || '',
          sort: values.sort || data.length + 1,
          status: values.status,
        };
        setData((prev) => [...prev, newRoom]);
      }
      setModalVisible(false);
    });
  };

  const toggleStatus = (record) => {
    Modal.confirm({
      title: record.status === '启用' ? '确认停用' : '确认启用',
      content: `确定要${record.status === '启用' ? '停用' : '启用'}直播间「${record.name}」吗？`,
      onOk: () => {
        setData((prev) =>
          prev.map((item) =>
            item.key === record.key
              ? { ...item, status: record.status === '启用' ? '停用' : '启用' }
              : item
          )
        );
      },
    });
  };

  const columns = [
    { title: '直播间编码', dataIndex: 'code', width: 120 },
    { title: '名称', dataIndex: 'name', width: 140, render: (v) => <strong>{v}</strong> },
    {
      title: '封面', dataIndex: 'cover', width: 100,
      render: (v) => (
        <div style={{ width: 60, height: 34, background: '#e8e8e8', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#999' }}>
          {v}
        </div>
      ),
    },
    { title: '产品服务组', dataIndex: 'productGroup', width: 120 },
    { title: '简介', dataIndex: 'summary', ellipsis: true },
    { title: '排序', dataIndex: 'sort', width: 60 },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (v) => <Tag color={statusMap[v]}>{v}</Tag>,
    },
    {
      title: '操作', width: 220,
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => openEditModal(record)}>
            编辑
          </Button>
          <Button
            type="link" size="small"
            icon={<StopOutlined />}
            danger={record.status === '启用'}
            onClick={() => toggleStatus(record)}
          >
            {record.status === '启用' ? '停用' : '启用'}
          </Button>
          <Button type="link" size="small" icon={<LinkOutlined />}
            onClick={() => nav('/live-session-list')}>
            关联场次
          </Button>
        </Space>
      ),
    },
  ];

  const tabItems = [
    { key: 'room', label: '直播间管理' },
    { key: 'session', label: '直播场次' },
    { key: 'comment', label: '评论审核' },
    { key: 'ad', label: '广告管理' },
    { key: 'stat', label: '数据统计' },
  ];

  const handleTabChange = (key) => {
    if (key === 'session') {
      nav('/live-session-list');
    }
  };

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">直播间管理</h1>
        <Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal}>
            新增直播间
          </Button>
        </Space>
      </div>

      <Tabs defaultActiveKey="room" items={tabItems} onTabClick={handleTabChange} />

      <div className="filter-bar">
        <Input
          placeholder="搜索直播间名称/编码"
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          allowClear
        />
        <Select
          placeholder="状态筛选"
          value={statusFilter}
          onChange={setStatusFilter}
          allowClear
        >
          <Option value="启用">启用</Option>
          <Option value="停用">停用</Option>
        </Select>
        <Select
          placeholder="产品服务组"
          value={groupFilter}
          onChange={setGroupFilter}
          allowClear
        >
          {productGroupOptions.map((g) => (
            <Option key={g} value={g}>{g}</Option>
          ))}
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

      <Modal
        title={editingRoom ? '编辑直播间' : '新增直播间'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={handleSave}
        width={560}
        destroyOnClose
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="name" label="直播间名称" rules={[{ required: true, message: '请输入直播间名称' }]}>
            <Input placeholder="请输入直播间名称" />
          </Form.Item>
          <Form.Item name="code" label="编码" rules={[{ required: true, message: '请输入编码' }]}>
            <Input placeholder="如 LR007" disabled={!!editingRoom} />
          </Form.Item>
          <Form.Item name="cover" label="封面">
            <Input placeholder="请输入封面图片URL" />
          </Form.Item>
          <Form.Item name="productGroup" label="产品服务组" rules={[{ required: true, message: '请选择产品服务组' }]}>
            <Select placeholder="请选择产品服务组">
              {productGroupOptions.map((g) => (
                <Option key={g} value={g}>{g}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="sort" label="排序">
            <Input type="number" placeholder="排序数字，越小越靠前" />
          </Form.Item>
          <Form.Item name="summary" label="简介">
            <TextArea rows={3} placeholder="请输入直播间简介" />
          </Form.Item>
          <Form.Item name="status" label="状态" rules={[{ required: true, message: '请选择状态' }]}>
            <Select>
              <Option value="启用">启用</Option>
              <Option value="停用">停用</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
