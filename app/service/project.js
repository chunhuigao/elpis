module.exports = (app) => {
  return class ProjectService {
    async getProjectList() {
      return Array(10)
        .fill(0)
        .map((_, index) => ({
          id: index,
          name: `项目${index}`,
        }));
    }
  };
};
