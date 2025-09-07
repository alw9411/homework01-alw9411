// tic-tac-toe.js
function repeat(initVal, length) {
  return Array(length).fill(initVal);
}

function generateBoard(rows, cols, initialValue) {
  const blankValue = initialValue || " ";
  return repeat(blankValue, rows * cols);
}

function boardFromString(s){
  if (!Number.isInteger(Math.sqrt(s.length))) {
    return null;
  }
  for (const char of s){
    if (char != 'X' && char != 'O' && char != ' '){
      return null;
    }
  }
  return s.split("");
}

function rowColToIndex(board, row, col) {
  const boardSize = Math.sqrt(board.length);
  return row * boardSize + col;
}

function indexToRowCol(board, i) {
  const boardSize = Math.sqrt(board.length);
  const row = Math.floor(i/boardSize);
  const col = i - boardSize * row;
  return {row, col};
}

function setBoardCell(board, letter, row, col){
  let boardCopy = board.slice();
  boardCopy[rowColToIndex(boardCopy, row, col)] = letter;
  return boardCopy;
}

function algebraicToRowCol(algebraicNotation){
  if (algebraicNotation.length != 2 && algebraicNotation.length != 3){
    return undefined;
  }
  for (let i = 0; i < algebraicNotation.length; i++){
    const char = algebraicNotation.charCodeAt(i);
    if (!(char > 47 && char < 58) && !(char > 64 && char < 91))
      return undefined; 
  }
  const row = algebraicNotation.charCodeAt(0) - 65;
  if (row < 0 || row > 25){
    return undefined;
  }
  const col = algebraicNotation.slice(1) - 1;
  return {row, col};
}

export {
  generateBoard,
  boardFromString,
  rowColToIndex,
  indexToRowCol,
  setBoardCell,
  algebraicToRowCol
};
