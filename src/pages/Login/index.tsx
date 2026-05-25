import { LockOutlined, MobileOutlined, UserOutlined } from '@ant-design/icons'
import { Alert, message } from 'antd'
import React, { useState } from 'react'
import {
  ProFormText,
  LoginForm,
  PageContainer
} from '@ant-design/pro-components'
import { history } from 'umi'
import { loginReq, loginByCodeReq } from "./api";
import { TOKEN, PROJECT_NAME, SLOGAN } from '@/constants'
import { getItem, setItem } from '@/utils/localstorage'
import styles from './style.less'
import { mobileReg } from '@/utils/regExp'

// const { Countdown } = Statistic
message.config({
  maxCount: 1
})

const LoginMessage: React.FC<{
  content: string
}> = ({ content }) => (
  <Alert
    style={{
      marginBottom: 24
    }}
    message={content}
    type="error"
    showIcon
  />
)

const Login: React.FC = () => {
  const [userLoginState, setUserLoginState] = useState<API.LoginResult>({})
  const [type, setType] = useState<string>('account')
  // const { initialState, setInitialState } = useModel('@@initialState')

  if (getItem(TOKEN)) {
    history.replace('/home')
  }


  const onFinish = () => {
    console.log('finished!')
    message.destroy()
  }

  const handleSubmit = async (values: API.LoginParams) => {
    try {
      console.log(values)
      const res = await loginReq(values)
      if(res) {
        setItem(TOKEN, res.token)
        setItem('userInfo', JSON.stringify(res.user))
        history.replace('/')

      }
      // if(values.user_name === 'admin' && values.password === 'admin@123') {
      //   localStorage.setItem(TOKEN, 'admin')
      //   history.replace('/')
      // } else {
      //   message.error('账号或密码错误，请重试！')
      // }

    } catch (error) {
      console.log(error)
      message.error('登录失败，请重试！')
    }
  }
  const { status, type: loginType } = userLoginState

  return (
    <PageContainer className={styles.container}>
      <div className={styles.content}>
        <LoginForm
          logo={<img alt="logo" src="/logo.png" />}
          title={PROJECT_NAME}
          subTitle={SLOGAN}
          // initialValues={{
          //   user_name: 'admin',
          //   password: 'admin123',
          //   autoLogin: true,
          // }}
          onFinish={async (values) => {
            await handleSubmit(values as API.LoginParams)
          }}
        >
          {/*<Tabs*/}
          {/*  centered*/}
          {/*  activeKey={type}*/}
          {/*  onChange={setType}*/}
          {/*  items={[*/}
          {/*    { label: '密码登录', key: 'account' },*/}
          {/*    // { label: '手机登录', key: 'mobile' }*/}
          {/*  ]}*/}
          {/*>*/}
          {/*</Tabs>*/}

          {/* {status === 'error' && loginType === 'account' && (
            <LoginMessage content="账户或密码错误" />
          )} */}

          {type === 'account' && (
            <>
              <ProFormText
                name="user_name"
                fieldProps={{
                  size: 'large',
                  prefix: <UserOutlined className={styles.prefixIcon} />,
                  maxLength: 20,
                  // showCount:true,
                }}
                placeholder="请输入用户名"
                rules={[
                  {
                    required: true,
                    message: '请输入用户名!'
                  }
                ]}

              />
              <ProFormText.Password
                name="password"
                fieldProps={{
                  size: 'large',
                  prefix: <LockOutlined className={styles.prefixIcon} />,
                  maxLength: 20,
                  // showCount:true,
                }}
                placeholder="请输入密码"
                rules={[
                  {
                    required: true,
                    message: '请输入密码！'
                  }
                ]}
              />
            </>
          )}

          {status === 'error' && loginType === 'mobile' && (
            <LoginMessage content="验证码错误" />
          )}
          {type === 'mobile' && (
            <>
              <ProFormText
                fieldProps={{
                  size: 'large',
                  prefix: <MobileOutlined className={styles.prefixIcon} />
                }}
                name="user_name"
                placeholder="手机号"
                rules={[
                  {
                    required: true,
                    message: '请输入手机号！'
                  },
                  {
                    pattern: mobileReg,
                    message: '手机号格式错误！'
                  }
                ]}
              />
              {/*<ProFormCaptcha*/}
              {/*  fieldProps={{*/}
              {/*    size: 'large',*/}
              {/*    prefix: <LockOutlined className={styles.prefixIcon} />,*/}
              {/*    maxLength: 6,*/}
              {/*    onChange: (e) => {*/}
              {/*      if (e.target.value.length > 6) {*/}
              {/*        message.error('验证码不能超过6位！')*/}
              {/*      }*/}
              {/*    }*/}
              {/*  }}*/}
              {/*  phoneName="user_name"*/}
              {/*  captchaProps={{*/}
              {/*    size: 'large'*/}
              {/*  }}*/}
              {/*  placeholder="请输入验证码"*/}
              {/*  captchaTextRender={(timing, count) => {*/}
              {/*    if (timing) {*/}
              {/*      return `${count}获取验证码`*/}
              {/*    }*/}
              {/*    return '获取验证码'*/}
              {/*  }}*/}
              {/*  name="code"*/}
              {/*  rules={[*/}
              {/*    {*/}
              {/*      required: true,*/}
              {/*      message: '请输入验证码！'*/}
              {/*    }*/}
              {/*  ]}*/}
              {/*  onGetCaptcha={async (phone) => {*/}
              {/*    if (!phone) {*/}
              {/*      return*/}
              {/*    }*/}
              {/*    const result = await sendCodeReq({ phone })*/}
              {/*    if (result?.code === 200) {*/}
              {/*      message.success(result.data)*/}
              {/*    } else {*/}
              {/*      message.error(result?.data || '发送失败，请稍后再试！')*/}
              {/*    }*/}
              {/*  }}*/}
              {/*/>*/}
            </>
          )}
          <div
            style={{
              marginBottom: 24
            }}
          >
            {/*<ProFormCheckbox noStyle name="autoLogin">*/}
            {/*  自动登录*/}
            {/*</ProFormCheckbox>*/}
          </div>
        </LoginForm>
      </div>
    </PageContainer>
  )
}

export default Login
