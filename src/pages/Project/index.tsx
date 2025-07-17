import {PageContainer, ProTable} from '@ant-design/pro-components';
import {Button, Image, Modal, Form, Upload, Space, Input, message} from "antd"
import {useEffect, useState, useRef} from "react";
import {LoadingOutlined, PlusOutlined} from '@ant-design/icons'
import {connect} from 'umi'

const ProjectList = (props) => {
  const {dispatch, deleteLoading} = props
  const [visible, setVisible] = useState(false)
  const [upLoading, setUpLoading] = useState(false)
  const [imgUrl, setImgUrl] = useState('')
  const [form] = Form.useForm()
  const actionRef = useRef()
  useEffect(() => {
    dispatch({type: 'ProjectList/pageInit'})
  }, [])

  const submitForm = async () => {
    const res = await form.validateFields()
    if (res) {
      // imgUrl
      dispatch({
        type: res.id ? 'ProjectList/updateItem' :'ProjectList/createItem',
        params: {
          ...res,
          image_url: imgUrl,
        },
        callback: () => {
          actionRef.current.reload()
          // dispatch({type: 'ProjectList/pageInit'})
          setVisible(false)
          form.resetFields()
          setImgUrl('')
        }
      })
    }
  }

  const deleteItem = (v) => {
    dispatch({
      type: 'ProjectList/deleteItem',
      params: {
        id: v.id
      },
      callback: () => {
        actionRef.current.reload()
        // dispatch({type: 'ProjectList/pageInit'})
      }
    })
  }

  const updateItem = (v) => {
    setVisible(true)
    setImgUrl(v.image_url)
    form.setFieldsValue({
      id: v.id,
      name: v.name,
      name_en: v.name_en,
      description: v.description,
      description_en: v.description_en,
      image_url: v.image_url
    })
  }

  const columns = [
    {title: '项目图片', dataIndex: 'image_url', width: 200, hideInSearch:true, render: (v) => <Image width='200px' src={v}/>},
    {title: '项目标题', dataIndex: 'name', width: 200},
    {title: '项目描述', dataIndex: 'description',},
    {
      title: '操作', dataIndex: 'id', hideInSearch: true, render: (_, record) => <Space>
        <Button loading={deleteLoading} onClick={() => updateItem(record)} type='text'>编辑</Button>
        <Button loading={deleteLoading} onClick={() => deleteItem(record)} danger type='text'>删除</Button>
      </Space>
    },
  ]

  const beforeUpload = (file) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isJpgOrPng) {
      message.error('仅支持格式为JPG/PNG文件!');
    }
    const isLt2M = file.size / 1024 / 1024 < 5;
    if (!isLt2M) {
      message.error('图片不能超过5MB!');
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
          type: 'ProjectList/queryTable',
        })}
        toolBarRender={() => [
          <Button key="1" type="primary" onClick={() => setVisible(true)}>
            新增
          </Button>,
        ]}
      />

      <Modal
        open={visible}
        onCancel={() => {
          setVisible(false)
        }}
        width='50%'
        title={form.getFieldValue('id') ? '编辑项目' : '新增项目'} // 根据表单ID动态设置标题
        onOk={submitForm}
      >
        <Form
          form={form}
          name='create'
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 14 }}
        >
          <Form.Item hidden name='id'>
            <Input></Input>
          </Form.Item>
          <Form.Item label='项目图片'>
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
          <Form.Item label='项目名称' name='name'>
            <Input/>
          </Form.Item>
          <Form.Item label='英文项目名称' name='name_en'>
            <Input.TextArea rows={4}/>
          </Form.Item>
          <Form.Item label='项目描述' name='description'>
            <Input/>
          </Form.Item>
          <Form.Item label='英文项目描述' name='description_en'>
            <Input.TextArea rows={4}/>
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  );
};

export default connect(({ProjectList, loading}) => ({
  ...ProjectList,
  loading: loading.effects['ProjectList/queryTable'],
  deleteLoading: loading.effects['ProjectList/deleteItem'],
}))(ProjectList);
