import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Tag, Button, Card, Select, Input, Space, Tabs } from 'antd';
import { PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';

const { Option } = Select;

const initialData = [
  {
    key: '1',
    title: '每日A股早评 0527',
    column: '早评',
    author: '王老师',
    tags: ['A股', '早评', '策略'],
    scheduled: '2026-05-27 07:00',
    status: '已发布',
    publishTime: '2026-05-27 07:00',
  },
  {
    key: '2',
    title: '半导体行业周报',
    column: '行业研究',
    author: '李分析',
    tags: ['半导体', '行业研究', '科技'],
    scheduled: '2026-05-28 09:00',
    status: '待二审',
    publishTime: '-',
  },
  {
    key: '3',
    title: '新能源投资策略分析',
    column: '策略分析',
    author: '陈策略',
    tags: ['新能源', '策略', '光伏'],
    scheduled: '-',
    status: '草稿',
    publishTime: '-',
  },
  {
    key: '4',
    title: 'AI大模型产业链深度',
    column: '行业研究',
    author: '周研究员',
    tags: ['AI', '大模型', '产业链'],
    scheduled: '2026-05-28 14:00',
    status: '待一审',
    publishTime: '-',
  },
  {
    key: '5',
    title: '市场周报',
    column: '市场复盘',
    author: '赵编辑',
    tags: ['市场复盘', '周报', '宏观'],
    scheduled: '2026-05-26 17:00',
    status: '已发布',
    publishTime: '2026-05-26 17:00',
  },
  {
    key: '6',
    title: '医药生物板块估值分析',
    column: '行业研究',
    author: '李分析',
    tags: ['医药', '生物', '估值'],
    scheduled: '2026-05-27 10:00',
    status: '审核不通过',
    publishTime: '-',
  },
];

const statusMap = {
  '已发布': 'green',
  '待一审': 'orange',
  '待二审': 'geekblue',
  '草稿': 'default',
  '审核不通过': 'red',
};

const columnOptions = ['早评', '行业研究', '策略分析', '市场复盘', '个股精研', '宏观解读'];
const teacherOptions = ['王老师', '李分析', '陈策略', '周研究员', '赵编辑'];

export default function ArticleList() {
  const nav = useNavigate();
  const [data] = useState(initialData);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState(undefined);
  const [columnFilter, setColumnFilter] = useState(undefined);
  const [teacherFilter, setTeacherFilter] = useState(undefined);

  const filteredData = data.filter((item) => {
    const matchSearch = !searchText || item.title.includes(searchText) || item.author.includes(searchText);
    const matchStatus = !statusFilter || item.status === statusFilter;
    const matchColumn = !columnFilter || item.column === columnFilter;
    const matchTeacher = !teacherFilter || item.author === teacherFilter;
    return matchSearch && matchStatus && matchColumn && matchTeacher;
  });

  const columns = [
    {
      title: '标题', dataIndex: 'title', width: 220,
      render: (v) => <strong style={{ color: '#1a56db' }}>{v}</strong>,
    },
    { title: '栏目', dataIndex: 'column', width: 100 },
    { title: '作者', dataIndex: 'author', width: 80 },
    {
      title: '标签', dataIndex: 'tags', width: 180,
      render: (tags) => (
        <Space size={4} wrap>
          {tags.map((t) => (
            <Tag key={t} color="blue">{t}</Tag>
          ))}
        </Space>
      ),
    },
    { title: '定时发布', dataIndex: 'scheduled', width: 150, render: (v) => v || '-' },
    {
      title: '状态', dataIndex: 'status', width: 100,
      render: (v) => <Tag color={statusMap[v]}>{v}</Tag>,
    },
    { title: '发布时间', dataIndex: 'publishTime', width: 150, render: (v) => v || '-' },
    {
      title: '操作', width: 160,
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />}>查看</Button>
          <Button type="link" size="small" icon={<EditOutlined />}
            onClick={() => nav('/article-edit')}>
            编辑
          </Button>
          <Button type="link" size="small" icon={<DeleteOutlined />} danger>删除</Button>
        </Space>
      ),
    },
  ];

  const tabItems = [
    { key: 'list', label: '资讯列表' },
    { key: 'new', label: '新建资讯' },
    { key: 'column', label: '栏目分类' },
    { key: 'distribute', label: '发布分发' },
    { key: 'stats', label: '统计复盘' },
  ];

  const handleTabChange = (key) => {
    if (key === 'new') {
      nav('/article-edit');
    }
  };

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">图文资讯列表</h1>
        <Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => nav('/article-edit')}>
            新建资讯
          </Button>
        </Space>
      </div>

      <Tabs defaultActiveKey="list" items={tabItems} onTabClick={handleTabChange} />

      <div className="filter-bar">
        <Input
          placeholder="搜索标题/作者"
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
          <Option value="已发布">已发布</Option>
          <Option value="待一审">待一审</Option>
          <Option value="待二审">待二审</Option>
          <Option value="草稿">草稿</Option>
          <Option value="审核不通过">审核不通过</Option>
        </Select>
        <Select
          placeholder="栏目筛选"
          value={columnFilter}
          onChange={setColumnFilter}
          allowClear
        >
          {columnOptions.map((c) => (
            <Option key={c} value={c}>{c}</Option>
          ))}
        </Select>
        <Select
          placeholder="老师筛选"
          value={teacherFilter}
          onChange={setTeacherFilter}
          allowClear
        >
          {teacherOptions.map((t) => (
            <Option key={t} value={t}>{t}</Option>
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
    </>
  );
}
