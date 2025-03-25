// 运行时配置

// 全局初始化数据配置，用于 Layout 用户信息和权限初始化
// 更多信息见文档：https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState(): Promise<{ name: string }> {
  return { name: '德丰' };
}

export const layout = () => {
  if(localStorage.getItem('token')) {
    return {
      logo: '/logo-only.png',

      menu: {
        locale: false,
      },
      navTheme: 'light',
      theme: 'light',
      contentWidth: 'Fluid',
    };
  } else {
    localStorage.clear();
    window.location.href = window.location.origin + '/login';
    return {};
  }

};
