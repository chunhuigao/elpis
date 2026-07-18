module.exports = {
  // 项目路由
  'api/project/list': {
    get: {
      query: {
        type: 'object',
        properties: {
          page: {
            type: 'number',
            default: 1,
          },
          pageSize: {
            type: 'number',
            default: 10,
          },
        },
        required: ['page', 'pageSize'],
      },
    },
  },
};
