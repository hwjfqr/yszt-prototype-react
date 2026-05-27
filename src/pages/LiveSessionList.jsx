import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Tag, Button, Card, Select, Input, Space, Modal, Form, DatePicker, Steps } from 'antd';
import { PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined, ArrowLeftOutlined } from '@ant-design/icons';

const { Option } = Select;
const { TextArea } = Input;
const { RangePicker } = DatePicker;

const initialData = [
  {
    key: '1', id: 'SS001',
    title: '早盘策略分享',
    room: 'A股掘金室',
    teacher: '王老师',
    startTime: '2026-05-27 09:00',
    endTime: '2026-05-27 10:00',
    sessionStatus: '直播中',
    reviewStatus: '已审核',
    shelfStatus: '已上架',
    productGroup: '掘金会员',
    description: '每日早盘策略分享，结合隔夜美股、期货及消息面解读，制定当日操作策略。',
  },
  {
    key: '2', id: 'SS002',
    title: '午间盘中解读',
    room: '趋势交易厅',
    teacher: '李老师',
    startTime: '2026-05-27 12:00',
    endTime: '2026-05-27 13:00',
    sessionStatus: '未开始',
    reviewStatus: '待审核',
    shelfStatus: '待上架',
    productGroup: '趋势大师',
    description: '午间盘中热点解读，分析上午盘面走势，展望下午操作方向。',
  },
  {
    key: '3', id: 'SS003',
    title: '半导体深度分析',
    room: '价值投资室',
    teacher: '陈老师',
    startTime: '2026-05-26 14:00',
    endTime: '2026-05-26 15:00',
    sessionStatus: '已结束',
    reviewStatus: '已审核',
    shelfStatus: '已上架',
    productGroup: '价值精选',
    description: '半导体产业链深度分析，从上游设备材料到下游封装测试，全面梳理投资机会。',
  },
  {
    key: '4', id: 'SS004',
    title: '收评与展望',
    room: '新手学堂',
    teacher: '赵老师',
    startTime: '2026-05-27 15:30',
    endTime: '2026-05-27 16:30',
    sessionStatus: '未开始',
    reviewStatus: '已审核',
    shelfStatus: '已上架',
    productGroup: '基础会员',
    description: '收盘后复盘总结，分析当日市场走势，展望明日行情。',
  },
  {
    key: '5', id: 'SS005',
    title: 'K线基础教学',
    room: '新手学堂',
    teacher: '赵老师',
    startTime: '2026-05-27 19:00',
    endTime: '2026-05-27 20:00',
    sessionStatus: '未开始',
    reviewStatus: '草稿',
    shelfStatus: '待上架',
    productGroup: '基础会员',
    description: '从零开始学习K线形态，掌握技术分析基础。',
  },
  {
    key: '6', id: 'SS006',
    title: 'AI芯片赛道分析',
    room: '量化策略室',
    teacher: '周老师',
    startTime: '2026-05-28 14:00',
    endTime: '2026-05-28 15:00',
    sessionStatus: '未开始',
    reviewStatus: '审核不通过',
    shelfStatus: '待上架',
    productGroup: '量化智投',
    description: 'AI芯片产业链全景分析，聚焦算力芯片、存储芯片及光通信。',
  },
];

const sessionStatusMap = { '直播中': 'green', '未开始': 'blue', '已结束': 'default' };
const reviewStatusMap = { '已审核': 'green', '待审核': 'orange', '草稿': 'default', '审核不通过': 'red' };
const shelfStatusMap = { '已上架': 'green', '待上架': 'orange' };

const roomOptions = ['A股掘金室', '趋势交易厅', '价值投资室', '新手学堂', '热点追击室', '量化策略室'];
const teacherOptions = ['王老师', '李老师', '陈老师', '赵老师', '周老师'];

const detailData = {
  key: '1', id: 'SS001',
  title: '早盘策略分享',
  room: 'A股掘金室',
  teacher: '王老师',
  startTime: '2026-05-27 09:00',
  endTime: '2026-05-27 10:00',
  sessionStatus: '直播中',
  reviewStatus: '已审核',
  shelfStatus: '已上架',
  productGroup: '掘金会员',
  description: '每日早盘策略分享，结合隔夜美股、期货及消息面解读，制定当日操作策略。重点关注A股主要指数开盘情况、强势板块轮动及个股异动。',
  cover: 'session_cover_001.jpg',
};

export default function LiveSessionList() {
  const nav = useNavigate();
  const [data] = useState(initialData);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [sessionStatusFilter, setSessionStatusFilter] = useState(undefined);
  const [reviewStatusFilter, setReviewStatusFilter] = useState(undefined);

  const filteredData = data.filter((item) => {
    const matchSearch = !searchText || item.title.includes(searchText) || item.id.includes(searchText);
    const matchSession = !sessionStatusFilter || item.sessionStatus === sessionStatusFilter;
    const matchReview = !reviewStatusFilter || item.reviewStatus === reviewStatusFilter;
    return matchSearch && matchSession && matchReview;
  });

  const openAddModal = () => {
    form.resetFields();
    setModalVisible(true);
  };

  const handleSave = () => {
    form.validateFields().then(() => {
      setModalVisible(false);
    });
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 80 },
    { title: '直播标题', dataIndex: 'title', width: 180, render: (v) => <strong>{v}</strong> },
    { title: '直播间', dataIndex: 'room', width: 120 },
    { title: '老师', dataIndex: 'teacher', width: 80 },
    { title: '开始时间', dataIndex: 'startTime', width: 150 },
    { title: '结束时间', dataIndex: 'endTime', width: 150 },
    {
      title: '场次状态', dataIndex: 'sessionStatus', width: 90,
      render: (v) => <Tag color={sessionStatusMap[v]}>{v}</Tag>,
    },
    {
      title: '审核状态', dataIndex: 'reviewStatus', width: 110,
      render: (v) => <Tag color={reviewStatusMap[v]}>{v}</Tag>,
    },
    {
      title: '上架状态', dataIndex: 'shelfStatus', width: 90,
      render: (v) => <Tag color={shelfStatusMap[v]}>{v}</Tag>,
    },
    {
      title: '操作', width: 120,
      render: () => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />}>查看</Button>
          <Button type="link" size="small" icon={<EditOutlined />}>编辑</Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">直播场次管理</h1>
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={() => nav('/live-room-list')}>
            返回直播间
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal}>
            新增场次
          </Button>
        </Space>
      </div>

      <div className="filter-bar">
        <Input
          placeholder="搜索标题/ID"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          allowClear
          style={{ width: 200 }}
        />
        <Select
          placeholder="场次状态"
          value={sessionStatusFilter}
          onChange={setSessionStatusFilter}
          allowClear
          style={{ width: 140 }}
        >
          <Option value="直播中">直播中</Option>
          <Option value="未开始">未开始</Option>
          <Option value="已结束">已结束</Option>
        </Select>
        <Select
          placeholder="审核状态"
          value={reviewStatusFilter}
          onChange={setReviewStatusFilter}
          allowClear
          style={{ width: 140 }}
        >
          <Option value="已审核">已审核</Option>
          <Option value="待审核">待审核</Option>
          <Option value="草稿">草稿</Option>
          <Option value="审核不通过">审核不通过</Option>
        </Select>
      </div>

      <Card size="small" title="场次列表">
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="key"
          pagination={{ pageSize: 10, showTotal: (t) => `共 ${t} 条` }}
          size="middle"
        />
      </Card>

      <Card title="场次详情" style={{ marginTop: 16 }}>
        <div className="detail-grid" style={{ marginBottom: 20 }}>
          <div className="detail-item">
            <span className="detail-label">直播标题</span>
            <strong>{detailData.title}</strong>
          </div>
          <div className="detail-item">
            <span className="detail-label">直播间</span>
            <span>{detailData.room}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">老师</span>
            <span>{detailData.teacher}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">产品服务组</span>
            <span>{detailData.productGroup}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">开始时间</span>
            <span>{detailData.startTime}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">结束时间</span>
            <span>{detailData.endTime}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">场次状态</span>
            <Tag color="green">{detailData.sessionStatus}</Tag>
          </div>
          <div className="detail-item">
            <span className="detail-label">封面</span>
            <span>{detailData.cover}</span>
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 600, marginBottom: 12, fontSize: 14 }}>审核流程</div>
          <Steps
            size="small"
            current={1}
            items={[
              { title: '提交审核' },
              { title: '一审通过', status: 'finish' },
              { title: '二审通过', status: 'process' },
              { title: '上架完成' },
            ]}
          />
        </div>

        <div>
          <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 14 }}>直播描述</div>
          <p style={{ color: '#666', lineHeight: 1.8 }}>{detailData.description}</p>
        </div>
      </Card>

      <Modal
        title="新增直播场次"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={handleSave}
        width={600}
        destroyOnClose
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="title" label="标题" rules={[{ required: true, message: '请输入直播标题' }]}>
            <Input placeholder="请输入直播标题" />
          </Form.Item>
          <Form.Item name="room" label="直播间" rules={[{ required: true, message: '请选择直播间' }]}>
            <Select placeholder="请选择直播间">
              {roomOptions.map((r) => (
                <Option key={r} value={r}>{r}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="teacher" label="老师" rules={[{ required: true, message: '请选择老师' }]}>
            <Select placeholder="请选择老师">
              {teacherOptions.map((t) => (
                <Option key={t} value={t}>{t}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="cover" label="封面">
            <Input placeholder="请输入封面图片URL" />
          </Form.Item>
          <Form.Item name="timeRange" label="开始/结束时间" rules={[{ required: true, message: '请选择时间范围' }]}>
            <RangePicker showTime format="YYYY-MM-DD HH:mm" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <TextArea rows={4} placeholder="请输入直播描述" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
