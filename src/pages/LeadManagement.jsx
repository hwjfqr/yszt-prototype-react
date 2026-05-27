import { useState } from 'react';
import {
  Table, Tag, Button, Card, Select, Input, Space, Row, Col, Tabs,
} from 'antd';
import { SearchOutlined, ExportOutlined, UserSwitchOutlined, EyeOutlined, PhoneOutlined, CheckOutlined, IdcardOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const leadCols = [
  {
    title: '客户姓名',
    dataIndex: 'name',
    width: 100,
    render: (text) => <strong>{text}</strong>,
  },
  { title: '手机号', dataIndex: 'phone', width: 130 },
  { title: '来源渠道', dataIndex: 'source', width: 100 },
  { title: '意向产品', dataIndex: 'product', width: 130 },
  {
    title: '意向程度',
    dataIndex: 'intentLevel',
    width: 90,
    render: (v) => {
      const colorMap = { '高意向': 'red', '一般': 'blue', '低意向': 'default', '已成交': 'green' };
      return <Tag color={colorMap[v] || 'default'}>{v}</Tag>;
    },
  },
  { title: '分配销售', dataIndex: 'sales', width: 100 },
  { title: '最近跟进', dataIndex: 'lastFollow', width: 110 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    render: (v) => {
      const colorMap = { '跟进中': 'blue', '已签约': 'green', '待分配': 'orange', '已流失': 'default' };
      return <Tag color={colorMap[v] || 'default'}>{v}</Tag>;
    },
  },
  {
    title: '操作',
    dataIndex: 'action',
    width: 300,
    render: (_, record) => (
      <Space size="small">
        {record.status === '待分配' && (
          <Button type="primary" size="small" icon={<UserSwitchOutlined />}>分配销售</Button>
        )}
        <Button type="link" size="small" icon={<EyeOutlined />}>详情</Button>
        <Button type="link" size="small" icon={<PhoneOutlined />}>跟进</Button>
        {record.status !== '已签约' && record.status !== '已流失' && (
          <Button type="link" size="small" icon={<CheckOutlined />}>转签约</Button>
        )}
        <Button type="link" size="small" icon={<IdcardOutlined />}>档案</Button>
      </Space>
    ),
  },
];

const leadData = [
  { key: '1', name: '张三', phone: '138****1234', source: '广告投放', product: '越声智投VIP', intentLevel: '高意向', sales: '销售A', lastFollow: '2026-05-27', status: '跟进中' },
  { key: '2', name: '李四', phone: '139****5678', source: '活动推广', product: '越声智投入门版', intentLevel: '一般', sales: '销售B', lastFollow: '2026-05-26', status: '跟进中' },
  { key: '3', name: '王五', phone: '136****9012', source: '转介绍', product: '越声智投VIP', intentLevel: '已成交', sales: '销售A', lastFollow: '2026-05-20', status: '已签约' },
  { key: '4', name: '赵六', phone: '137****3456', source: '自然流量', product: '越声智投专业版', intentLevel: '高意向', sales: '-', lastFollow: '-', status: '待分配' },
  { key: '5', name: '钱七', phone: '135****7890', source: '广告投放', product: '越声智投入门版', intentLevel: '低意向', sales: '销售C', lastFollow: '2026-05-10', status: '已流失' },
];

const tabItems = [
  { key: 'pool', label: '线索池' },
  { key: 'customer', label: '客户列表' },
  { key: 'profile', label: '客户档案' },
  { key: 'follow', label: '跟进记录' },
];

export default function LeadManagement() {
  const nav = useNavigate();
  const [activeTab, setActiveTab] = useState('pool');

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">线索资源与客户归属</h1>
        <Space>
          <Button type="primary" icon={<UserSwitchOutlined />}>导入线索</Button>
        </Space>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} style={{ marginBottom: 16 }} />

      <Row gutter={16} style={{ marginBottom: 20 }}>
        {[
          { label: '线索总数', value: 1247, color: '#1890ff' },
          { label: '待分配', value: 89, color: '#fa8c16' },
          { label: '跟进中', value: 256, color: '#1890ff' },
          { label: '已签约', value: 428, color: '#52c41a' },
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
            placeholder="搜索客户姓名或手机号"
            prefix={<SearchOutlined />}
            style={{ width: 240 }}
            allowClear
          />
          <Select
            placeholder="状态"
            style={{ width: 130 }}
            allowClear
            options={[
              { label: '全部状态', value: '' },
              { label: '待分配', value: '待分配' },
              { label: '跟进中', value: '跟进中' },
              { label: '已签约', value: '已签约' },
              { label: '已流失', value: '已流失' },
            ]}
          />
          <Select
            placeholder="来源渠道"
            style={{ width: 140 }}
            allowClear
            options={[
              { label: '全部渠道', value: '' },
              { label: '广告投放', value: '广告投放' },
              { label: '活动推广', value: '活动推广' },
              { label: '转介绍', value: '转介绍' },
              { label: '自然流量', value: '自然流量' },
            ]}
          />
          <Select
            placeholder="销售"
            style={{ width: 120 }}
            allowClear
            options={[
              { label: '全部', value: '' },
              { label: '销售A', value: '销售A' },
              { label: '销售B', value: '销售B' },
              { label: '销售C', value: '销售C' },
            ]}
          />
        </Space>
        <Button icon={<ExportOutlined />}>导出报表</Button>
      </div>

      <Table
        columns={leadCols}
        dataSource={leadData}
        rowKey="key"
        pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `共 ${total} 条` }}
      />
    </>
  );
}
