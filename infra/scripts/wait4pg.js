const { exec } = require("node:child_process");

function waitPostgres() {
  exec(
    "docker exec objstore-database pg_isready --host=localhost",
    handleReturn,
  );

  function handleReturn(error, stdout) {
    if (stdout.search("accepting connections") === -1) {
      process.stdout.write(".");
      waitPostgres();
      return;
    }
    process.stdout.clearLine();
    process.stdout.cursorTo(0);
    console.log("\nPOSTGRES IS READY!");
  }
}
console.log("WAITING FOR POSTGRES...");
waitPostgres();
