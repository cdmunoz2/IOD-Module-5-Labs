class Logger {
  log(source, id, message) {
    const time = new Date().toISOString();
    console.log(`[${time}] [${source}: ${id}] ${message}`);
  }
}

module.exports = Logger;
