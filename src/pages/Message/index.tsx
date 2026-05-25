import {PageContainer, ProTable} from '@ant-design/pro-components';
import {Button, Image, Modal, Form, Upload, Space, Input} from "antd"
import {useEffect, useState, useRef} from "react";
import {LoadingOutlined, PlusOutlined} from '@ant-design/icons'
import {connect} from 'umi'
import dayjs from "dayjs";

const MessageList = (props) => {
  const {dispatch, deleteLoading} = props
  const [visible, setVisible] = useState(false)
  const [upLoading, setUpLoading] = useState(false)
  const [imgUrl, setImgUrl] = useState('')
  const [form] = Form.useForm()
  const actionRef = useRef()
  useEffect(() => {
    dispatch({type: 'MessageList/pageInit'})
  }, [])

  const submitForm = async () => {
    const res = await form.validateFields()
    if (res) {
      // imgUrl
      dispatch({
        type: 'MessageList/createItem',
        params: {
          image_url: imgUrl,
        },
        callback: () => {
          actionRef.current.reload()
          // dispatch({type: 'BannerList/pageInit'})
          setVisible(false)
          form.resetFields()
          setImgUrl('')
        }
      })
    }
  }



  const columns = [
    {title: '客户姓名', dataIndex: 'name'},
    {title: '手机号', dataIndex: 'phone'},
    {title: '留言信息', dataIndex: 'message'},
    {title: '留言时间', dataIndex: 'create_time', width: 200, render: (_) => dayjs(_).format('YYYY-MM-DD hh:mm:ss')},
  ]

  const beforeUpload = (file: FileType) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isJpgOrPng) {
      message.error('You can only upload JPG/PNG file!');
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error('Image must smaller than 2MB!');
    }
    return isJpgOrPng && isLt2M;
  };

  const uploadButton = (
    <button style={{border: 0, background: 'none'}} type="button">
      {upLoading ? <LoadingOutlined/> : <PlusOutlined/>}
      <div style={{marginTop: 8}}>Upload</div>
    </button>
  );

  const handleChange = (info) => {
    if (info.file.status === 'uploading') {
      setUpLoading(true);
      return;
    }
    if (info.file.status === 'done') {
      form.setFieldsValue({
        image_url: info.file.response.data
      })
      console.log('info.file.response', info.file.response)

      setUpLoading(false)
      setImgUrl(info.file.response.data)
      // Get this url from response in real world.
      // getBase64(info.file.originFileObj as FileType, (url) => {
      //   setLoading(false);
      //   setImageUrl(url);
      // });
    }
  };

  return (
    <PageContainer ghost>
      <ProTable
        rowKey={row => row.id}
        columns={columns}
        actionRef={actionRef}
        request={() => dispatch({
          type: 'MessageList/queryTable',
        })}
        // toolBarRender={() => [
        //   <Button key="1" type="primary" onClick={() => setVisible(true)}>
        //     新增
        //   </Button>,
        // ]}
      />

      <Modal
        open={visible}
        onCancel={() => {
          setVisible(false)
        }}
        title='新增轮播图'
        onOk={submitForm}
      >
        <Form form={form} name='create'>
          {imgUrl}
          <Form.Item label='图片'>
            <Upload
              name="avatar"
              listType="picture-card"
              className="avatar-uploader"
              showUploadList={false}
              action="/api/v1/upload"
              beforeUpload={beforeUpload}
              onChange={handleChange}
            >
              {imgUrl ? <Image src={imgUrl} alt="avatar" style={{width: '100%'}}/> : uploadButton}
            </Upload>
          </Form.Item>
          <Form.Item label='名称' name='title'>
            <Input/>
          </Form.Item>

        </Form>
      </Modal>
    </PageContainer>
  );
};

export default connect(({MessageList, loading}) => ({
  ...MessageList,
  loading: loading.effects['MessageList/queryTable'],
  deleteLoading: loading.effects['MessageList/deleteItem'],
}))(MessageList);
