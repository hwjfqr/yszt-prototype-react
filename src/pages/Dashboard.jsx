import { Card, Table, Tag, Row, Col } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const reviewCols = [
  { title: '类型', dataIndex: 'type', width: 80 },
  { title: '标题', dataIndex: 'title' },
  { title: '提交人', dataIndex: 'submitter', width: 80 },
  { title: '提交时间', dataIndex: 'time', width: 90 },
  { title: '状态', dataIndex: 'status', width: 90, render: v => <Tag color="orange">{v}</Tag> },
];
const reviewData = [
  { type: '📰 资讯', title: '每日A股早评 0527', submitter: '李运营', time: '08:30', status: '待一审' },
  { type: '📺 直播', title: '午间盘中解读', submitter: '王老师', time: '09:15', status: '待审核' },
  { type: '📰 资讯', title: '半导体行业周报', submitter: '李运营', time: '10:00', status: '待二审' },
  { type: '📁 素材', title: '新能源投资策略图', submitter: '赵编辑', time: '10:30', status: '待审核' },
  { type: '📺 直播', title: '收评：科技股崛起', submitter: '陈老师', time: '11:00', status: '审核中' },
];
const liveCols = [
  { title: '直播间', dataIndex: 'room' }, { title: '直播标题', dataIndex: 'title' },
  { title: '老师', dataIndex: 'teacher', width: 80 }, { title: '时间', dataIndex: 'time', width: 130 },
  { title: '状态', dataIndex: 'status', width: 80, render: v => <Tag color={v==='直播中'?'green':v==='未开始'?'blue':'default'}>{v}</Tag> },
];
const liveData = [
  { room: 'A股掘金室', title: '早盘策略分享', teacher: '王老师', time: '09:00-10:00', status: '直播中' },
  { room: '趋势交易厅', title: '午间盘中解读', teacher: '李老师', time: '12:00-13:00', status: '未开始' },
  { room: '价值投资室', title: '半导体深度分析', teacher: '陈老师', time: '14:00-15:00', status: '已结束' },
  { room: 'A股掘金室', title: '收评与展望', teacher: '王老师', time: '15:30-16:30', status: '未开始' },
  { room: '新手学堂', title: 'K线基础教学', teacher: '赵老师', time: '19:00-20:00', status: '未开始' },
];

export default function Dashboard() {
  const nav = useNavigate();
  return <>
    <div className="page-header">
      <h1 className="page-title">数据看板</h1>
      <span style={{ color: '#999', fontSize: 12 }}>最后更新: 2026-05-27 14:30</span>
    </div>
    <Row gutter={16} style={{ marginBottom: 20 }}>
      {[{ label: '今日直播场次', value: '8', change: '↑ 2 场进行中', up: true },
        { label: '待审核内容', value: '12', change: '需处理', up: false },
        { label: '今日新增线索', value: '47', change: '↑ 12% vs 昨日', up: true },
        { label: '活跃客户数', value: '2,841', change: '↑ 3.2%', up: true }].map((s, i) => (
        <Col span={6} key={i}><Card size="small"><div className="stat-label">{s.label}</div>
          <div className="stat-value" style={{color:s.up?'':'#ff4d4f'}}>{s.value}</div>
          <div className={`stat-change ${s.up?'stat-up':'stat-down'}`}>
            {s.up?<ArrowUpOutlined/>:<ArrowDownOutlined/>} {s.change}</div></Card></Col>
      ))}
    </Row>
    <Row gutter={16}>
      <Col span={12}>
        <Card title="近期待审核" extra={<a onClick={()=>nav('/review-workbench')}>查看全部 →</a>} size="small">
          <Table columns={reviewCols} dataSource={reviewData} rowKey="title" pagination={false} size="small" /></Card>
      </Col>
      <Col span={12}>
        <Card title="最新直播场次" size="small">
          <Table columns={liveCols} dataSource={liveData} rowKey="title" pagination={false} size="small" /></Card>
      </Col>
    </Row>
  </>;
}
