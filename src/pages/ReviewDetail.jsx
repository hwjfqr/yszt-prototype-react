import { useState } from 'react';
import {
  Button, Card, Tag, Space, Row, Col, Steps, Timeline, Radio, Checkbox, Input,
} from 'antd';
import {
  ArrowLeftOutlined, ClockCircleOutlined, CheckCircleOutlined, ExclamationCircleOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { TextArea } = Input;

export default function ReviewDetail() {
  const nav = useNavigate();
  const [reviewResult, setReviewResult] = useState(undefined);
  const [reviewOpinion, setReviewOpinion] = useState('');
  const [publishImmediately, setPublishImmediately] = useState(false);

  return (
    <>
      <div className="page-header">
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={() => nav('/review-workbench')}>返回</Button>
          <h1 className="page-title" style={{ margin: 0 }}>审核详情 - 半导体行业周报</h1>
        </Space>
        <Space>
          <Button>预览</Button>
        </Space>
      </div>

      <Steps
        current={2}
        size="small"
        style={{ marginBottom: 24 }}
        items={[
          { title: '提交', status: 'finish', icon: <CheckCircleOutlined /> },
          { title: '一审通过', status: 'finish', icon: <CheckCircleOutlined /> },
          { title: '二审待审', status: 'process' },
          { title: '发布', status: 'wait' },
        ]}
      />

      <Row gutter={16}>
        {/* 左侧：内容预览 */}
        <Col span={16}>
          <Card title="资讯内容" size="small" style={{ marginBottom: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 120px 1fr', gap: '8px 16px' }}>
              <div style={{ color: '#999' }}>标题</div>
              <div><strong>半导体行业周报 - AI芯片需求激增带动产业链景气度提升</strong></div>
              <div style={{ color: '#999' }}>作者</div>
              <div>李运营</div>

              <div style={{ color: '#999' }}>栏目</div>
              <div><Tag color="blue">半导体专栏</Tag></div>
              <div style={{ color: '#999' }}>来源</div>
              <div>越声智投研究院</div>

              <div style={{ color: '#999' }}>日期</div>
              <div>2026-05-27</div>
              <div style={{ color: '#999' }}>定时发布</div>
              <div>2026-05-27 10:00</div>

              <div style={{ color: '#999' }}>标签</div>
              <div>
                <Space>
                  <Tag>半导体</Tag>
                  <Tag>AI芯片</Tag>
                  <Tag>产业链</Tag>
                  <Tag>行业周报</Tag>
                </Space>
              </div>
              <div style={{ color: '#999' }}>关联股票</div>
              <div>
                <Space>
                  <Tag color="green">中芯国际</Tag>
                  <Tag color="green">北方华创</Tag>
                  <Tag color="green">韦尔股份</Tag>
                </Space>
              </div>
            </div>
          </Card>

          <Card title="摘要" size="small" style={{ marginBottom: 16 }}>
            <p style={{ margin: 0, color: '#666', lineHeight: 1.8 }}>
              本周半导体板块整体表现强势，AI芯片需求持续增长带动产业链上下游景气度提升。中芯国际14nm产能利用率创新高，北方华创设备交付量同比增长35%。
              建议投资者关注AI算力芯片、先进封装及半导体设备国产替代三条主线。
            </p>
          </Card>

          <Card title="正文" size="small" style={{ marginBottom: 16 }}>
            <div style={{ background: '#fafafa', borderRadius: 6, padding: 16, maxHeight: 400, overflow: 'auto', fontSize: 14, lineHeight: 2 }}>
              <p><strong>一、行业概览</strong></p>
              <p>本周（5月20日-5月27日），A股半导体板块延续上涨态势，申万半导体指数周涨幅达4.2%。AI芯片需求激增成为推动板块上涨的核心驱动力。</p>
              <p><strong>二、核心观点</strong></p>
              <p>1. AI算力芯片：英伟达最新财报超预期，对国内AI芯片产业链形成正面催化。国内GPU/FPGA企业订单饱满，产能持续紧张。</p>
              <p>2. 先进封装：台积电CoWoS产能持续扩张，带动国内先进封装企业订单增长。通富微电、长电科技等企业积极布局先进封装产线。</p>
              <p>3. 设备国产替代：美国对华半导体设备出口管制趋严，国产设备替代需求迫切。北方华创、中微公司等设备龙头订单持续增长。</p>
              <p><strong>三、投资建议</strong></p>
              <p>短期来看，半导体板块估值处于历史中位水平，AI产业链标的仍有配置价值。中长期建议持续关注国产替代主线，优先布局设备及材料环节。</p>
            </div>
          </Card>

          <Card title="已引用素材" size="small">
            <Space wrap>
              <Tag icon={<CheckCircleOutlined />} color="processing">半导体产业链全景图</Tag>
              <Tag icon={<CheckCircleOutlined />} color="processing">AI芯片需求预测报告</Tag>
              <Tag icon={<CheckCircleOutlined />} color="processing">先进封装技术白皮书</Tag>
              <Tag icon={<CheckCircleOutlined />} color="default">国产设备替代路线图</Tag>
            </Space>
          </Card>
        </Col>

        {/* 右侧：审核面板 */}
        <Col span={8}>
          <Card title="审核记录" size="small" style={{ marginBottom: 16 }}>
            <Timeline
              items={[
                {
                  color: 'blue',
                  dot: <ClockCircleOutlined />,
                  children: (
                    <div>
                      <div><strong>提交审核</strong></div>
                      <div style={{ color: '#999', fontSize: 12 }}>2026-05-27 10:00</div>
                      <div style={{ fontSize: 12 }}>提交人：李运营</div>
                    </div>
                  ),
                },
                {
                  color: 'green',
                  dot: <CheckCircleOutlined />,
                  children: (
                    <div>
                      <div><strong>一审通过</strong></div>
                      <div style={{ color: '#999', fontSize: 12 }}>2026-05-27 11:30</div>
                      <div style={{ fontSize: 12 }}>审核人：张主编 | 内容符合规范，数据准确</div>
                    </div>
                  ),
                },
                {
                  color: 'orange',
                  dot: <ExclamationCircleOutlined />,
                  children: (
                    <div>
                      <div><strong>二审待审</strong></div>
                      <div style={{ color: '#999', fontSize: 12 }}>当前节点</div>
                      <div style={{ fontSize: 12 }}>等待二审审核人处理</div>
                    </div>
                  ),
                },
              ]}
            />
          </Card>

          <Card title="审核操作" size="small">
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8, fontWeight: 500 }}>审核结果</div>
              <Radio.Group value={reviewResult} onChange={(e) => setReviewResult(e.target.value)}>
                <Space direction="vertical">
                  <Radio value="pass"><span style={{ color: '#52c41a' }}>审核通过</span></Radio>
                  <Radio value="reject"><span style={{ color: '#ff4d4f' }}>审核不通过</span></Radio>
                </Space>
              </Radio.Group>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8, fontWeight: 500 }}>审核意见</div>
              <TextArea
                rows={4}
                placeholder="请输入审核意见（选填）"
                value={reviewOpinion}
                onChange={(e) => setReviewOpinion(e.target.value)}
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <Checkbox
                checked={publishImmediately}
                onChange={(e) => setPublishImmediately(e.target.checked)}
              >
                审核通过后立即发布
              </Checkbox>
            </div>

            <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
              <Button onClick={() => nav('/review-workbench')}>返回</Button>
              <Button danger>不通过</Button>
              <Button type="primary">审核通过</Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </>
  );
}
