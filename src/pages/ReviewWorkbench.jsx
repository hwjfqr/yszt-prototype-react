import { useState } from 'react';
import { Table, Tag, Button, Card, Select, Input, Space, Row, Col, Checkbox } from 'antd';
import { SearchOutlined, ExportOutlined, CheckOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const reviewData = [
  { key: '1', type: '资讯', title: '半导体行业周报', submitter: '李运营', submitTime: '2026-05-27 10:00', auditNode: '待二审', column: '半导体专栏', status: 'pending2' },
  { key: '2', type: '资讯', title: '午间盘中解读', submitter: '王老师', submitTime: '2026-05-27 09:15', auditNode: '待审核', column: '午评栏目', status: 'pending' },
  { key: '3', type: '资讯', title: 'AI大模型产业链深度', submitter: '赵编辑', submitTime: '2026-05-26 16:30', auditNode: '待一审', column: 'AI专栏', status: 'pending1' },
  { key: '4', type: '素材', title: '新能源投资策略图', submitter: '赵编辑', submitTime: '2026-05-26 14:00', auditNode: '待一审', column: '新能源专栏', status: 'pending1' },
  { key: '5', type: '直播', title: 'A股掘金室-午评', submitter: '王老师', submitTime: '2026-05-27 11:30', auditNode: '待一审', column: 'A股掘金室', status: 'pending1' },
  { key: '6', type: '资讯', title: '医药生物板块估值分析', submitter: '李运营', submitTime: '2026-05-25 15:00', auditNode: '审核不通过', column: '医药专栏', status: 'rejected' },
  { key: '7', type: '素材', title: 'AI芯片赛道分析', submitter: '赵编辑', submitTime: '2026-05-25 10:00', auditNode: '审核通过', column: 'AI专栏', status: 'approved' },
];

const typeTagColors = {
  '资讯': 'blue',
  '素材': 'purple',
  '直播': 'volcano',
};

const nodeTagColors = {
  '待一审': 'orange',
  '待二审': 'orange',
  '待审核': 'orange',
  '审核通过': 'green',
  '审核不通过': 'red',
};

export default function ReviewWorkbench() {
  const nav = useNavigate();
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  const cols = [
    {
      title: '',
      dataIndex: 'checkbox',
      width: 42,
      render: () => <Checkbox />,
    },
    {
      title: '类型',
      dataIndex: 'type',
      width: 80,
      render: (v) => <Tag color={typeTagColors[v] || 'default'}>{v}</Tag>,
    },
    {
      title: '标题',
      dataIndex: 'title',
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: '提交人',
      dataIndex: 'submitter',
      width: 100,
    },
    {
      title: '提交时间',
      dataIndex: 'submitTime',
      width: 160,
    },
    {
      title: '审核节点',
      dataIndex: 'auditNode',
      width: 110,
      render: (v) => <Tag color={nodeTagColors[v] || 'default'}>{v}</Tag>,
    },
    {
      title: '栏目/直播间',
      dataIndex: 'column',
      width: 140,
    },
    {
      title: '操作',
      dataIndex: 'action',
      width: 100,
      render: (_, record) => (
        <Button
          type="primary"
          size="small"
          disabled={record.status === 'approved' || record.status === 'rejected'}
          onClick={() => nav('/review-detail')}
        >
          审核
        </Button>
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys) => setSelectedRowKeys(keys),
    getCheckboxProps: (record) => ({
      disabled: record.status === 'approved' || record.status === 'rejected',
    }),
  };

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">审核工作台</h1>
        <Space>
          <Button>刷新</Button>
        </Space>
      </div>

      <Row gutter={16} style={{ marginBottom: 20 }}>
        {[
          { label: '待一审', value: 5, color: '#fa8c16' },
          { label: '待二审', value: 3, color: '#fa8c16' },
          { label: '今日审核', value: 18, color: '#1890ff' },
          { label: '审核通过率', value: '82%', color: '#52c41a' },
        ].map((s, i) => (
          <Col span={6} key={i}>
            <Card size="small">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            </Card>
          </Col>
        ))}
      </Row>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
        <Space wrap>
          <Input
            placeholder="搜索标题或提交人"
            prefix={<SearchOutlined />}
            style={{ width: 220 }}
            allowClear
          />
          <Select
            placeholder="内容类型"
            style={{ width: 130 }}
            allowClear
            options={[
              { label: '全部类型', value: '' },
              { label: '资讯', value: '资讯' },
              { label: '素材', value: '素材' },
              { label: '直播', value: '直播' },
            ]}
          />
          <Select
            placeholder="审核节点"
            style={{ width: 140 }}
            allowClear
            options={[
              { label: '全部节点', value: '' },
              { label: '待一审', value: 'pending1' },
              { label: '待二审', value: 'pending2' },
              { label: '待审核', value: 'pending' },
              { label: '审核通过', value: 'approved' },
              { label: '审核不通过', value: 'rejected' },
            ]}
          />
          <Select
            placeholder="提交人"
            style={{ width: 130 }}
            allowClear
            options={[
              { label: '全部', value: '' },
              { label: '李运营', value: '李运营' },
              { label: '王老师', value: '王老师' },
              { label: '赵编辑', value: '赵编辑' },
            ]}
          />
        </Space>
        <Space>
          <Button icon={<CheckOutlined />} onClick={() => setSelectedRowKeys([])}>批量审核通过</Button>
          <Button icon={<ExportOutlined />}>导出</Button>
        </Space>
      </div>

      <Table
        rowSelection={rowSelection}
        columns={cols}
        dataSource={reviewData}
        rowKey="key"
        pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `共 ${total} 条` }}
      />
    </>
  );
}
