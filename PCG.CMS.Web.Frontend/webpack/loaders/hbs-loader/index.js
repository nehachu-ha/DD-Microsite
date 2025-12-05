// NOTE: workaround to use loader written in typescript in webpack without compilation of the loader sources into javascript
module.exports = require("./loader").loader;
