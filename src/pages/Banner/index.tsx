import {PageContainer, ProTable} from '@ant-design/pro-components';
import {Button, Image, Modal, Form, Input} from "antd"
import {useEffect,useState} from "react";
import {connect} from 'umi'

const BannerList = (props) => {
  const {dispatch} = props
  const [visible, setVisible] = useState(false)
  const [form] = Form.useForm()
  useEffect(() => {
    dispatch({type: 'BannerList/pageInit'})
  }, [])

  const submitForm = async () => {
    const res = await form.validateFields()
    console.log(res)
    if (res) {
      console.log(res)
    }
  }

  return (
    <PageContainer ghost>
      <ProTable
        key='id'
        columns={[
          {title: '图片', dataIndex: 'image_url', render: (v) => <Image width='200px' src={v}/>},
          {title: '图片2', dataIndex: 'title'},
          {title: '操作', dataIndex: ''},
        ]}
        request={() => dispatch({
          type: 'BannerList/queryTable',
        })}
        toolBarRender={() => [
          <Button key="1" type="primary" onClick={() => setVisible(true)}>
            新增
          </Button>,
        ]}
      />

      <Modal
        open={visible}
        onCancel={() => {setVisible(false)}}
        title='新增轮播图'
        onOk={submitForm}
      >
        <Form form={form}  name='create'>
          <Form.Item label='图片' name='image_url'>
            <Input />
          </Form.Item>
          <Form.Item label='名称' name='title'>
            <Input />
          </Form.Item>

        </Form>
      </Modal>
    </PageContainer>
  );
};

export default connect(({BannerList}) => ({
  ...BannerList
}))(BannerList);
