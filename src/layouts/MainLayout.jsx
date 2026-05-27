import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Menu, Avatar, Badge, Dropdown, Space, theme } from 'antd';
import {
  DashboardOutlined, CheckCircleOutlined, VideoCameraOutlined,
  ReadOutlined, EditOutlined, BookOutlined, FolderOutlined,
  TeamOutlined, BarChartOutlined, SettingOutlined,
  UserOutlined, SafetyOutlined, BellOutlined
} from '@ant-design/icons';

const { Sider, Header, Content } = Layout;

const menuItems = [
  { key: '/', icon: <DashboardOutlined />, label: '数据看板', group: '工作台' },
  { key: '/review-workbench', icon: <CheckCircleOutlined />, label: '审核工作台', group: '工作台', badge: 12 },
  { key: '/live-room-list', icon: <VideoCameraOutlined />, label: '视频直播', group: '内容管理' },
  { key: '/article-list', icon: <ReadOutlined />, label: '图文资讯', group: '内容管理' },
  { key: '#', icon: <EditOutlined />, label: '图文直播', group: '内容管理', disabled: true },
  { key: '/course-list', icon: <BookOutlined />, label: '课程管理', group: '内容管理' },
  { key: '/material-center', icon: <FolderOutlined />, label: '素材中心', group: '内容管理' },
  { key: '/lead-management', icon: <TeamOutlined />, label: '线索与客户', group: '客户管理' },
  { key: '#', icon: <BarChartOutlined />, label: '营销跟进', group: '客户管理', disabled: true },
  { key: '/product-config', icon: <SettingOutlined />, label: '产品配置', group: '系统配置' },
  { key: '#', icon: <UserOutlined />, label: '老师管理', group: '系统配置', disabled: true },
  { key: '#', icon: <SafetyOutlined />, label: '权限管理', group: '系统配置', disabled: true },
];

function groupItems(items) {
  const groups = {};
  items.forEach(item => {
    if (!groups[item.group]) groups[item.group] = [];
    groups[item.group].push(item);
  });
  return Object.entries(groups).map(([group, items]) => ({
    type: 'group',
    label: group,
    children: items.map(i => ({
      key: i.key,
      icon: i.icon,
      label: i.badge ? <Space>{i.label}<Badge count={i.badge} size="small" /></Space> : i.label,
      disabled: i.disabled,
    })),
  }));
}

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed] = useState(false);
  const { token } = theme.useToken();

  const selectedKey = location.pathname === '/' ? '/' : '/' + location.pathname.split('/')[1];

  return (
    <Layout>
      <Sider trigger={null} collapsible collapsed={collapsed} width={220}
        style={{ overflow: 'auto', height: '100vh', background: '#001529' }}>
        <div className="logo">
          <div className="logo-icon">越</div>
          {!collapsed && <span>越声智投</span>}
        </div>
        <Menu theme="dark" mode="inline" selectedKeys={[selectedKey]}
          items={groupItems(menuItems)}
          onClick={({ key }) => { if (key !== '#') navigate(key); }} />
      </Sider>
      <Layout>
        <Header style={{ background: token.colorBgContainer, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px' }}>
          <Space>
            <span style={{ color: '#999' }}>工作台</span>
            <span style={{ color: '#999' }}>/</span>
            <span>{getPageTitle(location.pathname)}</span>
          </Space>
          <Space>
            <Badge count={5}><BellOutlined style={{ fontSize: 18, cursor: 'pointer' }} /></Badge>
            <Dropdown menu={{ items: [{ key: 'profile', label: '个人设置' }, { key: 'logout', label: '退出登录' }] }}>
              <Space style={{ cursor: 'pointer' }}><Avatar size="small" style={{ background: '#1a56db' }}>张</Avatar>张运营</Space>
            </Dropdown>
          </Space>
        </Header>
        <Content><Outlet /></Content>
      </Layout>
    </Layout>
  );
}

function getPageTitle(path) {
  const map = {
    '/': '数据看板', '/live-room-list': '视频直播', '/live-session-list': '直播场次',
    '/article-list': '图文资讯', '/article-edit': '编辑资讯', '/material-center': '素材中心',
    '/course-list': '课程管理', '/review-workbench': '审核工作台', '/review-detail': '审核详情',
    '/product-config': '产品配置', '/lead-management': '线索与客户',
  };
  return map[path] || '';
}
