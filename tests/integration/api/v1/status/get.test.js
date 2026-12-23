import orchestrator from "tests/orchestrator";

beforeAll(async () => {
  await orchestrator.waitforAllServices();
});

test("get should return 200", async () => {
  const response = await fetch("http://localhost:3000/api/v1/status");
  const responseBody = await response.json();
  const parsedTime = new Date(responseBody.updated_at).toISOString();

  expect(response.status).toBe(200);
  expect(responseBody.updated_at).toEqual(parsedTime);
  expect(responseBody.dependencies.version).toEqual("16.0");
  expect(responseBody.dependencies.max_connections).toEqual(100);
  expect(responseBody.dependencies.opened_connections).toEqual(1);

  console.log(response.status);
  console.log(responseBody);
});
