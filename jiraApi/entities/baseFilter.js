const baseFilter = {
  name: "Open High Priority",
  description: "Lists all high priority unresolved",
  jql: "priority = High AND resolution = Unresolved",
};

module.exports = { baseFilter };