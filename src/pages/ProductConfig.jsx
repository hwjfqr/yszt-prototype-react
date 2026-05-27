import { useState } from 'react';
import {
  Table, Tag, Button, Card, Select, Space, Tabs, Modal, Form, Input, Row, Col, Avatar,
} from 'antd';
import { PlusOutlined, EditOutlined, EyeOutlined, PauseCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { TextArea } = Input;

const productCols = [
  { title: '编码', dataIndex: 'code', width: 100 },
  {
    title: '服务组名称',
    dataIndex: 'name',
    render: (text) => <strong>{text}</strong>,
  },
  { title: '所属产品', dataIndex: 'product', width: 120 },
  {
    title: '主服务老师',
    dataIndex: 'teacher',
    width: 140,
    render: (v) => (
      <Space>
        <Avatar size="small" style={{ backgroundColor: '#1890ff' }}>{v.charAt(0)}</Avatar>
        <span>{v}</span>
      </Space>
    ),
  },
  { title: '服务场景', dataIndex: 'scene', width: 120 },
  { title: '用户数', dataIndex: 'userCount', width: 80 },
  { title: '排序', dataIndex: 'sort', width: 60 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 80,
    render: (v) => <Tag color={v === '启用' ? 'green' : 'red'}>{v}</Tag>,
  },
  {
    title: '操作',
    dataIndex: 'action',
    width: 220,
    render: () => (
      <Space size="small">
        <Button type="link" size="small">编辑</Button>
        <Button type="link" size="small">查看内容</Button>
        <Button type="link" size="small" danger>停用</Button>
      </Space>
    ),
  },
];

const productData = [
  { key: '1', code: 'SG001', name: 'A股掘金服务组', product: '越声智投VIP', teacher: '王老师', scene: '短线交易', userCount: 326, sort: 1, status: '启用' },
  { key: '2', code: 'SG002', name: '趋势交易服务组', product: '越声智投VIP', teacher: '李老师', scene: '趋势跟踪', userCount: 218, sort: 2, status: '启用' },
  { key: '3', code: 'SG003', name: '价值投资服务组', product: '越声智投VIP', teacher: '陈老师', scene: '长线价值', userCount: 165, sort: 3, status: '启用' },
  { key: '4', code: 'SG004', name: '新手入门服务组', product: '越声智投入门版', teacher: '赵老师', scene: '新手教学', userCount: 538, sort: 4, status: '启用' },
];

const relatedContentData = [
  { key: 'r1', type: '资讯', title: '半导体行业周报', status: '已发布', publishTime: '2026-05-27' },
  { key: 'r2', type: '直播', title: '早盘策略分享-科技股机会', status: '已结束', publishTime: '2026-05-27' },
  { key: 'r3', type: '课程', title: 'K线基础入门', status: '已上架', publishTime: '2026-05-20' },
  { key: 'r4', type: '资讯', title: 'AI大模型产业链深度', status: '审核中', publishTime: '-' },
];

const relatedCols = [
  {
    title: '类型',
    dataIndex: 'type',
    width: 80,
    render: (v) => (
      <Tag color={v === '资讯' ? 'blue' : v === '直播' ? 'volcano' : 'purple'}>{v}</Tag>
    ),
  },
  { title: '标题', dataIndex: 'title', render: (v) => <strong>{v}</strong> },
  {
    title: '状态',
    dataIndex: 'status',
    width: 100,
    render: (v) => <Tag color={v === '已发布' || v === '已上架' ? 'green' : v === '已结束' ? 'default' : 'orange'}>{v}</Tag>,
  },
  { title: '发布时间', dataIndex: 'publishTime', width: 120 },
];

export default function ProductConfig() {
  const nav = useNavigate();
  const [activeTab, setActiveTab] = useState('group');
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [form] = Form.useForm();

  const tabItems = [
    { key: 'group', label: '产品服务组' },
    { key: 'overview', label: '关联内容总览' },
    { key: 'log', label: '操作日志' },
  ];

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">产品配置</h1>
        <Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setAddModalOpen(true)}>新增服务组</Button>
        </Space>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} style={{ marginBottom: 16 }} />

      <Table columns={productCols} dataSource={productData} rowKey="key" pagination={false} style={{ marginBottom: 24 }} />

      <Card title="服务组详情 - A股掘金服务组" size="small" extra={<Space><Button size="small" icon={<EditOutlined />}>编辑</Button></Space>}>
        <Row gutter={24} style={{ marginBottom: 20 }}>
          <Col span={12}>
            <div style={{ marginBottom: 8, fontWeight: 500 }}>基本信息</div>
            <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '6px 12px', fontSize: 13 }}>
              <span style={{ color: '#999' }}>编码</span><span>SG001</span>
              <span style={{ color: '#999' }}>所属产品</span><span>越声智投VIP</span>
              <span style={{ color: '#999' }}>服务组名称</span><span>A股掘金服务组</span>
              <span style={{ color: '#999' }}>主服务老师</span><span><Avatar size="small" style={{ backgroundColor: '#1890ff' }}>王</Avatar> 王老师</span>
              <span style={{ color: '#999' }}>客户阶段</span><span>活跃交易用户</span>
              <span style={{ color: '#999' }}>服务场景</span><span><Tag>短线交易</Tag></span>
              <span style={{ color: '#999' }}>用户数</span><span>326人</span>
              <span style={{ color: '#999' }}>状态</span><span><Tag color="green">启用</Tag></span>
            </div>
          </Col>
          <Col span={12}>
            <div style={{ marginBottom: 8, fontWeight: 500 }}>投资偏好</div>
            <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '6px 12px', fontSize: 13 }}>
              <span style={{ color: '#999' }}>投资方向</span><span>科技成长股</span>
              <span style={{ color: '#999' }}>投资周期</span><span>短线（1-30天）</span>
              <span style={{ color: '#999' }}>投资风格</span><span>趋势交易、事件驱动</span>
              <span style={{ color: '#999' }}>风险等级</span><span><Tag color="orange">中高风险</Tag></span>
            </div>
            <div style={{ marginTop: 16 }}>
              <div style={{ marginBottom: 8, fontWeight: 500 }}>服务说明</div>
              <p style={{ color: '#666', fontSize: 13, margin: 0, lineHeight: 1.8 }}>
                面向活跃交易的短线投资者，提供每日大盘解读、热点板块分析、个股机会挖掘及盘中实时策略推送。
                每周发布策略周报，不定期举办线上直播交流会。
              </p>
            </div>
          </Col>
        </Row>

        <div style={{ marginBottom: 8, fontWeight: 500 }}>关联内容概览</div>
        <Table columns={relatedCols} dataSource={relatedContentData} rowKey="key" pagination={false} size="small" />
      </Card>

      <Modal
        title="新增产品服务组"
        open={addModalOpen}
        onCancel={() => setAddModalOpen(false)}
        onOk={() => { form.submit(); }}
        width={640}
      >
        <Form form={form} layout="vertical" onFinish={(values) => { console.log(values); setAddModalOpen(false); }}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="编码" name="code" rules={[{ required: true, message: '请输入编码' }]}>
                <Input placeholder="如 SG005" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="服务组名称" name="name" rules={[{ required: true, message: '请输入名称' }]}>
                <Input placeholder="请输入服务组名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="所属产品" name="product" rules={[{ required: true, message: '请选择产品' }]}>
                <Select placeholder="请选择产品" options={[
                  { label: '越声智投VIP', value: 'vip' },
                  { label: '越声智投入门版', value: 'basic' },
                  { label: '越声智投专业版', value: 'pro' },
                ]} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="主服务老师" name="teacher" rules={[{ required: true, message: '请选择老师' }]}>
                <Select placeholder="请选择老师" options={[
                  { label: '王老师', value: '王老师' },
                  { label: '李老师', value: '李老师' },
                  { label: '陈老师', value: '陈老师' },
                  { label: '赵老师', value: '赵老师' },
                ]} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="服务场景" name="scene">
                <Select placeholder="请选择服务场景" options={[
                  { label: '短线交易', value: '短线交易' },
                  { label: '趋势跟踪', value: '趋势跟踪' },
                  { label: '长线价值', value: '长线价值' },
                  { label: '新手教学', value: '新手教学' },
                ]} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="客户阶段" name="stage">
                <Select placeholder="请选择客户阶段" options={[
                  { label: '活跃交易用户', value: 'active' },
                  { label: '潜力激活用户', value: 'potential' },
                  { label: '新手入门用户', value: 'newbie' },
                ]} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="投资方向" name="direction">
                <Input placeholder="如 科技成长股" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="投资周期" name="cycle">
                <Select placeholder="请选择投资周期" options={[
                  { label: '短线（1-30天）', value: 'short' },
                  { label: '中线（1-6个月）', value: 'mid' },
                  { label: '长线（6个月以上）', value: 'long' },
                ]} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="投资风格" name="style">
                <Select placeholder="请选择投资风格" options={[
                  { label: '趋势交易', value: 'trend' },
                  { label: '价值投资', value: 'value' },
                  { label: '事件驱动', value: 'event' },
                  { label: '量化策略', value: 'quant' },
                ]} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="风险等级" name="riskLevel">
                <Select placeholder="请选择风险等级" options={[
                  { label: '低风险', value: 'low' },
                  { label: '中风险', value: 'mid' },
                  { label: '中高风险', value: 'mid-high' },
                  { label: '高风险', value: 'high' },
                ]} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item label="排序" name="sort">
            <Input placeholder="请输入排序数字" type="number" />
          </Form.Item>
          <Form.Item label="服务说明" name="description">
            <TextArea rows={3} placeholder="请输入服务说明" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
