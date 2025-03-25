import {createItemReq, deleteItemReq, updateItemReq, queryListReq} from './service';
import {message} from 'antd';

export default {
  namespace: 'ProjectList',
  state: {
    init: false,
    pageNumber: 1,
    formParams: {},
    rows: [],
    changeInfo: {},
    total: '',
  },

  effects: {
    * pageInit({}, {put}) {
      return yield put({type: 'queryTable'});
    },

    //列表
    * queryTable({params}, {put}) {

      const res = yield queryListReq(params);

      const {count, rows} = res;
      yield put({
        type: 'save',
        payload: {
          rows,
          total: count,
          // pageNumber: params?.current,
          // pageSize: params?.pageSize,
          // formParams: params,
        },
      });
      return {
        data: rows,
        // success 请返回 true，
        // 不然 table 会停止解析数据，即使有数据
        success: true,
        // 不传会使用 data 的长度，如果是分页一定要传
        total: count,
      }
      // if (code === 200) {
      //
      // } else {
      //   message.error(msg);
      // }
    },

    * createItem({params, callback}) {
      const res = yield createItemReq(params)
      console.log(res, callback)
      callback && callback(res)
    },

    * deleteItem({params, callback}) {
      const res = yield deleteItemReq(params)
      console.log(res, callback)
      callback && callback(res)
    },

    * updateItem({params, callback}) {
      const res = yield updateItemReq(params)
      console.log(res, callback)
      callback && callback(res)
    },
    // 详情
  },

  reducers: {
    save(state, {payload}) {
      return {
        ...state,
        ...payload,
      };
    },
  },
};
