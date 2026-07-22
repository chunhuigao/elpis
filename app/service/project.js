module.exports = (app) => {
  const BaseService = require('./base')(app);
  return class ProjectService extends BaseService {
    async getProjectList() {
      return Array(10)
        .fill(0)
        .map((_, index) => ({
          id: index,
          name: `项目${index}`,
        }));
    }

    async getTableList() {
      return Array(10)
        .fill(0)
        .map((_, index) => ({
          id: index,
          name: `表格${index}`,
          age: `${Math.floor(Math.random() * 100)}`,
        }));
    }
  };
};
