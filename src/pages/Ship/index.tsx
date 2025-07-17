import {PageContainer, ProTable} from '@ant-design/pro-components';
import {Button, Image, Modal,Row, Col, Form, Upload, Space, Input, DatePicker, message, InputNumber} from "antd"
import {useEffect, useState, useRef} from "react";
import {PlusOutlined} from '@ant-design/icons'
import dayjs from "dayjs";
import {connect} from 'umi'
import './styles.scss'

const ShipList = (props) => {
  const {dispatch, deleteLoading} = props
  const [visible, setVisible] = useState(false)
  // const [imgUrl, setImgUrl] = useState('')
  const [fileList, setFileList] = useState([])
  const [form] = Form.useForm()
  const actionRef = useRef()
  useEffect(() => {
    dispatch({
      type: 'ShipList/pageInit'
    })
  }, [])

  const submitForm = async () => {
    const res = await form.validateFields()
    if (res) {
      dispatch({
        type: res.id ? 'ShipList/updateItem' :'ShipList/createItem',
        params: {
          ...res,
          photo_urls: res.photo_urls?.fileList?.map(v => v.response?.data ? v.response?.data : v.url)?.join(',') ||
            res.photo_urls.map(v => v.url)?.join(','),
          build_date: dayjs(res.build_date).format('YYYY-MM-DD'),
          // image_url: imgUrl,
        },
        callback: () => {
          actionRef.current.reload()
          // dispatch({type: 'ShipList/pageInit'})
          setVisible(false)
          form.resetFields()
          // setImgUrl('')
        }
      })
    }
  }

  const deleteItem = (v) => {
    dispatch({
      type: 'ShipList/deleteItem',
      params: {
        id: v.id
      },
      callback: () => {
        actionRef.current.reload()
        // dispatch({type: 'ShipList/pageInit'})
      }
    })
  }

  const updateItem = (v) => {
    setVisible(true)
    let photo_urls = v.photo_urls?.split(',').map(v => ({
      uid: Math.round(10),
      url: v
    }))
    setFileList(photo_urls || [])
    // setImgUrl(v.image_url)
    form.setFieldsValue({
      ...v,
      build_date: v.build_date ? dayjs(v.build_date) : '',
      photo_urls,
    })
  }

  const columns = [
    {title: '轮船图片', dataIndex: 'photo_urls', width: 200, hideInSearch:true, render: (v) => {
     return v.split(',')?.map((item, index) =>  {
       return index === 0 ? <Image width={100} height={100} src={item} /> :null
     })
    }},
    {title: '轮船名称', dataIndex: 'name', width: 200},
    {title: '船旗', dataIndex: 'flag'},
    {title: '总长/型宽/型深LOA(m)', hideInSearch:true,dataIndex: 'flag', render: (_, record) => <>
      {record?.length || '-'} / {record?.breadth || '-'} / {record?.depth || '-'}
      </>},
    {title: '总吨/净吨(t)',hideInSearch:true, dataIndex: 'flag', render: (_, record) => <>
        {record?.grt || '-'} / {record?.nrt || '-'}
      </>},


    {title: '舱容', dataIndex: 'hold_capacity', render: (v) => {
        return v.split(',').map(item => <div>{item}</div>)
    }},
    {
      title: '操作', align: 'center', dataIndex: 'id', hideInSearch: true, render: (_, record) => <Space>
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
      <PlusOutlined/>
      <div style={{marginTop: 8}}>Upload</div>
    </button>
  );

  const handleChange = (info) => {
    // info.fileList
    setFileList(info.fileList)
    // if (info.file.status === 'uploading') {
    //   setUpLoading(true);
    //   return;
    // }
    // if (info.file.status === 'done') {
    //   form.setFieldsValue({
    //     image_url: info.file.response.data
    //   })
    //   console.log('info.file.response', info.file.response)
    //
    //   setUpLoading(false)
    //
    //   const url = info.file.response.data
    //   // setImgUrl(info.file.response.data)
    //   setFileList(pre => {
    //     return [...pre, {
    //       uid: info.file.uid,
    //       status: 'done',
    //       name: url.split('/')[url.split('/').length - 1],
    //       url
    //     }];
    //   })
    //   // Get this url from response in real world.
    //   // getBase64(info.file.originFileObj as FileType, (url) => {
    //   //   setLoading(false);
    //   //   setImageUrl(url);
    //   // });
    // }
  };

  return (
    <PageContainer ghost>
      <ProTable
        rowKey={row => row.id}
        columns={columns}
        actionRef={actionRef}
        request={(params) => dispatch({
          type: 'ShipList/queryTable',
          params
        })}
        toolBarRender={() => [
          <Button key="1" type="primary" onClick={() => setVisible(true)}>
            新增
          </Button>,
        ]}
      />

      <Modal
        className='ship_modal'
        open={visible}
        onCancel={() => {
          setVisible(false)
        }}
        width='60%'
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
          <Row>
            <Col span={12}>
              <Form.Item label='图片' name='photo_urls'>
                <Upload
                  name="avatar"
                  multiple
                  maxCount={4}
                  listType="picture-card"
                  className="avatar-uploader"
                  action="/api/v1/upload"
                  beforeUpload={beforeUpload}
                  fileList={fileList}
                  onChange={handleChange}
                >
                  {fileList.length > 3 ? null : uploadButton}
                </Upload>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='船名' name='name'>
                <Input/>
              </Form.Item>
              <Form.Item label='船旗' name='flag'>
                <Input/>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='登记港' name='register_port'>
                <Input/>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='船级' name='ship_class'>
                <Input/>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='建造地' name='build_place'>
                <Input/>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='建造时间' name='build_date'>
                <DatePicker format='YYYY-MM-DD' />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='总长' name='length'>
                <Input min={0} addonAfter='米' />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='型宽' name='breadth'>
                <InputNumber min={0} addonAfter='米' />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='型深' name='depth'>
                <InputNumber min={0} addonAfter='米' />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='总吨' name='grt'>
                <InputNumber min={0} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='净吨' name='nrt'>
                <InputNumber min={0}  addonAfter='吨' />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='总载重吨' name='deadweight'>
                <InputNumber min={0} addonAfter='吨' />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='满载吃水' name='full_draft'>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='舱容信息' name='hold_capacity'>
                <Input.TextArea rows={4}/>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='舱口形式' name='hatch_deck'>
                <Input/>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='吊杆' name='derrick'>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='主机功率' name='main_engine'>
                <Input/>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='辅机功率' name='aux_engine'>
                <Input />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </PageContainer>
  );
};

export default connect(({ShipList, loading}) => ({
  ...ShipList,
  loading: loading.effects['ShipList/queryTable'],
  deleteLoading: loading.effects['ShipList/deleteItem'],
}))(ShipList);
