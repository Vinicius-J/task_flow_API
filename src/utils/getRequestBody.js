function getRequestBody(req) {
  return new Promise(function (resolve, reject) {
    const chunks = [];

    req.on("data", function (chunk) {
      chunks.push(chunk);
    });

    req.on("end", function () {
      try {
        const body = Buffer.concat(chunks).toString("utf8");
        resolve(JSON.parse(body));
      } catch (error) {
        reject(error);
      }
    });

    req.on("error", function (error) {
      reject(error);
    });
  });
}

module.exports = getRequestBody;
