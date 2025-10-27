export default class TestData {
  static makeAppoinmnettestData() {
    return [
      {
        testId: "TC001",
        facility: "Tokyo CURA Healthcare Center",
        hcp: "Medicare",
        visitDt: "05/10/2025",
      },
      {
        testId: "TC002",
        facility: "Hongkong CURA Healthcare Center",
        hcp: "Medicaid",
        visitDt: "05/11/2025",
      },
      {
        testId: "TC003",
        facility: "Seoul CURA Healthcare Center",
        hcp: "None",
        visitDt: "05/12/2025",
      },
    ];
  }

  static postPaylod() {
    return {
      name: "Alex1",
      job: "Thomas1",
      id: "1245",
      createdAt: "2025-11-06T01:35:49.877Z",
    };
  }
}
