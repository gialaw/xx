
const stockfishPath =
  "https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/";

var Module = {
  locateFile: function(path) {
    return stockfishPath + path;
  }
};

importScripts(
  stockfishPath + "stockfish-19-lite-single.js"
);
