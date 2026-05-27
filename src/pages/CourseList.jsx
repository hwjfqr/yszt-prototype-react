import { useState } from 'react';
import { Table, Tag, Button, Card, Space, Checkbox } from 'antd';
import { PlusOutlined, EditOutlined, ArrowUpOutlined, ArrowDownOutlined, DeleteOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const courseCols = [
  {
    title: '课程名称',
    dataIndex: 'name',
    width: 180,
    render: (text) => <strong>{text}</strong>,
  },
  {
    title: '封面',
    dataIndex: 'cover',
    width: 100,
    render: (v) => (
      <div style={{ width: 60, height: 40, background: '#f0f2f5', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#999' }}>
        {v}
      </div>
    ),
  },
  { title: '简介', dataIndex: 'desc', ellipsis: true },
  { title: '关联老师', dataIndex: 'teacher', width: 100 },
  { title: '产品服务组', dataIndex: 'productGroup', width: 120 },
  { title: '课时数', dataIndex: 'lessonCount', width: 80 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    render: (v) => <Tag color={v === '已上架' ? 'green' : 'default'}>{v}</Tag>,
  },
  {
    title: '操作',
    dataIndex: 'action',
    width: 240,
    render: (_, record) => (
      <Space size="small">
        <Button type="link" size="small">课时编排</Button>
        <Button type="link" size="small">编辑</Button>
        <Button type="link" size="small" danger={record.status === '已上架'}>
          {record.status === '已上架' ? '下架' : '上架'}
        </Button>
      </Space>
    ),
  },
];

const courseData = [
  { key: '1', name: 'K线基础入门', cover: 'K线封面', desc: '从零开始学习K线图基础知识，掌握技术分析的核心工具', teacher: '王老师', productGroup: 'A股掘金服务组', lessonCount: 8, status: '已上架' },
  { key: '2', name: '趋势交易实战', cover: '趋势封面', desc: '深入讲解趋势交易策略，结合实战案例帮助投资者把握趋势行情', teacher: '李老师', productGroup: '趋势交易服务组', lessonCount: 12, status: '已上架' },
  { key: '3', name: '价值投资入门', cover: '价值封面', desc: '系统学习价值投资理念与方法，学会从基本面分析公司价值', teacher: '陈老师', productGroup: '价值投资服务组', lessonCount: 6, status: '草稿' },
  { key: '4', name: '短线操作技巧', cover: '短线封面', desc: '短线交易实战技巧全解析，适合活跃交易者快速提升操作水平', teacher: '赵老师', productGroup: '新手入门服务组', lessonCount: 10, status: '已上架' },
];

const chapter1Lessons = [
  { key: '1-1', title: '什么是K线图', type: '视频', ref: 'K线基础.mp4', duration: '15:30', status: '已发布' },
  { key: '1-2', title: 'K线基本形态', type: '图文', ref: 'K线形态讲义', duration: '12:00', status: '已发布' },
  { key: '1-3', title: '单根K线解读', type: '视频', ref: '单根K线.mp4', duration: '18:20', status: '已发布' },
];

const chapter2Lessons = [
  { key: '2-1', title: 'K线组合形态（上）', type: '视频', ref: '组合形态上.mp4', duration: '20:10', status: '已发布' },
  { key: '2-2', title: 'K线组合形态（下）', type: '图文', ref: '组合形态下讲义', duration: '16:45', status: '已发布' },
  { key: '2-3', title: '实战K线分析案例', type: '直播回放', ref: '案例回放.mp4', duration: '25:00', status: '已发布' },
];

const lessonTableCols = [
  { title: '课时标题', dataIndex: 'title', render: (v) => <strong>{v}</strong> },
  { title: '类型', dataIndex: 'type', width: 80, render: (v) => <Tag>{v}</Tag> },
  { title: '引用内容', dataIndex: 'ref', width: 160, ellipsis: true },
  { title: '时长', dataIndex: 'duration', width: 80 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 80,
    render: (v) => <Tag color={v === '已发布' ? 'green' : 'default'}>{v}</Tag>,
  },
  {
    title: '操作',
    dataIndex: 'action',
    width: 140,
    render: () => (
      <Space size="small">
        <Button type="link" size="small">编辑</Button>
        <Button type="link" size="small" danger>删除</Button>
      </Space>
    ),
  },
];

export default function CourseList() {
  const nav = useNavigate();
  const [chapterEnabled, setChapterEnabled] = useState(true);

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">课程管理</h1>
        <Space>
          <Button type="primary" icon={<PlusOutlined />}>新建课程</Button>
        </Space>
      </div>

      <Table columns={courseCols} dataSource={courseData} rowKey="key" pagination={false} style={{ marginBottom: 24 }} />

      <Card
        title={
          <Space>
            <Checkbox checked={chapterEnabled} onChange={(e) => setChapterEnabled(e.target.checked)}>启用章节</Checkbox>
            <Button type="primary" size="small" icon={<PlusOutlined />}>+新增章节</Button>
            <Button size="small" icon={<PlusOutlined />}>+新增课时</Button>
          </Space>
        }
        size="small"
      >
        <div style={{ marginBottom: 16 }}>
          <strong style={{ fontSize: 15 }}>课时编排 - K线基础入门</strong>
        </div>

        {/* 第1章 */}
        <div style={{ border: '1px solid #d9d9d9', borderRadius: 6, padding: 12, marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Space>
              <strong>第1章 - K线基础概念</strong>
              <Tag>3课时</Tag>
            </Space>
            <Space size="small">
              <Button size="small" icon={<EditOutlined />}>编辑</Button>
              <Button size="small" icon={<ArrowUpOutlined />}>上移</Button>
              <Button size="small" icon={<ArrowDownOutlined />}>下移</Button>
              <Button size="small" icon={<PlusOutlined />}>+课时</Button>
              <Button size="small" danger icon={<DeleteOutlined />}>删除</Button>
            </Space>
          </div>
          <Table
            columns={lessonTableCols}
            dataSource={chapter1Lessons}
            rowKey="key"
            pagination={false}
            size="small"
            showHeader={false}
          />
        </div>

        {/* 第2章 */}
        <div style={{ border: '1px solid #d9d9d9', borderRadius: 6, padding: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Space>
              <strong>第2章 - K线组合形态</strong>
              <Tag>3课时</Tag>
            </Space>
            <Space size="small">
              <Button size="small" icon={<EditOutlined />}>编辑</Button>
              <Button size="small" icon={<ArrowUpOutlined />}>上移</Button>
              <Button size="small" icon={<ArrowDownOutlined />}>下移</Button>
              <Button size="small" icon={<PlusOutlined />}>+课时</Button>
              <Button size="small" danger icon={<DeleteOutlined />}>删除</Button>
            </Space>
          </div>
          <Table
            columns={lessonTableCols}
            dataSource={chapter2Lessons}
            rowKey="key"
            pagination={false}
            size="small"
            showHeader={false}
          />
        </div>
      </Card>
    </>
  );
}
